// Modul 5 · Modultest « Stadt und Wohnen » (Lektionen 13–15, book pp. 75–90)
// Original test, Goethe A1 style: one point per item, answers explained. Covers l13, l14, l15.
window.TEST = {
  id: "m5-test", rubrique: 5, after: 15,
  title: "Modul 5 test · Town and home",
  titleFr: "Modultest 5 · Stadt und Wohnen",
  covers: ["l13", "l14", "l15"],
  pages: "Lektionen 13–15 · book pp. 75–90",
  intro: "Do the whole test without looking anything up, then check each section. Section 5 is a Goethe A1-style listening task (directions and announcements), section 6 a reading task (a flat advert and an e-mail). Your results list the Lektionen to revise before Modul 6.",
  sections: [
    { id: "s1", type: "choose", marks: 8, instr: "Was sagen Sie?", instrEn: "What do you say in each situation? Choose the best answer.",
      items: [
        { s: "You ask a stranger the way to the station.", o: ["Entschuldigung, wie komme ich zum Bahnhof?", "Entschuldigung, wo komme ich zu Bahnhof?", "Wie gehe ich der Bahnhof?"], a: 0, lesson: "l13" },
        { s: "You tell a tourist to take the second street on the right.", o: ["Nehmen Sie die zweite Straße rechts.", "Nehmen Sie die Straße zwei rechts.", "Sie nehmen zwei Straße rechts."], a: 0, lesson: "l13" },
        { s: "Someone asks you the way but you don't know the town.", o: ["Tut mir leid, ich bin nicht von hier.", "Gern geschehen!", "Gehen Sie geradeaus."], a: 0, lesson: "l13" },
        { s: "At a flat viewing you ask about the rent.", o: ["Wie hoch ist die Miete?", "Wie viel ist die Miete hoch?", "Was kostet die Wohnung groß?"], a: 0, lesson: "l14" },
        { s: "A friend asks what you think of her kitchen. You like it.", o: ["Ich finde sie sehr schön!", "Ich finde ihn sehr schön!", "Sie gefällt dich."], a: 0, lesson: "l14" },
        { s: "You ask a new neighbour (formal) how she likes the area.", o: ["Wie gefällt Ihnen das Viertel?", "Wie gefallen Sie das Viertel?", "Wie gefällt Sie das Viertel?"], a: 0, lesson: "l15" },
        { s: "You need a friend's help.", o: ["Kannst du mir helfen?", "Kannst du mich helfen?", "Hilfst du mich?"], a: 0, lesson: "l15" },
        { s: "You ask if there's a library nearby.", o: ["Gibt es hier in der Nähe eine Bibliothek?", "Gibt es hier in der Nähe ein Bibliothek?", "Ist hier eine Bibliothek gibt?"], a: 0, lesson: "l15" }
      ] },
    { id: "s2", type: "type", marks: 10, instr: "Ergänzen Sie.", instrEn: "Type the missing word.",
      items: [
        { p: "Wie komme ich ___ Post? (zu + die)", a: "zur", lesson: "l13" },
        { p: "Das Café ist neben ___ Bank. (die)", a: "der", lesson: "l13" },
        { p: "Der Bus hält vor ___ Kino. (das)", a: "dem", lesson: "l13" },
        { p: "Wir treffen uns ___ Park. (in + dem)", a: "im", lesson: "l13" },
        { p: "Lisa hat eine Wohnung. ___ Wohnung ist hell.", a: "Ihre", lesson: "l14" },
        { p: "Jonas hat einen Balkon. ___ Balkon ist klein.", a: "Sein", lesson: "l14" },
        { p: "das Haus von Otto = ___ Haus", a: "Ottos", lesson: "l14" },
        { p: "Die Cafés ___ mir sehr. (gefallen)", a: "gefallen", lesson: "l15" },
        { p: "Der Ball gehört ___. (er)", a: "ihm", lesson: "l15" },
        { p: "Ich danke ___! (Sie, formal)", a: "Ihnen", lesson: "l15" }
      ] },
    { id: "s3", type: "dialogue", marks: 6, instr: "Ergänzen Sie die Dialoge.", instrEn: "Choose the line that completes each mini-dialogue.",
      items: [
        { lines: [["A", "Ist das weit?"], ["B", "___"]], o: ["Nein, nur fünf Minuten zu Fuß.", "Ja, auf der linken Seite.", "Gehen Sie geradeaus."], a: 0, lesson: "l13" },
        { lines: [["A", "Vielen Dank!"], ["B", "___"]], o: ["Gern geschehen!", "Gleichfalls!", "Gute Besserung!"], a: 0, lesson: "l13" },
        { lines: [["A", "Wie groß ist die Wohnung?"], ["B", "___"]], o: ["Siebzig Quadratmeter.", "Siebenhundert Euro.", "Im dritten Stock."], a: 0, lesson: "l14" },
        { lines: [["A", "Die Küche ist leider klein."], ["B", "___"]], o: ["Das macht nichts.", "Gern geschehen.", "Sie gehört mir."], a: 0, lesson: "l14" },
        { lines: [["A", "Wie gefällt dir das Dorf?"], ["B", "___"]], o: ["Die Natur gefällt mir, aber hier ist nichts los.", "Ich gefalle das Dorf.", "Das Dorf gehört mir."], a: 0, lesson: "l15" },
        { lines: [["A", "Passt dir Freitag?"], ["B", "___"]], o: ["Ja, Freitag passt mir gut.", "Ja, ich passe Freitag.", "Ja, Freitag gefällt mich."], a: 0, lesson: "l15" }
      ] },
    { id: "s4", type: "match", marks: 6, instr: "Was passt zusammen?", instrEn: "Match each place with what you do there.",
      items: [
        { a: "die Apotheke", b: "Medikamente kaufen", lesson: "l13" }, { a: "die Bibliothek", b: "Bücher ausleihen", lesson: "l15" }, { a: "das Schwimmbad", b: "schwimmen", lesson: "l15" },
        { a: "die Bäckerei", b: "Brötchen kaufen", lesson: "l13" }, { a: "das Schlafzimmer", b: "schlafen", lesson: "l14" }, { a: "die Küche", b: "kochen", lesson: "l14" }
      ] },
    { id: "s5", type: "listen", marks: 6, instr: "Hören Sie und wählen Sie.", instrEn: "Goethe A1 Hören style: listen (twice if you like) and choose the right answer.",
      items: [
        { q: "Wo ist das Museum?", say: "Das Museum? Gehen Sie hier geradeaus bis zur Ampel. Es ist dann rechts, neben der Kirche.", o: ["neben der Kirche", "gegenüber von der Kirche", "hinter der Ampel"], a: 0, lesson: "l13" },
        { q: "Welche Straße muss die Frau nehmen?", say: "Nehmen Sie die dritte Straße links, dann sehen Sie das Hotel schon.", o: ["die dritte links", "die dritte rechts", "die zweite links"], a: 0, lesson: "l13" },
        { q: "Wie viele Zimmer hat die Wohnung?", say: "Die Wohnung hat vier Zimmer, eine große Küche und zwei Bäder.", o: ["vier", "zwei", "drei"], a: 0, lesson: "l14" },
        { q: "Was gefällt dem Mann an seiner Wohnung nicht?", say: "Meine Wohnung ist schön hell, aber leider sehr laut. Sie liegt direkt an der Hauptstraße.", o: ["Sie ist laut.", "Sie ist dunkel.", "Sie ist teuer."], a: 0, lesson: "l14" },
        { q: "Wann ist der Markt?", say: "Bei uns im Viertel ist jeden Mittwoch und jeden Samstag Markt, von acht bis eins.", o: ["Mittwoch und Samstag", "nur Samstag", "Montag und Mittwoch"], a: 0, lesson: "l15" },
        { q: "Was möchte die Frau?", say: "Entschuldigung, können Sie mir helfen? Ich suche die Stadtbibliothek.", o: ["Sie sucht die Bibliothek.", "Sie sucht ein Schwimmbad.", "Sie möchte ein Buch kaufen."], a: 0, lesson: "l15" }
      ] },
    { id: "s6", type: "tf", marks: 6, instr: "Lesen Sie die E-Mail. Richtig oder falsch?", instrEn: "Read the e-mail, then decide: true or false.",
      doc: { type: "sms", title: "✉️ Read Yuki's e-mail", with: "E-Mail an Mio", msgs: [
        { t: "Liebe Mio, wir haben eine neue Wohnung! Amaka und ich wohnen jetzt in Leipzig-Süd." },
        { t: "Die Wohnung hat drei Zimmer, eine Küche, ein Bad und einen Balkon. Sie ist im zweiten Stock, und es gibt einen Aufzug." },
        { t: "Mein Zimmer ist klein, aber hell. Amakas Zimmer ist größer, sie hat ja auch mehr Bücher. 😉" },
        { t: "Das Viertel gefällt mir sehr: Es gibt einen Park, viele Cafés und einen Markt. Nur das Schwimmbad ist weit weg." },
        { t: "Komm uns bald besuchen! Liebe Grüße, Yuki" }
      ] },
      items: [
        { s: "Yuki und Amaka wohnen zusammen.", ok: true, lesson: "l14" },
        { s: "Die Wohnung hat keinen Balkon.", ok: false, why: "Sie hat einen Balkon.", lesson: "l14" },
        { s: "Die Wohnung ist im Erdgeschoss.", ok: false, why: "im zweiten Stock", lesson: "l13" },
        { s: "Amakas Zimmer ist größer als Yukis Zimmer.", ok: true, lesson: "l14" },
        { s: "Yuki gefällt das Viertel.", ok: true, lesson: "l15" },
        { s: "Das Schwimmbad ist in der Nähe.", ok: false, why: "Das Schwimmbad ist weit weg.", lesson: "l15" }
      ] }
  ],
  selfCheck: [
    ["Ich kann nach dem Weg fragen und den Weg beschreiben.", "I can ask for and give directions."],
    ["Ich kann mit Präpositionen + Dativ sagen, wo etwas ist.", "I can say where something is with prepositions + Dativ."],
    ["Ich kann eine Wohnung beschreiben und bewerten.", "I can describe and rate a flat."],
    ["Ich kann Wohnungsanzeigen verstehen.", "I can understand flat adverts."],
    ["Ich kann sagen, was mir in meinem Viertel gefällt.", "I can say what I like about my neighbourhood."],
    ["Ich kann Verben mit Dativ benutzen: helfen, gehören, gefallen …", "I can use verbs with the Dativ."]
  ]
};
