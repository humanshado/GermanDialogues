// Modul 7 · Modultest « Menschen und Regeln » (Lektionen 19–21, book pp. 107–122)
// Original test, Goethe A1 style: one point per item, answers explained. Covers l19, l20, l21.
window.TEST = {
  id: "m7-test", rubrique: 7, after: 21,
  title: "Modul 7 test · People and rules",
  titleFr: "Modultest 7 · Menschen und Regeln",
  covers: ["l19", "l20", "l21"],
  pages: "Lektionen 19–21 · book pp. 107–122",
  intro: "Do the whole test without looking anything up, then check each section. Section 5 is a Goethe A1-style listening task (short conversations), section 6 a reading task (a house notice). Your results list the Lektionen to revise before Modul 8.",
  sections: [
    { id: "s1", type: "choose", marks: 8, instr: "Was sagen Sie?", instrEn: "What do you say in each situation? Choose the best answer.",
      items: [
        { s: "A friend tells you he was a professional dancer. You're surprised.", o: ["Echt? Das gibt's doch nicht!", "Das stimmt nicht, gern geschehen.", "Gute Besserung!"], a: 0, lesson: "l19" },
        { s: "You say that as a child you were shy.", o: ["Als Kind war ich schüchtern.", "Als Kind bin ich schüchtern gewesen hatte.", "Als Kind ich war schüchtern."], a: 0, lesson: "l19" },
        { s: "You describe your brother: tall, short hair, glasses.", o: ["Er ist groß, hat kurze Haare und trägt eine Brille.", "Er hat groß, ist kurze Haare und trägt Brillen.", "Er ist groß kurze Haare Brille."], a: 0, lesson: "l19" },
        { s: "You ask your child to tidy his room (friendly).", o: ["Räum bitte dein Zimmer auf!", "Du räumst bitte auf dein Zimmer!", "Räumst bitte dein Zimmer auf!"], a: 0, lesson: "l20" },
        { s: "You ask two friends to help you.", o: ["Helft mir bitte!", "Hilf mir bitte!", "Helfen mir bitte!"], a: 0, lesson: "l20" },
        { s: "You tell someone that smoking is not allowed here.", o: ["Hier darf man nicht rauchen.", "Hier muss man nicht rauchen.", "Hier will man nicht rauchen."], a: 0, lesson: "l21" },
        { s: "You tell a colleague he doesn't have to come early tomorrow.", o: ["Du musst morgen nicht früh kommen.", "Du darfst morgen nicht früh kommen.", "Du sollst morgen früh nicht kommen dürfen."], a: 0, lesson: "l21" },
        { s: "You disagree politely.", o: ["Das sehe ich anders.", "Da hast du recht.", "Genau!"], a: 0, lesson: "l21" }
      ] },
    { id: "s2", type: "type", marks: 10, instr: "Ergänzen Sie.", instrEn: "Type the missing word.",
      items: [
        { p: "Früher ___ er lange Haare. (haben)", a: "hatte", lesson: "l19" },
        { p: "Wo ___ ihr gestern Abend? (sein)", a: "wart", lesson: "l19" },
        { p: "Hast du die Aufgabe ___? (verstehen)", a: "verstanden", lesson: "l19" },
        { p: "Er kommt immer zu spät. Er ist ___pünktlich.", a: "un", lesson: "l19" },
        { p: "___ mir bitte! (helfen, du)", a: "Hilf", lesson: "l20" },
        { p: "Kinder, ___ bitte leise! (sein, ihr)", a: "seid", lesson: "l20" },
        { p: "Der Müll ist voll. Bring ___ bitte raus!", a: "ihn", lesson: "l20" },
        { p: "Bei Rot ___ man stehen. (müssen)", a: "muss", lesson: "l21" },
        { p: "___ ich hier parken? (dürfen)", a: "Darf", lesson: "l21" },
        { p: "Ihr ___ den Müll trennen. (müssen)", a: "müsst", lesson: "l21" }
      ] },
    { id: "s3", type: "dialogue", marks: 6, instr: "Ergänzen Sie die Dialoge.", instrEn: "Choose the line that completes each mini-dialogue.",
      items: [
        { lines: [["A", "Wie sieht deine Schwester aus?"], ["B", "___"]], o: ["Sie ist klein und hat lockige Haare.", "Sie ist sehr nett und lustig.", "Sie sieht gern fern."], a: 0, lesson: "l19" },
        { lines: [["A", "Woher kennt ihr euch?"], ["B", "___"]], o: ["Wir waren zusammen in der Schule.", "Wir kennen uns gut.", "Aus Leipzig."], a: 0, lesson: "l19" },
        { lines: [["A", "Kannst du bitte spülen?"], ["B", "___"]], o: ["Klar, mache ich!", "Gern geschehen!", "Schon gut."], a: 0, lesson: "l20" },
        { lines: [["A", "Wo ist die Lampe? Ich finde ___ nicht."], ["B", "Im Wohnzimmer."]], o: ["sie", "ihn", "ihr"], a: 0, lesson: "l20" },
        { lines: [["A", "Darf ich hier mit dem Hund rein?"], ["B", "___"]], o: ["Nein, leider nicht. Hunde sind verboten.", "Nein, Sie müssen nicht.", "Ja, Sie dürfen nicht."], a: 0, lesson: "l21" },
        { lines: [["A", "Ich finde, man soll mehr Fahrrad fahren."], ["B", "___"]], o: ["Da hast du recht!", "Da bist du recht!", "Das finde ich, stimmt."], a: 0, lesson: "l21" }
      ] },
    { id: "s4", type: "match", marks: 6, instr: "Was passt zusammen?", instrEn: "Match each word with its opposite.",
      items: [
        { a: "groß", b: "klein", lesson: "l19" }, { a: "fleißig", b: "faul", lesson: "l19" }, { a: "pünktlich", b: "unpünktlich", lesson: "l19" },
        { a: "sauber", b: "schmutzig", lesson: "l20" }, { a: "anmachen", b: "ausmachen", lesson: "l20" }, { a: "erlaubt", b: "verboten", lesson: "l21" }
      ] },
    { id: "s5", type: "listen", marks: 6, instr: "Hören Sie und wählen Sie.", instrEn: "Goethe A1 Hören style: listen (twice if you like) and choose the right answer.",
      items: [
        { q: "Wer ist Paul?", say: "— Ist Paul der Mann mit dem Bart? — Nein, Paul hat keinen Bart. Er ist der mit der Brille und den kurzen Haaren.", o: ["der Mann mit Brille und kurzen Haaren", "der Mann mit Bart", "der Mann mit langen Haaren"], a: 0, lesson: "l19" },
        { q: "Wie war die Lehrerin?", say: "Meine erste Lehrerin war sehr nett und geduldig. Wir hatten nie Angst vor ihr.", o: ["nett und geduldig", "streng", "ungeduldig"], a: 0, lesson: "l19" },
        { q: "Was soll Ben machen?", say: "Ben, ich koche heute. Kannst du bitte den Tisch decken und den Müll rausbringen?", o: ["den Tisch decken und den Müll rausbringen", "kochen", "spülen"], a: 0, lesson: "l20" },
        { q: "Wer putzt diese Woche das Bad?", say: "Diese Woche putzt Mia die Küche und ich putze das Bad. Paul saugt Staub.", o: ["die Sprecherin", "Mia", "Paul"], a: 0, lesson: "l20" },
        { q: "Was darf man im Museum nicht?", say: "Liebe Besucher, im Museum dürfen Sie gern fotografieren, aber bitte nicht essen und trinken.", o: ["essen und trinken", "fotografieren", "sprechen"], a: 0, lesson: "l21" },
        { q: "Muss die Frau morgen arbeiten?", say: "Morgen ist ein Feiertag. Ich muss nicht arbeiten, ich kann lange schlafen!", o: ["Nein.", "Ja, ab acht.", "Ja, aber nur bis Mittag."], a: 0, lesson: "l21" }
      ] },
    { id: "s6", type: "tf", marks: 6, instr: "Lesen Sie den Aushang. Richtig oder falsch?", instrEn: "Read the notice in the stairwell, then decide: true or false.",
      doc: { type: "card", style: "label", caption: "📌 A notice in the stairwell", title: "LIEBE NACHBARN!", sub: "Lindenstraße 12", rows: [
        ["🎉", "Am Samstag, 14. Juni, feiere ich meinen Geburtstag. Es wird vielleicht ein bisschen laut. Entschuldigung!"],
        ["🕛", "Wir sind nur bis Mitternacht in der Wohnung, dann gehen wir in eine Bar."],
        ["🚲", "Bitte stellen Sie am Samstag keine Fahrräder in den Flur: Wir brauchen den Platz für die Getränke."],
        ["🍰", "Sie sind auch herzlich eingeladen! Sie müssen nichts mitbringen."],
        ["🙋", "Ihre Nachbarin Amaka Okafor, 3. Stock"]
      ] },
      items: [
        { s: "Amaka hat am 14. Juni Geburtstag.", ok: true, lesson: "l19" },
        { s: "Die Party in der Wohnung geht bis drei Uhr.", ok: false, why: "nur bis Mitternacht", lesson: "l21" },
        { s: "Am Samstag darf man keine Fahrräder in den Flur stellen.", ok: true, lesson: "l21" },
        { s: "Die Nachbarn müssen Getränke mitbringen.", ok: false, why: "Sie müssen nichts mitbringen.", lesson: "l21" },
        { s: "Die Nachbarn sind zur Party eingeladen.", ok: true, lesson: "l20" },
        { s: "Amaka wohnt im Erdgeschoss.", ok: false, why: "im 3. Stock", lesson: "l19" }
      ] }
  ],
  selfCheck: [
    ["Ich kann das Aussehen und den Charakter von Personen beschreiben.", "I can describe people's appearance and character."],
    ["Ich kann mit war und hatte über früher sprechen.", "I can talk about the past with war and hatte."],
    ["Ich kann im Alltag um etwas bitten und Aufforderungen geben (du / ihr).", "I can make requests and give instructions (du / ihr)."],
    ["Ich kann Personalpronomen im Akkusativ benutzen.", "I can use Akkusativ pronouns."],
    ["Ich kann über Regeln sprechen: dürfen, müssen, nicht müssen.", "I can talk about rules with dürfen and müssen."],
    ["Ich kann meine Meinung sagen und zustimmen oder widersprechen.", "I can give my opinion and agree or disagree."]
  ]
};
