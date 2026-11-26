// Modul 4 · Modultest « Unterwegs und Erlebnisse » (Lektionen 10–12, book pp. 59–74)
// Original test, Goethe A1 style: one point per item, answers explained. Covers l10, l11, l12.
window.TEST = {
  id: "m4-test", rubrique: 4, after: 12,
  title: "Modul 4 test · On the move, and what happened",
  titleFr: "Modultest 4 · Unterwegs und Erlebnisse",
  covers: ["l10", "l11", "l12"],
  pages: "Lektionen 10–12 · book pp. 59–74",
  intro: "Do the whole test without looking anything up, then check each section. Section 5 is a Goethe A1-style listening task (announcements and messages), section 6 a reading task (a postcard). Your results list the Lektionen to revise before Modul 5.",
  sections: [
    { id: "s1", type: "choose", marks: 8, instr: "Was sagen Sie?", instrEn: "What do you say in each situation? Choose the best answer.",
      items: [
        { s: "You ask when the train to Hamburg leaves.", o: ["Wann fährt der Zug nach Hamburg ab?", "Wann abfährt der Zug nach Hamburg?", "Wann fährt ab der Zug aus Hamburg?"], a: 0, lesson: "l10" },
        { s: "You ask a friend to pick you up.", o: ["Holst du mich ab?", "Abholst du mich?", "Holst ab du mich?"], a: 0, lesson: "l10" },
        { s: "You end a friendly phone call.", o: ["Also dann, bis morgen! Mach's gut!", "Sehr geehrte Damen und Herren!", "Guten Appetit!"], a: 0, lesson: "l10" },
        { s: "You ask a colleague about her weekend.", o: ["Was hast du am Wochenende gemacht?", "Was machst du gestern?", "Was bist du am Wochenende gemacht?"], a: 0, lesson: "l11" },
        { s: "You say you worked from 8 to 4.", o: ["Ich habe von acht bis vier gearbeitet.", "Ich habe ab acht bis vier gearbeitet.", "Ich bin von acht bis vier gearbeitet."], a: 0, lesson: "l11" },
        { s: "You walk in and see a big mess.", o: ["Was ist denn hier passiert?", "Was hat hier passiert?", "Wie war das Wochenende?"], a: 0, lesson: "l12" },
        { s: "You say you went to Vienna in summer.", o: ["Im Sommer bin ich nach Wien gefahren.", "Am Sommer habe ich nach Wien gefahren.", "Im Sommer ich bin nach Wien gefahren."], a: 0, lesson: "l12" },
        { s: "It's 31 December. You wish a friend a happy New Year.", o: ["Guten Rutsch!", "Frohe Ostern!", "Gute Besserung!"], a: 0, lesson: "l12" }
      ] },
    { id: "s2", type: "type", marks: 10, instr: "Ergänzen Sie.", instrEn: "Type the missing word.",
      items: [
        { p: "Der Zug kommt um 18 Uhr ___. (ankommen)", a: "an", lesson: "l10" },
        { p: "Wo ___ ich aus? (aussteigen)", a: "steige", lesson: "l10" },
        { p: "___ du den Bus oder die Bahn? (nehmen)", a: "Nimmst", lesson: "l10" },
        { p: "Ich fahre mit ___ Fahrrad.", a: "dem", lesson: "l10" },
        { p: "Wir haben Volleyball ___. (spielen)", a: "gespielt", lesson: "l11" },
        { p: "Hast du schon ___? (einkaufen)", a: "eingekauft", lesson: "l11" },
        { p: "Sie hat eine E-Mail ___. (schreiben)", a: "geschrieben", lesson: "l11" },
        { p: "Ich ___ um sieben aufgestanden.", a: "bin", lesson: "l12" },
        { p: "Wie lange seid ihr ___? (bleiben)", a: "geblieben", lesson: "l12" },
        { p: "Mein Geburtstag ist ___ Juli.", a: "im", lesson: "l12" }
      ] },
    { id: "s3", type: "dialogue", marks: 6, instr: "Ergänzen Sie die Dialoge.", instrEn: "Choose the line that completes each mini-dialogue.",
      items: [
        { lines: [["A", "Muss ich umsteigen?"], ["B", "___"]], o: ["Nein, der Zug fährt direkt.", "Ja, um acht Uhr.", "Auf Gleis drei."], a: 0, lesson: "l10" },
        { lines: [["A", "Wann kommst du an?"], ["B", "___"]], o: ["Um Viertel nach sieben.", "Auf Gleis sieben.", "Mit dem Zug."], a: 0, lesson: "l10" },
        { lines: [["A", "Wie war dein Wochenende?"], ["B", "___"]], o: ["Toll! Ich habe Freunde besucht.", "Ich besuche Freunde.", "Am Wochenende."], a: 0, lesson: "l11" },
        { lines: [["A", "Hast du schon gegessen?"], ["B", "___"]], o: ["Nein, noch nicht.", "Ja, ich esse morgen.", "Nein, ich bin gegessen."], a: 0, lesson: "l11" },
        { lines: [["A", "Warum bist du so spät?"], ["B", "___"]], o: ["Der Bus ist ohne mich abgefahren.", "Ich bin pünktlich.", "Es war wunderschön."], a: 0, lesson: "l12" },
        { lines: [["A", "Frohe Weihnachten!"], ["B", "___"]], o: ["Danke, dir auch!", "Gleichfalls Guten Appetit!", "Gute Reise!"], a: 0, lesson: "l12" }
      ] },
    { id: "s4", type: "match", marks: 6, instr: "Was passt zusammen?", instrEn: "Match each infinitive with its Perfekt.",
      items: [
        { a: "fahren", b: "ist gefahren", lesson: "l12" }, { a: "trinken", b: "hat getrunken", lesson: "l11" }, { a: "aufstehen", b: "ist aufgestanden", lesson: "l12" },
        { a: "anrufen", b: "hat angerufen", lesson: "l11" }, { a: "telefonieren", b: "hat telefoniert", lesson: "l11" }, { a: "bleiben", b: "ist geblieben", lesson: "l12" }
      ] },
    { id: "s5", type: "listen", marks: 6, instr: "Hören Sie und wählen Sie.", instrEn: "Goethe A1 Hören style: listen (twice if you like) and choose the right answer.",
      items: [
        { q: "Von welchem Gleis fährt der Zug ab?", say: "Achtung, Gleiswechsel! Der Intercity nach Köln fährt heute nicht von Gleis vier, sondern von Gleis sieben ab.", o: ["Gleis 7", "Gleis 4", "Gleis 11"], a: 0, lesson: "l10" },
        { q: "Wo soll der Mann aussteigen?", say: "Du nimmst die Straßenbahn Linie drei und steigst am Rathaus aus. Ich warte da auf dich.", o: ["am Rathaus", "am Bahnhof", "am Zoo"], a: 0, lesson: "l10" },
        { q: "Was hat die Frau am Samstag gemacht?", say: "Am Samstag habe ich lange geschlafen und dann mit meiner Schwester eingekauft.", o: ["eingekauft", "Fußball gespielt", "gekocht"], a: 0, lesson: "l11" },
        { q: "Wann arbeitet der Mann?", say: "Diese Woche arbeite ich von Mittwoch bis Sonntag, immer ab vierzehn Uhr.", o: ["Mi–So, ab 14 Uhr", "Mo–Fr, ab 14 Uhr", "Mi–So, bis 14 Uhr"], a: 0, lesson: "l11" },
        { q: "Wohin ist die Frau gefahren?", say: "Im August bin ich mit meinem Mann nach Hamburg gefahren. Wir sind eine Woche geblieben.", o: ["nach Hamburg", "nach Wien", "nach Zürich"], a: 0, lesson: "l12" },
        { q: "Warum ist der Mann zu spät?", say: "Entschuldigung! Ich bin im Bus eingeschlafen und erst an der Endhaltestelle aufgewacht.", o: ["Er ist im Bus eingeschlafen.", "Der Bus ist abgefahren.", "Er hat den Bus genommen."], a: 0, lesson: "l12" }
      ] },
    { id: "s6", type: "tf", marks: 6, instr: "Lesen Sie die Postkarte. Richtig oder falsch?", instrEn: "Read the postcard, then decide: true or false.",
      doc: { type: "postcard", caption: "📮 Read the postcard", place: "Wien", pic: "🏰", stamp: "🇦🇹", to: ["Amaka Okafor", "Lindenstraße 12", "04109 Leipzig", "Deutschland"], lines: [
        ["Liebe Amaka,"], ["viele Grüße aus Wien! Wir sind am Freitag mit dem Nachtzug gekommen."], ["Am Samstag sind wir viel gelaufen und haben das Schloss Schönbrunn besichtigt."], ["Gestern Abend waren wir in der Oper. Wunderschön!"], ["Heute regnet es, wir bleiben im Kaffeehaus. 😉 Am Dienstag fahren wir zurück."], ["Bis bald! Lisa"]
      ] },
      items: [
        { s: "Lisa ist mit dem Flugzeug nach Wien gekommen.", ok: false, why: "Sie ist mit dem Nachtzug gekommen.", lesson: "l12" },
        { s: "Lisa hat das Schloss Schönbrunn besichtigt.", ok: true, lesson: "l12" },
        { s: "Lisa war in der Oper.", ok: true, lesson: "l12" },
        { s: "Heute macht Lisa einen Spaziergang im Park.", ok: false, why: "Es regnet, sie bleiben im Kaffeehaus.", lesson: "l11" },
        { s: "Lisa fährt am Dienstag nach Hause.", ok: true, lesson: "l10" },
        { s: "Lisa ist am Samstag zu Hause geblieben.", ok: false, why: "Am Samstag sind sie viel gelaufen.", lesson: "l12" }
      ] }
  ],
  selfCheck: [
    ["Ich kann am Bahnhof nach Zügen, Zeiten und Gleisen fragen.", "I can ask about trains, times and platforms at the station."],
    ["Ich kann einfache Durchsagen verstehen.", "I can understand simple announcements."],
    ["Ich kann trennbare Verben richtig im Satz benutzen.", "I can use separable verbs correctly in a sentence."],
    ["Ich kann über meinen Tag und mein Wochenende im Perfekt sprechen.", "I can talk about my day and weekend in the Perfekt."],
    ["Ich weiß, wann ich haben oder sein benutze.", "I know when to use haben or sein."],
    ["Ich kann die Monate und Jahreszeiten nennen.", "I can name the months and seasons."]
  ]
};
