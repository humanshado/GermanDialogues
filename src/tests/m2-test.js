// Modul 2 · Modultest « Dinge und Preise » (Lektionen 4–6, book pp. 27–42)
// Original test, Goethe A1 style: one point per item, answers explained. Covers l04, l05, l06.
window.TEST = {
  id: "m2-test", rubrique: 2, after: 6,
  title: "Modul 2 test · Things and prices",
  titleFr: "Modultest 2 · Dinge und Preise",
  covers: ["l04", "l05", "l06"],
  pages: "Lektionen 4–6 · book pp. 27–42",
  intro: "Do the whole test without looking anything up, then check each section. Section 5 is a Goethe A1-style listening task with prices and numbers, section 6 a reading task (an email). Your results list the Lektionen to revise before Modul 3.",
  sections: [
    { id: "s1", type: "choose", marks: 8, instr: "Was sagen Sie?", instrEn: "What do you say in each situation? Choose the best answer.",
      items: [
        { s: "You ask the price of a lamp.", o: ["Was kostet die Lampe?", "Wie kostet die Lampe?", "Wer kostet die Lampe?"], a: 0, lesson: "l04" },
        { s: "A shop assistant offers help; you're just looking.", o: ["Nein, danke. Ich schaue nur.", "Ja, ich bin teuer.", "Gern geschehen!"], a: 0, lesson: "l04" },
        { s: "You give your opinion of a sofa (das).", o: ["Ich finde es sehr bequem.", "Ich finde er sehr bequem.", "Es findet bequem."], a: 0, lesson: "l04" },
        { s: "You don't know a word.", o: ["Wie heißt das auf Deutsch?", "Was heißt du auf Deutsch?", "Wie bitte heißt?"], a: 0, lesson: "l05" },
        { s: "Someone thanks you.", o: ["Gern geschehen!", "Vielen Dank!", "Wie bitte?"], a: 0, lesson: "l05" },
        { s: "You say it's not a pen.", o: ["Das ist kein Kuli.", "Das ist nicht ein Kuli.", "Das ist keine Kuli."], a: 0, lesson: "l05" },
        { s: "You ask to speak to Mr Brandt on the phone.", o: ["Kann ich bitte Herrn Brandt sprechen?", "Ich bin Herr Brandt.", "Brandt, auf Wiederhören!"], a: 0, lesson: "l06" },
        { s: "You end a phone call.", o: ["Auf Wiederhören!", "Auf Wiedersehen!", "Guten Tag!"], a: 0, lesson: "l06" }
      ] },
    { id: "s2", type: "type", marks: 10, instr: "Ergänzen Sie.", instrEn: "Type the missing word: article, pronoun, plural, accusative…",
      items: [
        { p: "___ Stuhl ist alt. (the)", a: "Der", lesson: "l04" },
        { p: "Das Bett? ___ kostet 159 Euro.", a: "Es", lesson: "l04" },
        { p: "Die Lampe? ___ ist praktisch.", a: "Sie", lesson: "l04" },
        { p: "Das ist ___ Brille. (a)", a: "eine", lesson: "l05" },
        { p: "Nein, das ist ___ Handy. (not a)", a: "kein", lesson: "l05" },
        { p: "Der Tisch ist ___ Holz.", a: "aus", lesson: "l05" },
        { p: "Ich brauche ___ Laptop. (a)", a: "einen", lesson: "l06" },
        { p: "Wir haben ___ Drucker. (no)", a: "keinen", lesson: "l06" },
        { p: "Plural: die Maus → die ___", a: "Mäuse", lesson: "l06" },
        { p: "Plural: das Buch → die ___", a: "Bücher", lesson: "l06" }
      ] },
    { id: "s3", type: "dialogue", marks: 6, instr: "Ergänzen Sie die Dialoge.", instrEn: "Choose the line that completes each mini-dialogue.",
      items: [
        { lines: [["A", "Wie findest du den Schrank?"], ["B", "___"]], o: ["Ich finde ihn zu groß.", "Er kostet zu groß.", "Ja, gern."], a: 0, lesson: "l04" },
        { lines: [["A", "Kann ich Ihnen helfen?"], ["B", "___"]], o: ["Ja, gern. Ich suche einen Spiegel.", "Nein, er ist billig.", "Tschüs!"], a: 0, lesson: "l04" },
        { lines: [["A", "Welche Farbe hat die Tasche?"], ["B", "___"]], o: ["Sie ist rot.", "Sie ist aus Leder.", "Sie ist eine Tasche."], a: 0, lesson: "l05" },
        { lines: [["A", "Ist das ein Kuli?"], ["B", "___"]], o: ["Nein, das ist ein Bleistift.", "Doch, das ist kein Kuli.", "Nein, das ist nicht Kuli."], a: 0, lesson: "l05" },
        { lines: [["A", "Tut mir leid, Frau Weber ist nicht da."], ["B", "___"]], o: ["Kann sie mich bitte zurückrufen?", "Einen Moment, bitte.", "Ich verbinde."], a: 0, lesson: "l06" },
        { lines: [["A", "Was brauchst du?"], ["B", "___"]], o: ["Ein Ladekabel. Mein Akku ist leer.", "Der Akku ist leer.", "Den Akku ist leer."], a: 0, lesson: "l06" }
      ] },
    { id: "s4", type: "match", marks: 6, instr: "Was passt zusammen?", instrEn: "Match each word with its plural.",
      items: [
        { a: "der Stuhl", b: "die Stühle", lesson: "l04" }, { a: "das Bett", b: "die Betten", lesson: "l04" }, { a: "die Tasche", b: "die Taschen", lesson: "l05" },
        { a: "das Handy", b: "die Handys", lesson: "l05" }, { a: "der Drucker", b: "die Drucker", lesson: "l06" }, { a: "das Passwort", b: "die Passwörter", lesson: "l06" }
      ] },
    { id: "s5", type: "listen", marks: 6, instr: "Hören Sie und wählen Sie.", instrEn: "Goethe A1 Hören, Teil 1 style: listen (twice if you like) and choose a, b or c.",
      items: [
        { q: "Was kostet der Tisch?", say: "Der Tisch kostet hundertneunundachtzig Euro. Die Stühle kosten je dreißig Euro.", o: ["189 €", "198 €", "30 €"], a: 0, lesson: "l04" },
        { q: "Wie findet der Mann die Lampe?", say: "Die Lampe? Hm, ich finde sie ein bisschen hässlich. Aber sie ist billig.", o: ["hässlich", "teuer", "modern"], a: 0, lesson: "l04" },
        { q: "Welche Farbe hat der Regenschirm?", say: "Mein Regenschirm ist weg. Er ist gelb, mit weißen Punkten.", o: ["gelb", "weiß", "grün"], a: 0, lesson: "l05" },
        { q: "Was sucht die Frau?", say: "Entschuldigung, ich suche meine Brille. Sie ist braun und aus Plastik.", o: ["ihre Brille", "ihre Tasche", "ihr Handy"], a: 0, lesson: "l05" },
        { q: "Was ist kaputt?", say: "Hallo, hier ist Sander. Bei uns im Büro ist der Kopierer kaputt. Können Sie heute noch kommen?", o: ["der Kopierer", "der Drucker", "der Computer"], a: 0, lesson: "l06" },
        { q: "Wie ist die Telefonnummer?", say: "Rufen Sie mich bitte zurück: null drei null, sechsundvierzig, achtzehn, zweiundsiebzig.", o: ["030 46 18 72", "030 64 81 27", "030 46 80 72"], a: 0, lesson: "l06" }
      ] },
    { id: "s6", type: "tf", marks: 6, instr: "Lesen Sie die E-Mail. Richtig oder falsch?", instrEn: "Read Tomás' email to his sister, then decide: true or false.",
      doc: { type: "card", style: "receipt", caption: "📧 Read the email", title: "Betreff: Meine Wohnung!", sub: "Von: Tomás · An: Lucía", rows: [["", "Hallo Lucía, meine Wohnung ist jetzt fast fertig!"], ["", "Die Küche ist vom Vormieter, sie war nicht teuer: 900 Euro."], ["", "Das Bett ist neu, es ist sehr bequem. Ein Sofa habe ich noch nicht."], ["", "Am Samstag gehe ich auf den Flohmarkt. Ich brauche einen Tisch und zwei Stühle."], ["", "Mein Laptop ist leider kaputt, ich schreibe vom Handy. Liebe Grüße, Tomás"]] },
      items: [
        { s: "Die Küche hat 900 Euro gekostet.", ok: true, lesson: "l04" },
        { s: "Tomás hat schon ein Sofa.", ok: false, why: "Ein Sofa habe ich noch nicht.", lesson: "l04" },
        { s: "Das Bett ist alt.", ok: false, why: "Das Bett ist neu.", lesson: "l04" },
        { s: "Tomás braucht einen Tisch.", ok: true, lesson: "l06" },
        { s: "Tomás schreibt die E-Mail am Laptop.", ok: false, why: "His laptop is broken; he writes from his phone.", lesson: "l06" },
        { s: "Am Samstag geht Tomás auf den Flohmarkt.", ok: true, lesson: "l04" }
      ] }
  ],
  selfCheck: [
    ["Ich kann nach Preisen fragen und Preise verstehen.", "I can ask for and understand prices."],
    ["Ich kann sagen, wie ich etwas finde.", "I can give my opinion of something."],
    ["Ich kann nach Wörtern fragen und um Wiederholung bitten.", "I can ask for words and ask people to repeat."],
    ["Ich kann Gegenstände beschreiben: Farbe, Form, Material.", "I can describe objects."],
    ["Ich kann am Telefon nach einer Person fragen.", "I can ask for someone on the phone."]
  ]
};
