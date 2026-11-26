#!/usr/bin/env python3
"""Build the Menschen A1 interactive German course: one self-contained HTML page per Lektion and test, plus the course home page.

    python3 build.py              -> docs/  (GitHub Pages site)
    python3 build.py --standalone -> dist/  (pages with no link back to the course home)

Each Lektion lives in src/lessons/lNN.js and calls LESSONS.push({...}).
Each Modultest lives in src/tests/mN-test.js and sets window.TEST = {...}.
"""
import json, sys, html, pathlib, subprocess, base64, shutil

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"
standalone = "--standalone" in sys.argv
OUT = ROOT / ("dist" if standalone else "docs")
OUT.mkdir(exist_ok=True)

css = (SRC / "style.css").read_text(encoding="utf-8")
art = (SRC / "art.js").read_text(encoding="utf-8")
engine = (SRC / "engine.js").read_text(encoding="utf-8")

# the book has 8 Module of 3 Lektionen; each Modul ends with Modul-Plus pages (Lesemagazin, Film, Projekt Landeskunde, Ausklang)
MODULE = {1: ("Erste Kontakte", "First contacts", [1, 2, 3]), 2: ("Dinge und Preise", "Things and prices", [4, 5, 6]),
          3: ("Freizeit und Essen", "Free time and food", [7, 8, 9]), 4: ("Unterwegs und Erlebnisse", "On the move, and what happened", [10, 11, 12]),
          5: ("Stadt und Wohnen", "Town and home", [13, 14, 15]), 6: ("Termine, Pläne, Gesundheit", "Appointments, plans, health", [16, 17, 18]),
          7: ("Menschen und Regeln", "People and rules", [19, 20, 21]), 8: ("Kleidung, Wetter, Feste", "Clothes, weather, celebrations", [22, 23, 24])}
UCOL = ["#0f7b6c", "#e8a317", "#e2b01f", "#ef8b1a", "#9bb52a", "#5aa84a", "#2f9c8a", "#3a6fd8", "#7b4fb5", "#a3407e", "#d0263d", "#e2402e", "#ef6a1a",
        "#e8a317", "#e2b01f", "#ef8b1a", "#9bb52a", "#5aa84a", "#2f9c8a", "#3a6fd8", "#7b4fb5", "#a3407e", "#d0263d", "#e2402e", "#ef6a1a"]
