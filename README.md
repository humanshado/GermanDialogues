# Menschen A1: interactive German course

Interactive lessons for **Menschen A1, Deutsch als Fremdsprache** (Hueber): 24 Lektionen in 8 Module, each built around the book's topic, communication goals, grammar and vocabulary, from your first *Hallo!* to the Goethe-Zertifikat A1. It's the German companion to the [Édito A2 French course](https://github.com/humanshado/FrenchDialogues-A2).

The book's topics, situations, grammar points and vocabulary are followed Lektion by Lektion. The dialogues, characters, explanations, illustrations and exercises are original, so the book's texts, recordings and answer key are not reproduced.

## What's in each Lektion

| Tab | What you do |
|---|---|
| 🏠 Überblick | The Lektion's opening phrase, its situations, goals, an at-a-glance card and your progress |
| 💬 Dialoge | Illustrated scenes (the speaker animates as each line plays), with audio and translations. **▶ Play** · **🔁 Shadow** (pauses so you can repeat) · **🎭 Be…** (take one role: the course plays the other part and waits for you) · **🙈 Hide text** (listening test) |
| 🗂️ Wortschatz | A colour-coded **picture dictionary** (blue *der*, red *die*, green *das*, orange plural) with every noun's plural, a list view, and flashcards in both directions with spaced repetition |
| 🧩 Grammatik | Rules with **infographics** (conjugation grids with quiz-me, **word-order boxes** showing position 2 and the *Satzklammer*, article tables, family trees, du/Sie comparisons, flags with *aus der Schweiz*, number tiles, the alphabet with Ä Ö Ü ß, clocks, calendars, street maps, the *sein*-house for the Perfekt, a body chart…) and **builders** (article × case builder, preposition + article contractions, sorting games, sentence combos, number / price / time / date trainers, a spelling machine) |
| 🗨️ Redemittel | Key phrases grouped by function, with badges for **Sie** (formal) and **du** (informal), plus a two-lane **conversation map** |
| 🗣️ Aussprache | Sound cards, minimal pairs, a “which did you hear?” game and a recorder |
| 🎧 Hören | Listening quizzes on words and dialogue lines, **der / die / das?**, a Lektion-specific ear game, and dictation |
| ✍️ Übungen | Book-style exercises: richtig oder falsch, ergänzen, wählen, Sätze bilden, Dialoge ordnen, zuordnen, typed answers (with ä ö ü ß buttons; ae / oe / ue / ss are accepted but flagged) |
| 🎭 Rollenspiel | Guided role-plays with memo notes and model answers |
| 🛠️ Projekt & Prüfung | A **Landeskunde project**, a **Goethe-Zertifikat A1** practice task with strategies, and a language **Spiel** |
| 🇩🇪 Landeskunde | Culture notes on Germany, Austria and Switzerland (D-A-CH), **Klischee?** boxes, *Übrigens* and *Sprache* notes, memory tips and a *Nicht so… sondern so!* list of common mistakes |
| 🔁 Wiederholung | Progress, and the words due for review |

The chips at the top of every page show or hide the English and the say-it hints, switch the gender colours on and off, and change the audio speed. Audio comes from the browser's German text-to-speech voice. Progress is saved in your browser's localStorage.

After each Modul, a **Modultest** has a 📘 fixed test (about 40 points, with a Goethe-style listening and reading section; options are shuffled on every attempt), a 🎯 **Mastery test** (about 30 new randomised questions each time) and 📈 **Ergebnisse** (history, best scores, Lektionen to revise).

📚 **Wiederholung** (`revision.html`): every Lektion's vocabulary (with articles and plurals), grammar points, Redemittel and common mistakes in one searchable page, with a words-to-review filter, print styles and a CSV export for Anki.

## Use it

Enable **GitHub Pages**: Settings → Pages → Deploy from a branch → `main`, folder `/docs`.
Then open `https://humanshado.github.io/GermanDialogues/`. You can also open `docs/index.html` locally.

## Structure

```
src/engine.js          lesson engine (all tabs, quizzes, widgets, infographics, tests)
src/art.js             SVG illustration library: characters, scene backdrops, flags, maps, diagrams
src/style.css          shared styles
src/revision.js        the Wiederholung page (search, print, CSV export)
src/lessons/l01.js     Lektion content (one file per Lektion)
src/tests/m1-test.js   Modultests (m1 = Lektionen 1–3, m2 = 4–6…)
src/tests/goethe-a1-modell.js  Goethe-Zertifikat A1 mock exam (4 papers)
tools/check.js         content checker (answer indexes, missing fields, article/gender mismatches…)
build.py               builds docs/ (site + course home) or dist/ (--standalone pages)
docs/                  built site served by GitHub Pages
```

Workflow: `node tools/check.js` → `python3 build.py`.

## Progress

- [x] Modul 1 · Erste Kontakte: Lektion 1 *Hallo! Wie geht's?*, Lektion 2 *Was sind Sie von Beruf?*, Lektion 3 *Meine Familie* + Modultest
- [x] Modul 2 · Dinge und Preise: Lektion 4 *Was kostet der Stuhl?*, Lektion 5 *Wie heißt das auf Deutsch?*, Lektion 6 *Der Drucker funktioniert nicht!* + Modultest
- [x] Modul 3 · Freizeit und Essen: Lektion 7 *Was kannst du gut?*, Lektion 8 *Hast du am Samstag Zeit?*, Lektion 9 *Guten Appetit!* + Modultest
- [x] Modul 4 · Unterwegs und Erlebnisse: Lektion 10 *Der Zug fährt gleich ab!*, Lektion 11 *Wie war dein Tag?*, Lektion 12 *Wir sind nach Wien gefahren!* + Modultest
- [x] Modul 5 · Stadt und Wohnen: Lektion 13 *Wie komme ich zum Bahnhof?*, Lektion 14 *Wie findest du die Wohnung?*, Lektion 15 *Mein Viertel gefällt mir!* + Modultest
- [x] Modul 6 · Termine, Pläne, Gesundheit: Lektion 16 *Ich brauche einen Termin.*, Lektion 17 *Was willst du werden?*, Lektion 18 *Gute Besserung!* + Modultest
- [x] Modul 7 · Menschen und Regeln: Lektion 19 *Früher hatte er lange Haare!*, Lektion 20 *Räum bitte dein Zimmer auf!*, Lektion 21 *Hier darf man nicht parken!* + Modultest
- [x] Modul 8 · Kleidung, Wetter, Feste: Lektion 22 *Die Jacke ist schöner!*, Lektion 23 *So ein Wetter!*, Lektion 24 *Alles Gute!* + Modultest
- [x] Goethe-Zertifikat A1 · Modellprüfung: an original mock exam in the Start Deutsch 1 format (Hören, Lesen, Schreiben, Sprechen, scaled to /100, pass at 60), with timers, self-marked writing and speaking with model answers, and a pass/fail report

All 24 Lektionen are done: 120 dialogues, 946 words, 657 activities, 8 Modultests and the mock exam.
