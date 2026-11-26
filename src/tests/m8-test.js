// Modul 8 · Modultest « Kleidung, Wetter, Feste » (Lektionen 22–24, book pp. 123–138)
// Original test, Goethe A1 style: one point per item, answers explained. Covers l22, l23, l24.
window.TEST = {
  id: "m8-test", rubrique: 8, after: 24,
  title: "Modul 8 test · Clothes, weather, celebrations",
  titleFr: "Modultest 8 · Kleidung, Wetter, Feste",
  covers: ["l22", "l23", "l24"],
  pages: "Lektionen 22–24 · book pp. 123–138",
  intro: "Do the whole test without looking anything up, then check each section. Section 5 is a Goethe A1-style listening task (weather and invitations), section 6 a reading task (an invitation). After this test, try the Goethe-Zertifikat A1 mock exam!",
  sections: [
    { id: "s1", type: "choose", marks: 8, instr: "Was sagen Sie?", instrEn: "What do you say in each situation? Choose the best answer.",
      items: [
        { s: "In a shop, you want to try on a jacket.", o: ["Kann ich die Jacke anprobieren?", "Kann ich die Jacke probieren an?", "Ich ziehe die Jacke aus."], a: 0, lesson: "l22" },
        { s: "Your friend's new dress looks great.", o: ["Das Kleid steht dir total gut!", "Das Kleid steht dich gut!", "Das Kleid passt dich."], a: 0, lesson: "l22" },
        { s: "You compare two coats: the grey one is warmer.", o: ["Der graue Mantel ist wärmer als der blaue.", "Der graue Mantel ist mehr warm wie der blaue.", "Der graue Mantel ist am wärmer."], a: 0, lesson: "l22" },
        { s: "You say it's raining and cold.", o: ["Es regnet und es ist kalt.", "Es ist Regen und kalt.", "Der Regen ist kalt."], a: 0, lesson: "l23" },
        { s: "You explain why you're staying home.", o: ["Ich bleibe zu Hause, denn es regnet.", "Ich bleibe zu Hause, denn es regnet ist.", "Denn es regnet, ich bleibe zu Hause."], a: 0, lesson: "l23" },
        { s: "It's your friend's birthday today.", o: ["Herzlichen Glückwunsch zum Geburtstag!", "Herzlichen Glückwunsch für Geburtstag!", "Gute Besserung zum Geburtstag!"], a: 0, lesson: "l24" },
        { s: "You'd love to go to a party but can't.", o: ["Ich würde so gern kommen, aber leider kann ich nicht.", "Ich wurde gern kommen, aber nicht.", "Ich komme gern, aber leider."], a: 0, lesson: "l24" },
        { s: "You tell someone your birthday is on 3rd June.", o: ["Mein Geburtstag ist am dritten Juni.", "Mein Geburtstag ist am drei Juni.", "Mein Geburtstag ist im dritte Juni."], a: 0, lesson: "l24" }
      ] },
    { id: "s2", type: "type", marks: 10, instr: "Ergänzen Sie.", instrEn: "Type the missing word.",
      items: [
        { p: "Die Jacke ist ___ als der Pullover. (teuer)", a: "teurer", lesson: "l22" },
        { p: "Welche Hose findest du ___? (gut)", a: "besser", lesson: "l22" },
        { p: "Am ___ trage ich Jeans. (gern)", a: "liebsten", lesson: "l22" },
        { p: "Lisa ist so groß ___ Jonas.", a: "wie", lesson: "l22" },
        { p: "Heute ___ die Sonne. (scheinen)", a: "scheint", lesson: "l23" },
        { p: "Hamburg liegt ___ Norden.", a: "im", lesson: "l23" },
        { p: "Der Eintritt kostet nichts. Er ist kosten___.", a: "los", lesson: "l23" },
        { p: "Ich ___ gern nach Australien fliegen. (Konjunktiv II)", a: "würde", lesson: "l24" },
        { p: "Ein Haus am Meer? Das ___ toll! (sein, Konjunktiv II)", a: "wäre", lesson: "l24" },
        { p: "Heute ist der ___ Mai. (1.)", a: "erste", lesson: "l24" }
      ] },
    { id: "s3", type: "dialogue", marks: 6, instr: "Ergänzen Sie die Dialoge.", instrEn: "Choose the line that completes each mini-dialogue.",
      items: [
        { lines: [["A", "Passt die Hose?"], ["B", "___"]], o: ["Nein, sie ist zu eng. Haben Sie sie eine Nummer größer?", "Ja, ich passe.", "Nein, ich ziehe sie an."], a: 0, lesson: "l22" },
        { lines: [["A", "Was trägst du lieber, Röcke oder Hosen?"], ["B", "___"]], o: ["Lieber Hosen. Sie sind bequemer.", "Hosen sind gerner.", "Am liebsten Röcke als Hosen."], a: 0, lesson: "l22" },
        { lines: [["A", "Wie ist das Wetter bei euch?"], ["B", "___"]], o: ["Super! Es ist sonnig und es sind 25 Grad.", "Das Wetter ist Grad.", "Es ist Sonne 25."], a: 0, lesson: "l23" },
        { lines: [["A", "Warum fahrt ihr nicht an den See?"], ["B", "___"]], o: ["Wir fahren nicht, denn es gibt ein Gewitter.", "Denn Gewitter.", "Wir fahren nicht, denn es ein Gewitter gibt."], a: 0, lesson: "l23" },
        { lines: [["A", "Kommst du zu meiner Party?"], ["B", "___"]], o: ["Danke für die Einladung! Ich komme gern.", "Herzlichen Glückwunsch!", "Ich lade dich ein."], a: 0, lesson: "l24" },
        { lines: [["A", "Was würdest du mit einer Million Euro machen?"], ["B", "___"]], o: ["Ich würde eine Weltreise machen.", "Ich habe eine Weltreise gemacht.", "Ich wurde eine Weltreise."], a: 0, lesson: "l24" }
      ] },
    { id: "s4", type: "match", marks: 6, instr: "Was passt zusammen?", instrEn: "Match each situation with the right wish or greeting.",
      items: [
        { a: "Geburtstag", b: "Alles Gute!", lesson: "l24" }, { a: "Hochzeit", b: "Herzlichen Glückwunsch zur Hochzeit!", lesson: "l24" }, { a: "31. Dezember", b: "Guten Rutsch!", lesson: "l24" },
        { a: "Prüfung morgen", b: "Viel Glück!", lesson: "l24" }, { a: "Regen", b: "Nimm einen Regenschirm mit!", lesson: "l23" }, { a: "neue Jacke", b: "Die steht dir super!", lesson: "l22" }
      ] },
    { id: "s5", type: "listen", marks: 6, instr: "Hören Sie und wählen Sie.", instrEn: "Goethe A1 Hören style: listen (twice if you like) and choose the right answer.",
      items: [
        { q: "Welche Jacke kauft die Frau?", say: "Die rote Jacke ist schön, aber die grüne ist billiger und wärmer. Ich nehme die grüne.", o: ["die grüne", "die rote", "keine"], a: 0, lesson: "l22" },
        { q: "Welche Größe braucht der Mann?", say: "Größe fünfzig ist zu eng. Haben Sie das Hemd auch in zweiundfünfzig?", o: ["52", "50", "48"], a: 0, lesson: "l22" },
        { q: "Wie ist das Wetter morgen im Süden?", say: "Morgen ist es im Norden bewölkt, aber im Süden scheint die Sonne bei sechsundzwanzig Grad.", o: ["sonnig, 26 Grad", "bewölkt", "Regen"], a: 0, lesson: "l23" },
        { q: "Warum kommt die Frau nicht mit?", say: "Ich komme heute nicht mit ins Schwimmbad, denn ich habe eine Erkältung.", o: ["Sie ist erkältet.", "Es regnet.", "Sie muss arbeiten."], a: 0, lesson: "l23" },
        { q: "Wann ist die Party?", say: "Meine Party ist am Samstag, dem siebzehnten Juni, ab acht Uhr abends.", o: ["Samstag, 17. Juni", "Samstag, 7. Juni", "Sonntag, 17. Juni"], a: 0, lesson: "l24" },
        { q: "Was soll der Mann mitbringen?", say: "Hallo Tomás, du kommst doch zu meinem Geburtstag? Kannst du bitte Getränke mitbringen? Essen habe ich genug.", o: ["Getränke", "Essen", "einen Kuchen"], a: 0, lesson: "l24" }
      ] },
    { id: "s6", type: "tf", marks: 6, instr: "Lesen Sie die Einladung. Richtig oder falsch?", instrEn: "Read the invitation, then decide: true or false.",
      doc: { type: "card", style: "label", caption: "💌 Read the invitation", title: "EINLADUNG ZUR SOMMERPARTY", sub: "Kurs A1 · Sprachschule Leipzig", rows: [
        ["📅", "Freitag, 30. Juni, ab 18 Uhr"], ["📍", "im Garten der Sprachschule · bei Regen im Raum 12"],
        ["🍽️", "Bitte bringt etwas zu essen aus eurem Land mit!"], ["🎵", "Malte und seine Band spielen ab 20 Uhr."],
        ["👗", "Motto: Sommer! Tragt etwas Buntes!"], ["✉️", "Bitte sagt bis zum 25. Juni Bescheid. Frau Lorenz"]
      ] },
      items: [
        { s: "Die Party ist am dreißigsten Juni.", ok: true, lesson: "l24" },
        { s: "Wenn es regnet, ist die Party im Raum 12.", ok: true, lesson: "l23" },
        { s: "Die Schule bezahlt das ganze Essen.", ok: false, why: "Jeder bringt etwas zu essen mit.", lesson: "l24" },
        { s: "Die Band spielt ab 18 Uhr.", ok: false, why: "ab 20 Uhr", lesson: "l24" },
        { s: "Man soll bunte Kleidung tragen.", ok: true, lesson: "l22" },
        { s: "Man muss bis zum 30. Juni Bescheid sagen.", ok: false, why: "bis zum 25. Juni", lesson: "l24" }
      ] }
  ],
  selfCheck: [
    ["Ich kann im Geschäft Kleidung kaufen und anprobieren.", "I can buy and try on clothes in a shop."],
    ["Ich kann Dinge vergleichen: -er als, so … wie, am …sten.", "I can compare things."],
    ["Ich kann über das Wetter sprechen und Gründe mit denn angeben.", "I can talk about the weather and give reasons with denn."],
    ["Ich kann eine Postkarte schreiben.", "I can write a postcard."],
    ["Ich kann einladen, zusagen, absagen und gratulieren.", "I can invite, accept, decline and congratulate."],
    ["Ich kann Wünsche mit würde, hätte, wäre äußern und Daten sagen.", "I can express wishes and say dates."]
  ]
};