# (Lektion, German title, English title, book topic, communication, grammar, pages)
TOC = [
    (1, "Hallo! Wie geht's?", "Hello! How are you?", "Begrüßung, Befinden", "sich begrüßen und verabschieden · nach dem Befinden fragen · sich vorstellen", "Verbkonjugation Singular · W-Fragen · Alphabet", "pp. 11–14"),
    (2, "Was sind Sie von Beruf?", "What do you do?", "Angaben zur Person, Berufe", "über Beruf und Persönliches sprechen · Visitenkarten · Steckbrief", "Konjugation Singular und Plural · nicht · -in · Zahlen 1–100", "pp. 15–18"),
    (3, "Meine Familie", "My family", "Familie, Sprachen", "über die Familie sprechen · Sprachkenntnisse", "Ja/Nein-Fragen · ja, nein, doch · mein/dein · Vokalwechsel", "pp. 19–22"),
    (4, "Was kostet der Stuhl?", "How much is the chair?", "Einkaufen, Möbel", "nach Preisen fragen · etwas bewerten · Hilfe anbieten", "der, die, das · er, es, sie · Zahlen bis 1.000.000", "pp. 27–30"),
    (5, "Wie heißt das auf Deutsch?", "What's that in German?", "Gegenstände, Produkte", "nach Wörtern fragen · buchstabieren · beschreiben · Formular", "ein, eine · kein, keine · Farben, Formen, Materialien", "pp. 31–34"),
    (6, "Der Drucker funktioniert nicht!", "The printer isn't working!", "Büro & Technik", "telefonieren · E-Mail und SMS", "Plural · Akkusativ", "pp. 35–38"),
    (7, "Was kannst du gut?", "What are you good at?", "Freizeit, Komplimente", "Hobbys und Fähigkeiten · Komplimente · bitten und danken", "können · Satzklammer", "pp. 43–46"),
    (8, "Hast du am Samstag Zeit?", "Are you free on Saturday?", "Freizeit, Verabredungen", "sich verabreden · Vorschläge · zusagen und absagen", "Verbposition · am, um · Uhrzeiten", "pp. 47–50"),
    (9, "Guten Appetit!", "Enjoy your meal!", "Essen, Einladung", "Essgewohnheiten · beim Essen", "mögen, möchte · Komposita", "pp. 51–54"),
    (10, "Der Zug fährt gleich ab!", "The train's about to leave!", "Reisen, Verkehrsmittel", "Durchsagen · sich informieren · ein Telefonat beenden", "trennbare Verben", "pp. 59–62"),
    (11, "Wie war dein Tag?", "How was your day?", "Tagesablauf, Vergangenes", "über Vergangenes sprechen · Tagesablauf · Terminkalender", "Perfekt mit haben · von … bis, ab", "pp. 63–66"),
    (12, "Wir sind nach Wien gefahren!", "We went to Vienna!", "Feste, Vergangenes", "über Feste und Reisen sprechen", "Perfekt mit sein · im + Monat/Jahreszeit", "pp. 67–70"),
    (13, "Wie komme ich zum Bahnhof?", "How do I get to the station?", "Wege beschreiben", "Wegbeschreibung · um Hilfe bitten", "lokale Präpositionen + Dativ", "pp. 75–78"),
    (14, "Wie findest du die Wohnung?", "What do you think of the flat?", "Wohnen", "beschreiben und bewerten · Wohnungsanzeigen", "sein, ihr · Genitiv-s bei Namen", "pp. 79–82"),
    (15, "Mein Viertel gefällt mir!", "I like my neighbourhood!", "In der Stadt", "einen Ort bewerten · nach Einrichtungen fragen", "Verben mit Dativ · mir, dir, ihm…", "pp. 83–86"),
    (16, "Ich brauche einen Termin.", "I need an appointment.", "Termine, im Hotel", "Hilfe anbieten und bitten · sich entschuldigen · Termine", "vor, nach, in, für", "pp. 91–94"),
    (17, "Was willst du werden?", "What do you want to be?", "Pläne und Wünsche", "Wünsche äußern · über Pläne sprechen", "wollen · mit, ohne", "pp. 95–98"),
    (18, "Gute Besserung!", "Get well soon!", "Gesundheit und Krankheit", "Schmerzen beschreiben · Ratschläge geben", "Imperativ (Sie) · sollen · Körperteile", "pp. 99–102"),
    (19, "Früher hatte er lange Haare!", "He used to have long hair!", "Aussehen und Charakter", "Personen beschreiben · Smalltalk · erstaunt reagieren", "war, hatte · Perfekt ohne ge- · un-", "pp. 107–110"),
    (20, "Räum bitte dein Zimmer auf!", "Please tidy your room!", "Im Haushalt", "Bitten und Aufforderungen", "Imperativ (du, ihr) · mich, dich, ihn…", "pp. 111–114"),
    (21, "Hier darf man nicht parken!", "You can't park here!", "Regeln", "die Meinung sagen · über Regeln sprechen", "dürfen · müssen", "pp. 115–118"),
    (22, "Die Jacke ist schöner!", "The jacket is nicer!", "Kleidung", "über Kleidung sprechen und sie bewerten · Aussagen verstärken", "Komparativ und Superlativ · als, wie", "pp. 123–126"),
    (23, "So ein Wetter!", "What weather!", "Wetter", "Gründe angeben · über das Wetter sprechen · Postkarte", "denn · -los · Himmelsrichtungen", "pp. 127–130"),
    (24, "Alles Gute!", "All the best!", "Feste und Feiern", "Wünsche äußern · gratulieren · Einladungen", "würde · Ordinalzahlen", "pp. 131–134"),
]
LAST = {units[-1]: m for m, (_, _, units) in MODULE.items()}

_FAV = (SRC / "favicon.svg").read_text(encoding="utf-8")
ICONS = ('<link rel="icon" type="image/png" sizes="64x64" href="favicon.png">'
         f'<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,{base64.b64encode(_FAV.encode()).decode()}">'
         '<link rel="apple-touch-icon" href="apple-touch-icon.png">')


def copy_icons(out):
    for n in ("favicon.svg", "favicon.png", "favicon.ico", "apple-touch-icon.png"):
        shutil.copy(SRC / n, out / n)


def page(title, body, lang="en"):
    return f"""<!DOCTYPE html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">{ICONS}
<title>{html.escape(title)}</title><style>{css}</style></head>
<body>{body}</body></html>
"""


def node_json(js):
    return json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout)


def lesson_meta(path):
    js = (f"global.window=global;global.LESSONS=[];{path.read_text(encoding='utf-8')};const l=LESSONS[0];const h=l.hero||l.dialogues[0];"
          "console.log(JSON.stringify({id:l.id,rubrique:l.rubrique,num:l.num,title:l.title,titleFr:l.titleFr,pages:l.pages,"
          "scene:{scene:h.scene,people:h.people,staff:h.staff,wave:h.wave,sit:h.sit,title:l.titleFr},"
          "nv:l.vocab.length,nq:l.practice.length,nd:l.dialogues.length}))")
    return node_json(js)


