// Modul 1 · Modultest « Erste Kontakte » (Lektionen 1–3, book pp. 11–26)
// Original test, Goethe A1 style: one point per item, answers explained. Covers l01, l02, l03.
window.TEST = {
  id: "m1-test", rubrique: 1, after: 3,
  title: "Modul 1 test · First contacts",
  titleFr: "Modultest 1 · Erste Kontakte",
  covers: ["l01", "l02", "l03"],
  pages: "Lektionen 1–3 · book pp. 11–26",
  intro: "Do the whole test without looking anything up, then check each section. Section 5 is a Goethe A1-style listening task (play each recording twice), section 6 a reading task. Your results list the Lektionen to revise before Modul 2.",
  sections: [
    { id: "s1", type: "choose", marks: 8, instr: "Was sagen Sie?", instrEn: "What do you say in each situation? Choose the best answer.",
      items: [
        { s: "You meet your neighbour Frau Krause at 8 a.m.", o: ["Guten Morgen, Frau Krause!", "Gute Nacht, Frau Krause!", "Tschüs, Krause!"], a: 0, lesson: "l01" },
        { s: "You ask a stranger how she is.", o: ["Wie geht es Ihnen?", "Wie geht's dir?", "Wie heißt du?"], a: 0, lesson: "l01" },
        { s: "You didn't understand.", o: ["Wie bitte?", "Freut mich!", "Bis später!"], a: 0, lesson: "l01" },
        { s: "You ask a friend where she's from.", o: ["Woher kommst du?", "Wo kommst du?", "Woher wohnst du?"], a: 0, lesson: "l01" },
        { s: "You ask a stranger about her job.", o: ["Was sind Sie von Beruf?", "Was machst du beruflich?", "Wie alt sind Sie?"], a: 0, lesson: "l02" },
        { s: "You say you're not married.", o: ["Ich bin ledig.", "Ich bin verheiratet.", "Ich bin geschieden nicht."], a: 0, lesson: "l02" },
        { s: "You point at your mother in a photo.", o: ["Das ist meine Mutter.", "Das ist mein Mutter.", "Das sind meine Mutter."], a: 0, lesson: "l03" },
        { s: "« Hast du keine Geschwister? » You have a brother.", o: ["Doch, einen Bruder.", "Ja, einen Bruder.", "Nein, einen Bruder."], a: 0, lesson: "l03" }
      ] },
    { id: "s2", type: "type", marks: 10, instr: "Ergänzen Sie.", instrEn: "Type the missing word: verb form, question word, possessive, number…",
      items: [
        { p: "Wie ___ du? — Ich heiße Yuki. (heißen)", a: "heißt", lesson: "l01" },
        { p: "Ich ___ aus Nigeria. (kommen)", a: "komme", lesson: "l01" },
        { p: "___ wohnen Sie? — In Wien.", a: "Wo", lesson: "l01" },
        { p: "Du ___ auch im Kurs, oder? (sein)", a: "bist", lesson: "l01" },
        { p: "Ihr ___ im Hotel, oder? (arbeiten)", a: "arbeitet", lesson: "l02" },
        { p: "Wir ___ nicht verheiratet. (sein)", a: "sind", lesson: "l02" },
        { p: "Herr Klein ist Arzt, Frau Klein ist auch ___.", a: "Ärztin", lesson: "l02" },
        { p: "Mein Vater ___ nur Spanisch. (sprechen)", a: "spricht", lesson: "l03" },
        { p: "Ist das ___ Bruder, Emre? (your)", a: "dein", lesson: "l03" },
        { p: "Das sind ___ Großeltern. (my)", a: "meine", lesson: "l03" }
      ] },
    { id: "s3", type: "dialogue", marks: 6, instr: "Ergänzen Sie die Dialoge.", instrEn: "Choose the line that completes each mini-dialogue.",
      items: [
        { lines: [["A", "Hallo, ich bin Jonas!"], ["B", "___"]], o: ["Hallo, Jonas! Ich bin Amaka. Freut mich!", "Gute Nacht, Jonas!", "Aus Nigeria."], a: 0, lesson: "l01" },
        { lines: [["A", "Wie geht's?"], ["B", "___"]], o: ["Es geht. Ich bin müde.", "Ich heiße Malte.", "Aus Rostock."], a: 0, lesson: "l01" },
        { lines: [["A", "Wie ist deine Handynummer?"], ["B", "___"]], o: ["0176 35 92 18.", "Ich bin 35.", "In der Goethestraße."], a: 0, lesson: "l02" },
        { lines: [["A", "Was machst du beruflich?"], ["B", "___"]], o: ["Ich bin Krankenpfleger.", "Ich bin ein Krankenpfleger.", "Ich mache Krankenhaus."], a: 0, lesson: "l02" },
        { lines: [["A", "Sprichst du Englisch?"], ["B", "___"]], o: ["Ja, ganz gut.", "Doch, ganz gut.", "Ja, ich bin Englisch."], a: 0, lesson: "l03" },
        { lines: [["A", "Wer ist das?"], ["B", "___"]], o: ["Das ist meine Tante Petra.", "Sie ist in Rostock.", "Ja, das ist sie."], a: 0, lesson: "l03" }
      ] },
    { id: "s4", type: "match", marks: 6, instr: "Was passt zusammen?", instrEn: "Match each question with its answer.",
      items: [
        { a: "Wie heißen Sie?", b: "Mein Name ist Berger.", lesson: "l01" },
        { a: "Woher kommst du?", b: "Aus der Türkei.", lesson: "l01" },
        { a: "Wie alt bist du?", b: "Dreiunddreißig.", lesson: "l02" },
        { a: "Sind Sie verheiratet?", b: "Nein, geschieden.", lesson: "l02" },
        { a: "Hast du Kinder?", b: "Ja, eine Tochter.", lesson: "l03" },
        { a: "Welche Sprachen sprichst du?", b: "Arabisch und Deutsch.", lesson: "l03" }
      ] },
    { id: "s5", type: "listen", marks: 6, instr: "Hören Sie und wählen Sie.", instrEn: "Goethe A1 Hören style: listen (twice if you like) and choose the right answer.",
      items: [
        { q: "Woher kommt die Frau?", say: "Hallo, ich bin Sofia. Ich komme aus Italien, aus Rom, aber ich wohne jetzt in München.", o: ["aus Italien", "aus München", "aus Spanien"], a: 0, lesson: "l01" },
        { q: "Wie ist die Telefonnummer?", say: "Meine Nummer ist null eins sechs drei, siebenundvierzig, zwölf, neunundachtzig.", o: ["0163 47 12 89", "0163 74 12 98", "0136 47 21 89"], a: 0, lesson: "l02" },
        { q: "Was ist der Mann von Beruf?", say: "Ich heiße Ali Demir, ich bin vierzig Jahre alt und ich arbeite als Kellner in einem Restaurant.", o: ["Kellner", "Koch", "Taxifahrer"], a: 0, lesson: "l02" },
        { q: "Wie alt ist der Mann?", say: "Ich heiße Ali Demir, ich bin vierzig Jahre alt.", o: ["40", "14", "44"], a: 0, lesson: "l02" },
        { q: "Wer wohnt in Hamburg?", say: "Meine Eltern wohnen in Dresden, aber meine Schwester wohnt in Hamburg.", o: ["die Schwester", "die Eltern", "der Bruder"], a: 0, lesson: "l03" },
        { q: "Wie gut spricht die Frau Deutsch?", say: "Deutsch? Na ja, ich spreche nur ein bisschen Deutsch. Ich lerne erst seit zwei Monaten.", o: ["ein bisschen", "sehr gut", "gar nicht"], a: 0, lesson: "l03" }
      ] },
    { id: "s6", type: "tf", marks: 6, instr: "Lesen Sie den Text. Richtig oder falsch?", instrEn: "Read Paula's profile, then decide: true or false.",
      doc: { type: "form", style: "web", caption: "💻 An online profile · Sprachtandem Leipzig", title: "Paula Hoffmann · Tandem-Partnerin gesucht!", photo: "f1", fields: [["Über mich", "Hallo! Ich heiße Paula, ich bin 27 und ich komme aus Dresden."], ["", "Jetzt wohne ich in Leipzig. Ich bin Grafikerin und arbeite bei einer Werbefirma."], ["", "Ich bin nicht verheiratet, aber ich habe einen Freund, Max."], ["Sprachen", "Deutsch (Muttersprache), Englisch (sehr gut), Spanisch (ein bisschen)"], ["Ich suche", "einen Tandempartner für Spanisch!"]] },
      items: [
        { s: "Paula kommt aus Leipzig.", ok: false, why: "She comes from Dresden; she lives in Leipzig now.", lesson: "l01" },
        { s: "Paula ist Grafikerin.", ok: true, lesson: "l02" },
        { s: "Paula ist verheiratet.", ok: false, why: "Ich bin nicht verheiratet.", lesson: "l02" },
        { s: "Paula ist siebenundzwanzig Jahre alt.", ok: true, lesson: "l02" },
        { s: "Paula spricht sehr gut Spanisch.", ok: false, why: "Spanish: only a little.", lesson: "l03" },
        { s: "Deutsch ist Paulas Muttersprache.", ok: true, lesson: "l03" }
      ] }
  ],
  selfCheck: [
    ["Ich kann Leute begrüßen und mich verabschieden.", "I can greet people and say goodbye."],
    ["Ich kann sagen, wie es mir geht.", "I can say how I am."],
    ["Ich kann mich vorstellen: Name, Land, Wohnort, Beruf, Alter.", "I can introduce myself."],
    ["Ich kann meinen Namen buchstabieren.", "I can spell my name."],
    ["Ich kann über meine Familie und meine Sprachen sprechen.", "I can talk about my family and languages."]
  ]
};