def test_meta(path):
    js = f"global.window={{}};{path.read_text(encoding='utf-8')};const t=window.TEST;console.log(JSON.stringify({{id:t.id,rubrique:t.rubrique,after:t.after,title:t.title,titleFr:t.titleFr,pages:t.pages,covers:t.covers,exam:!!t.papers}}))"
    return node_json(js)


home = "" if standalone else 'window.COURSE_HOME="index.html";'
lessons, lesson_files = {}, {f.stem: f for f in (SRC / "lessons").glob("*.js")}
for f in sorted(lesson_files.values()):
    m = lesson_meta(f); lessons[m["num"]] = m
    scripts = f"<script>window.LESSONS=[];{home}</script><script>{f.read_text(encoding='utf-8')}</script><script>{art}</script><script>{engine}</script>"
    (OUT / f"{m['id']}.html").write_text(page(f"Lektion {m['num']} · {m['titleFr']} · Menschen A1", scripts), encoding="utf-8")
    print("built", OUT / f"{m['id']}.html")

if not standalone:
    allu = "".join(f"<script>{f.read_text(encoding='utf-8')}</script>" for f in sorted(lesson_files.values()))
    rev = (SRC / "revision.js").read_text(encoding="utf-8")
    (OUT / "revision.html").write_text(page("Wiederholung · Menschen A1", f"<script>window.LESSONS=[];{home}window.UCOL={json.dumps(UCOL)};</script>{allu}<script>{rev}</script>"), encoding="utf-8")
    print("built", OUT / "revision.html")

tests = []
for f in sorted((SRC / "tests").glob("*.js")) if (SRC / "tests").exists() else []:
    t = test_meta(f); tests.append(t)
    covered = "".join(f"<script>{lesson_files[c].read_text(encoding='utf-8')}</script>" for c in t["covers"])
    scripts = f"<script>window.LESSONS=[];{home}</script>{covered}<script>{f.read_text(encoding='utf-8')}</script><script>{art}</script><script>{engine}</script>"
    (OUT / f"{t['id']}.html").write_text(page(f"{t['title']} · Menschen A1", scripts), encoding="utf-8")
    print("built", OUT / f"{t['id']}.html")

if not standalone:
    parts = []
    for mo, (mde, men, units) in MODULE.items():
        cards = []
        for (n, tde, ten, topic, comm, gram, pages) in [c for c in TOC if c[0] in units]:
            col = UCOL[n]
            if n in lessons:
                l = lessons[n]
                cards.append(f'<a class="card lesson-link" href="{l["id"]}.html" data-id="{l["id"]}" style="border-left:6px solid {col}"><span class="thumb" data-scene=\'{html.escape(json.dumps(l["scene"]), quote=True)}\'></span>'
                             f'<span style="flex:1;min-width:0"><span class="ubadge" style="background:{col}">Lektion {n}</span> <span class="muted" style="font-size:12px">{html.escape(topic)} · book {pages}</span><br><span class="frt">{html.escape(tde)}</span><br>'
                             f'<span style="font-size:14px">{html.escape(ten)}</span><br><span class="muted" style="font-size:12px">{html.escape(gram)}</span><br>'
                             f'<span class="muted" style="font-size:12px">{l["nd"]} dialogues · {l["nv"]} words · {l["nq"]} exercises</span><br><span class="prog muted" style="font-size:12px"></span></span></a>')
            else:
                cards.append(f'<div class="card lesson-link soon" style="border-left:6px solid {col}"><span class="n" style="background:{col};color:#fff">{n}</span><span style="flex:1"><span class="frt">{html.escape(tde)}</span><br>'
                             f'<span style="font-size:14px">{html.escape(ten)}</span><br><span class="muted" style="font-size:12px">{html.escape(topic)} · {html.escape(gram)} · book {pages} · coming soon</span></span></div>')
            for t in sorted([t for t in tests if t["after"] == n], key=lambda t: t["exam"]):
                cards.append(f'<a class="card lesson-link test-link" href="{t["id"]}.html" data-test="{t["id"]}"><span class="n">{"🎓" if t["exam"] else "📝"}</span><span style="flex:1"><span class="frt">{html.escape(t["titleFr"])}</span><br>'
                             f'<span style="font-size:14px">{html.escape(t["title"])}</span><br><span class="muted" style="font-size:12px">{html.escape(t["pages"])} · {"4 papers /100 with timers" if t["exam"] else "Modultest + mastery test"}</span><br><span class="prog muted" style="font-size:12px"></span></span></a>')
        parts.append(f'<section class="rubrique"><h2><span class="rnum" style="background:{UCOL[units[-1]]}">{mo}</span> Modul {mo} · {html.escape(mde)} <span class="muted" style="font-size:16px;font-weight:400">· {html.escape(men)}</span></h2><div class="chapters">{"".join(cards)}</div></section>')
    built = len(lessons)
    nv = sum(l["nv"] for l in lessons.values()); nq = sum(l["nq"] for l in lessons.values()); nd = sum(l["nd"] for l in lessons.values())
    body = f"""<header class="top"><div class="top-inner"><div class="brand"><small>Interactive course · GermanDialogues</small><b>Menschen A1 · Deutsch als Fremdsprache</b></div></div></header>
<main>
<div class="card home-hero"><div><h1>Menschen A1</h1><p class="lead" style="margin-top:8px">An interactive German course built on the 24 Lektionen of <i>Menschen A1, Deutsch als Fremdsprache</i> (Hueber). Each Lektion follows the book's topic, communication goals, grammar and vocabulary, from your first <b>Hallo!</b> to the <b>Goethe-Zertifikat A1</b>.</p>
<p style="font-size:14px">Every Lektion has illustrated dialogues with audio, a shadow mode and a role mode, a colour-coded picture dictionary (<span class="g-m">der</span> · <span class="g-f">die</span> · <span class="g-n">das</span> · <span class="g-pl">plural</span>) with flashcards, grammar infographics and builders (conjugation grids, word-order boxes, article tables, contraction equations, clocks, maps…), the <i>Redemittel</i>, pronunciation, listening and dictation, book-style exercises, role-plays, a Landeskunde project with Goethe A1 practice, and culture notes on Germany, Austria and Switzerland.</p>
<p class="muted" style="font-size:13px">{built} of 24 Lektionen ready · {nd} dialogues · {nv} words · {nq} exercises · progress is saved in this browser</p></div><div id="hero-scene"></div></div>
<a class="card lesson-link" href="revision.html" style="border-left:6px solid #0f7b6c"><span class="n" style="background:#0f7b6c;color:#fff">📚</span><span style="flex:1"><span class="frt">Wiederholung</span><br><span style="font-size:14px">Search and revise the whole course: all the vocabulary (with articles and plurals), grammar points, <i>Redemittel</i> and common mistakes in one page. Printable, with a vocabulary export (CSV for Anki or a spreadsheet).</span></span></a>
<div class="card legend"><b>How each Lektion works</b><div class="lgrid">
<span>💬 <b>Dialoge</b> play, shadow, take a role</span><span>🗂️ <b>Wortschatz</b> picture dictionary + flashcards</span><span>🧩 <b>Grammatik</b> infographics + builders</span><span>🗨️ <b>Redemittel</b> the key phrases (Sie / du)</span>
<span>🗣️ <b>Aussprache</b> sounds + minimal pairs</span><span>🎧 <b>Hören</b> listening + dictation</span><span>✍️ <b>Übungen</b> book-style quiz</span><span>🛠️ <b>Projekt & Prüfung</b> project + Goethe A1 practice</span></div></div>
{''.join(parts)}</main>
<footer>Topics, communication goals, grammar points and vocabulary follow <i>Menschen A1</i> (Hueber). Dialogues, characters, explanations, illustrations and exercises are original. Audio is your device's German text-to-speech voice.</footer>
<script>{art}</script>
<script>
document.getElementById("hero-scene").innerHTML=ART.scene({{scene:"cafe",people:{{"A":"f1","B":"m3","C":"f4","D":"m1"}}}});
document.querySelectorAll("[data-scene]").forEach(el=>{{try{{el.innerHTML=ART.scene(JSON.parse(el.dataset.scene));}}catch(e){{}}}});
try{{const S=JSON.parse(localStorage.getItem("german-menschen-a1-v1")||"{{}}");
document.querySelectorAll("[data-id]").forEach(a=>{{const l=(S.lessons||{{}})[a.dataset.id];if(!l)return;const n=Object.keys(l.done||{{}}).length;
a.querySelector(".prog").textContent=(n>=10?"✓ ":"")+n+"/10 sections"+(l.best&&l.best.practice!=null?" · Übungen "+l.best.practice+"%":"");}});
document.querySelectorAll("[data-test]").forEach(a=>{{const t=(S.tests||{{}})[a.dataset.test];if(!t||!t.attempts.length)return;const b=m=>{{const x=t.attempts.filter(y=>y.mode===m);return x.length?Math.max(...x.map(y=>y.pct))+"%":"—"}};
a.querySelector(".prog").textContent="test "+b("book")+" · mastery "+b("mastery");}});}}catch(e){{}}
</script>"""
    (OUT / "index.html").write_text(page("Menschen A1 · Interactive German course", body), encoding="utf-8")
    print("built", OUT / "index.html")

copy_icons(OUT)
