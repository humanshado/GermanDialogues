// Goethe-Zertifikat A1 · Modellprüfung (mock exam). An ORIGINAL mock exam in the format of the
// Goethe-Zertifikat A1: Start Deutsch 1 (Hören, Lesen, Schreiben, Sprechen). No item, recording or document
// from the book or from official Goethe-Institut practice papers is reproduced.
// Points are scaled to 4 papers × 25 = 100; Schreiben and Sprechen are self-assessed with a rubric and a model answer.
window.TEST = {
  id: "goethe-a1-modell",
  rubrique: 8,
  after: 24,
  label: "Goethe A1",
  title: "Goethe-Zertifikat A1 mock exam · all four papers",
  titleFr: "Goethe-Zertifikat A1 · Modellprüfung",
  covers: ["l01", "l02", "l03", "l04", "l05", "l06", "l07", "l08", "l09", "l10", "l11", "l12", "l13", "l14", "l15", "l16", "l17", "l18", "l19", "l20", "l21", "l22", "l23", "l24"],
  pages: "Lektionen 1–24 · Goethe-Zertifikat A1: Start Deutsch 1 format",
  intro: "A complete, original mock exam in the Goethe-Zertifikat A1 format: four papers, each scaled to 25 points. Use the timers to work in real conditions (Hören about 20 min, Lesen 25 min, Schreiben 20 min, Sprechen about 15 min in a group). In the real exam you hear the Hören texts once or twice (Teil 1 and 3 twice, Teil 2 once). Schreiben and Sprechen are self-assessed: compare with the model answers and be honest! You pass with 60 / 100.",
  papers: { pass: 60, minEach: 0 },
  sections: [
    /* ===================== 1. HÖREN (25) ===================== */
    {
      id: "h1", type: "listen", marks: 9, paper: "1. Hören", time: 20,
      instr: "Teil 1 · Sie hören sechs kurze Gespräche. Sie hören jeden Text zweimal.",
      instrEn: "Six short everyday conversations. Listen twice, then choose a, b or c. (The timer covers the whole listening paper.)",
      items: [
        { say: "— Entschuldigung, wann fährt der nächste Bus zum Bahnhof? — Um zehn nach drei. Aber heute hat er vielleicht ein paar Minuten Verspätung.", q: "Wann fährt der Bus?", o: ["um 15:10 Uhr", "um 15:30 Uhr", "um 13:10 Uhr"], a: 0, lesson: "l10" },
        { say: "— Was möchtest du trinken? Kaffee? — Nein danke, keinen Kaffee. Ich nehme einen Tee mit Zitrone.", q: "Was trinkt die Frau?", o: ["Tee mit Zitrone", "Kaffee", "Wasser"], a: 0, lesson: "l09" },
        { say: "— Wie viel kostet der Stuhl? — Normal neunundvierzig Euro, aber diese Woche nur neununddreißig.", q: "Wie viel kostet der Stuhl diese Woche?", o: ["39 €", "49 €", "29 €"], a: 0, lesson: "l04" },
        { say: "— Wo ist die Toilette, bitte? — Im ersten Stock, gleich links neben dem Aufzug.", q: "Wo ist die Toilette?", o: ["im 1. Stock, links", "im Erdgeschoss, rechts", "im 2. Stock"], a: 0, lesson: "l13" },
        { say: "— Treffen wir uns am Freitag? — Freitag geht leider nicht, da habe ich einen Arzttermin. Aber Samstag passt.", q: "Wann treffen sie sich?", o: ["am Samstag", "am Freitag", "am Sonntag"], a: 0, lesson: "l08" },
        { say: "— Was hast du am Wochenende gemacht? — Ich war mit meinem Bruder im Kino, und am Sonntag habe ich lange geschlafen.", q: "Was hat der Mann am Wochenende gemacht?", o: ["Er war im Kino.", "Er war im Schwimmbad.", "Er hat gearbeitet."], a: 0, lesson: "l11" }
      ]
    },
    {
      id: "h2", type: "listen", marks: 8, paper: "1. Hören",
      instr: "Teil 2 · Sie hören Ansagen. Richtig oder falsch? Sie hören jeden Text einmal.",
      instrEn: "Announcements: decide if the statement is true. Listen only once!",
      items: [
        { say: "Liebe Kundinnen und Kunden, heute bekommen Sie alle Schuhe im zweiten Stock zwanzig Prozent billiger.", q: "Die Schuhe sind heute billiger.", o: ["richtig", "falsch"], a: 0, keepOrder: true, lesson: "l22" },
        { say: "Achtung, eine Durchsage: Der Regionalexpress nach Halle fährt heute nicht von Gleis vier, sondern von Gleis sechs.", q: "Der Zug fährt von Gleis 4.", o: ["richtig", "falsch"], a: 1, keepOrder: true, lesson: "l10" },
        { say: "Liebe Besucher, das Museum schließt heute schon um sechzehn Uhr. Morgen sind wir wieder ab zehn Uhr für Sie da.", q: "Das Museum ist heute bis 18 Uhr geöffnet.", o: ["richtig", "falsch"], a: 1, keepOrder: true, lesson: "l13" },
        { say: "Willkommen an Bord! Unser Flug nach Wien dauert heute etwa eine Stunde. Im Moment ist das Wetter in Wien sonnig, bei zweiundzwanzig Grad.", q: "In Wien scheint die Sonne.", o: ["richtig", "falsch"], a: 0, keepOrder: true, lesson: "l23" }
      ]
    },
    {
      id: "h3", type: "listen", marks: 8, paper: "1. Hören",
      instr: "Teil 3 · Sie hören fünf Nachrichten auf dem Anrufbeantworter. Sie hören jeden Text zweimal.",
      instrEn: "Phone messages. Listen twice, then choose a, b or c.",
      items: [
        { say: "Hallo Amaka, hier ist Malte. Ich kann dich heute leider nicht vom Bahnhof abholen. Nimm doch bitte ein Taxi, ich bezahle es! Bis später.", q: "Wie soll Amaka nach Hause kommen?", o: ["mit dem Taxi", "mit dem Bus", "mit Malte"], a: 0, lesson: "l10" },
        { say: "Guten Tag, Praxis Dr. Klein. Ihr Termin am Dienstag geht leider nicht. Können Sie am Mittwoch um halb zehn kommen? Bitte rufen Sie zurück.", q: "Wann ist der neue Termin?", o: ["Mittwoch, 9:30 Uhr", "Dienstag, 9:30 Uhr", "Mittwoch, 10:30 Uhr"], a: 0, lesson: "l16" },
        { say: "Hi, hier ist Lisa. Die Party bei Jonas beginnt nicht um sieben, sondern erst um acht. Und bring bitte einen Salat mit!", q: "Was soll man mitbringen?", o: ["einen Salat", "Getränke", "einen Kuchen"], a: 0, lesson: "l24" },
        { say: "Hallo, hier ist Herr Krüger, Ihr Vermieter. Am Freitag kommt der Techniker wegen der Heizung, zwischen acht und zwölf Uhr. Bitte sind Sie zu Hause.", q: "Warum kommt ein Techniker?", o: ["wegen der Heizung", "wegen der Dusche", "wegen des Internets"], a: 0, lesson: "l16" },
        { say: "Hallo Tomás, hier ist Yuki. Ich bin krank und kann morgen nicht zum Kurs kommen. Kannst du mir bitte die Hausaufgaben schicken? Danke!", q: "Was möchte Yuki?", o: ["die Hausaufgaben", "einen Arzttermin", "Medikamente"], a: 0, lesson: "l18" }
      ]
    },

    /* ===================== 2. LESEN (25) ===================== */
    {
      id: "l1", type: "tf", marks: 8, paper: "2. Lesen", time: 25,
      instr: "Teil 1 · Lesen Sie die E-Mail. Richtig oder falsch?",
      instrEn: "Read the e-mail and decide if the statements are true or false. (The timer covers the whole reading paper.)",
      doc: { type: "sms", title: "✉️ E-Mail von Emre", with: "E-Mail an Tomás", msgs: [
        { t: "Lieber Tomás, wie geht es dir? Ich habe tolle Neuigkeiten: Ich habe eine neue Arbeit! Ab dem 1. September arbeite ich in einem Hotel in Dresden, an der Rezeption." },
        { t: "Darum ziehe ich Ende August nach Dresden. Meine Wohnung dort ist klein, aber sie hat einen Balkon und liegt sehr zentral." },
        { t: "Kannst du mir am Samstag, dem 30. August, beim Umzug helfen? Mein Bruder kommt auch, er hat ein großes Auto." },
        { t: "Danach lade ich euch zum Essen ein! Viele Grüße, Emre" }
      ] },
      items: [
        { s: "Emre arbeitet bald in einem Hotel.", ok: true, lesson: "l16" },
        { s: "Emre wohnt schon in Dresden.", ok: false, why: "Er zieht Ende August nach Dresden.", lesson: "l14" },
        { s: "Die neue Wohnung hat einen Balkon.", ok: true, lesson: "l14" },
        { s: "Emres Bruder hilft auch beim Umzug.", ok: true, lesson: "l15" },
        { s: "Nach dem Umzug kochen Tomás und Emre zusammen.", ok: false, why: "Emre lädt sie zum Essen ein.", lesson: "l24" }
      ]
    },
    {
      id: "l2", type: "choose", marks: 8, paper: "2. Lesen",
      instr: "Teil 2 · Lesen Sie die Aufgabe und die zwei Anzeigen. Welche passt: a oder b?",
      instrEn: "Choose the advert or web page (a or b) that fits each person.",
      doc: { type: "card", style: "label", caption: "📰 Anzeigen und Internetseiten", title: "ANZEIGEN", sub: "jeweils a) oder b)", rows: [
        ["1 a)", "Deutschkurs A2, abends 18–20 Uhr, Mo + Mi, 12 Wochen"], ["1 b)", "Deutschkurs A2, vormittags 9–12 Uhr, Mo–Fr, 6 Wochen"],
        ["2 a)", "Fahrrad zu verkaufen, 80 €, nur Abholung in Leipzig"], ["2 b)", "Fahrrad zu verkaufen, 120 €, Versand möglich"],
        ["3 a)", "Café Sonne: Frühstück bis 11 Uhr, Mo geschlossen"], ["3 b)", "Bäckerei Krume: Frühstück den ganzen Tag, täglich geöffnet"],
        ["4 a)", "Zimmer in WG, 380 € warm, ab sofort, keine Haustiere"], ["4 b)", "Zimmer in WG, 420 € warm, ab 1. Mai, Katze willkommen"]
      ] },
      items: [
        { s: "1 · Lisa arbeitet tagsüber und möchte nach der Arbeit Deutsch lernen.", o: ["a", "b"], a: 0, keepOrder: true, lesson: "l11" },
        { s: "2 · Tomás wohnt in Hamburg und sucht ein Fahrrad.", o: ["a", "b"], a: 1, keepOrder: true, lesson: "l10" },
        { s: "3 · Yuki möchte am Montag um 14 Uhr frühstücken.", o: ["a", "b"], a: 1, keepOrder: true, lesson: "l09" },
        { s: "4 · Selin hat eine Katze und braucht im Mai ein Zimmer.", o: ["a", "b"], a: 1, keepOrder: true, lesson: "l14" }
      ]
    },
    {
      id: "l3", type: "tf", marks: 9, paper: "2. Lesen",
      instr: "Teil 3 · Lesen Sie die Schilder. Richtig oder falsch?",
      instrEn: "Read the signs and notices, then decide: true or false.",
      doc: { type: "card", style: "board", caption: "🪧 Schilder und Aushänge", title: "SCHILDER", sub: "in der Stadt", rows: [
        ["A · Apotheke", "Mo–Fr 8–19 Uhr, Sa 8–13 Uhr · Notdienst: siehe Aushang"],
        ["B · Schwimmbad", "Heute wegen Reparatur geschlossen. Ab morgen wieder normal geöffnet."],
        ["C · Bibliothek", "Bitte nicht essen und trinken! Handys bitte leise stellen."],
        ["D · Parkplatz", "Nur für Kunden · max. 2 Stunden · Sonntag frei"],
        ["E · Sprachschule", "Neue Kurse ab 3. März · Anmeldung im Büro, 1. Stock"]
      ] },
      items: [
        { s: "A · Die Apotheke ist am Samstagnachmittag geöffnet.", ok: false, why: "Sa nur 8–13 Uhr", lesson: "l18" },
        { s: "B · Heute kann man nicht schwimmen.", ok: true, lesson: "l15" },
        { s: "C · In der Bibliothek darf man Kaffee trinken.", ok: false, why: "Bitte nicht essen und trinken!", lesson: "l21" },
        { s: "D · Kunden dürfen drei Stunden parken.", ok: false, why: "max. 2 Stunden", lesson: "l21" },
        { s: "E · Für die neuen Kurse muss man in den ersten Stock gehen.", ok: true, lesson: "l13" }
      ]
    },

    /* ===================== 3. SCHREIBEN (25) ===================== */
    {
      id: "s1", type: "type", marks: 10, paper: "3. Schreiben", time: 20,
      instr: "Teil 1 · Ihre Freundin Mio möchte einen Deutschkurs machen. Sie hilft ihr beim Formular. Ergänzen Sie die fünf Informationen.",
      instrEn: "Fill in the five missing pieces of information in the registration form, using the text. (The timer covers both writing tasks.)",
      doc: { type: "sms", title: "📄 Information about Mio", with: "Notiz", msgs: [
        { t: "Mio Tanaka kommt aus Osaka (Japan). Sie ist 24 und wohnt seit Januar in der Goethestraße 8 in 04109 Leipzig." },
        { t: "Sie studiert Musik. Sie möchte einen Abendkurs machen, denn tagsüber hat sie Vorlesungen." },
        { t: "Sie bezahlt mit Überweisung, denn sie hat keine Kreditkarte." }
      ] },
      items: [
        { p: "Land: ___", a: "Japan", lesson: "l01" },
        { p: "Alter: ___ Jahre", a: "24", lesson: "l02" },
        { p: "Beruf / Tätigkeit: ___", a: "Studentin", lesson: "l02" },
        { p: "Kurszeit (vormittags / abends): ___", a: "abends", lesson: "l11" },
        { p: "Zahlung (Kreditkarte / Überweisung): ___", a: "Überweisung", lesson: "l05" }
      ]
    },
    {
      id: "s2", type: "write", marks: 15, paper: "3. Schreiben",
      instr: "Teil 2 · Schreiben Sie eine Nachricht (ca. 30 Wörter).",
      instrEn: "Write a short message of about 30 words. Write something about all three points.",
      items: [{
        task: "Ihr Freund Ben hat am Samstag Geburtstag und lädt Sie zur Party ein. Sie können nicht kommen. Schreiben Sie Ben: Gratulieren Sie. Warum können Sie nicht kommen? Machen Sie einen Vorschlag für ein Treffen. (ca. 30 Wörter)",
        en: "Your friend Ben invites you to his birthday party but you can't come. Congratulate him, say why you can't come, suggest another meeting.",
        min: 25, lesson: "l24",
        model: ["Lieber Ben,", "herzlichen Glückwunsch zum Geburtstag! Danke für die Einladung. Leider kann ich am Samstag nicht kommen, denn meine Eltern besuchen mich.", "Hast du am Sonntag Zeit? Ich lade dich zum Kaffee ein!", "Viele Grüße, Amaka"],
        note: "All three points (congratulate → reason with denn → suggestion), informal opening and closing, verb in position 2. About 30 words is enough!"
      }],
      rubric: [["Alle drei Punkte bearbeitet", 6], ["Anrede und Gruß passend (Lieber …, Viele Grüße)", 3], ["Wortschatz und Grammatik verständlich", 6]]
    },

    /* ===================== 4. SPRECHEN (25) ===================== */
    {
      id: "sp1", type: "speak", marks: 6, paper: "4. Sprechen",
      instr: "Teil 1 · Sich vorstellen.",
      instrEn: "Introduce yourself using the key words: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby. Then spell your name and say your phone number. Record yourself or speak aloud.",
      items: [{
        task: "Stellen Sie sich vor: Name? Alter? Land? Wohnort? Sprachen? Beruf? Hobby? Buchstabieren Sie dann Ihren Namen und sagen Sie Ihre Telefonnummer.",
        en: "Introduce yourself with the seven key words, spell your name, say your phone number.",
        prep: ["Ich heiße …", "Ich bin … Jahre alt.", "Ich komme aus …", "Ich wohne in …", "Ich spreche …", "Ich bin … von Beruf.", "In meiner Freizeit … ich gern."],
        lesson: "l02",
        model: ["Guten Tag! Ich heiße Amaka Okafor. Ich bin dreißig Jahre alt und komme aus Nigeria, aus Lagos.", "Jetzt wohne ich in Leipzig. Ich spreche Englisch, Yoruba und ein bisschen Deutsch.", "Ich bin Ingenieurin von Beruf. In meiner Freizeit gehe ich gern joggen und ich koche gern.", "Mein Name: O – K – A – F – O – R. Meine Telefonnummer ist null eins fünf sieben, drei vier, fünf sechs, sieben acht."]
      }],
      rubric: [["Alle Stichwörter genannt", 3], ["Buchstabieren und Zahlen korrekt", 1.5], ["Aussprache verständlich", 1.5]]
    },
    {
      id: "sp2", type: "speak", marks: 9, paper: "4. Sprechen",
      instr: "Teil 2 · Um Informationen bitten und Informationen geben.",
      instrEn: "Topic: Wochenende. You get word cards; for each, ask your partner a question and answer theirs. Practise all four.",
      items: [
        { task: "Thema « Wochenende » · Karte: Sport?", en: "Ask and answer a question with the word ‘Sport’.", prep: ["Machst du am Wochenende Sport?", "Ja, ich spiele … / Nein, …"], lesson: "l07", model: ["Frage: Machst du am Wochenende Sport?", "Antwort: Ja, am Samstag spiele ich immer Fußball mit Freunden."] },
        { task: "Thema « Wochenende » · Karte: Frühstück?", en: "Ask and answer a question with ‘Frühstück’.", prep: ["Was isst du am Wochenende zum Frühstück?", "Zum Frühstück …"], lesson: "l09", model: ["Frage: Was isst du am Sonntag zum Frühstück?", "Antwort: Am Sonntag esse ich Brötchen mit Marmelade und trinke Kaffee."] },
        { task: "Thema « Wochenende » · Karte: Freunde?", en: "Ask and answer a question with ‘Freunde’.", prep: ["Triffst du am Wochenende Freunde?", "Ja, wir …"], lesson: "l08", model: ["Frage: Triffst du am Wochenende deine Freunde?", "Antwort: Ja, am Samstagabend gehen wir zusammen ins Kino."] },
        { task: "Thema « Wochenende » · Karte: Wetter?", en: "Ask and answer a question with ‘Wetter’.", prep: ["Was machst du bei schlechtem Wetter?", "Wenn es regnet, …"], lesson: "l23", model: ["Frage: Was machst du am Wochenende bei Regen?", "Antwort: Ich bleibe zu Hause und lese, denn ich mag Regen nicht."] }
      ],
      rubric: [["Fragen korrekt gebildet (W-Frage oder Ja/Nein-Frage)", 4], ["Passende Antworten", 3], ["Aussprache verständlich", 2]]
    },
    {
      id: "sp3", type: "speak", marks: 10, paper: "4. Sprechen",
      instr: "Teil 3 · Bitten formulieren und darauf reagieren.",
      instrEn: "You get picture cards. Make a request to your partner, then react to theirs. Practise all four.",
      items: [
        { task: "Karte: 🪟 (es ist kalt)", en: "Ask someone to close the window, and react.", prep: ["Kannst du bitte …?", "Ja, klar!"], lesson: "l20", model: ["Bitte: Kannst du bitte das Fenster zumachen? Mir ist kalt.", "Reaktion: Ja, klar, mache ich sofort."] },
        { task: "Karte: ✏️", en: "Ask for a pen, and react.", prep: ["Können Sie mir bitte … geben?", "Hier, bitte."], lesson: "l05", model: ["Bitte: Entschuldigung, können Sie mir bitte einen Kuli geben?", "Reaktion: Ja, gern. Hier, bitte."] },
        { task: "Karte: 🧳", en: "Ask for help with a suitcase, and react.", prep: ["Könnten Sie mir bitte helfen?", "Natürlich!"], lesson: "l16", model: ["Bitte: Könnten Sie mir bitte mit dem Koffer helfen? Er ist so schwer.", "Reaktion: Natürlich, kein Problem!"] },
        { task: "Karte: 💡 (es ist dunkel)", en: "Ask someone to switch on the light, and react.", prep: ["Mach bitte … an!", "Okay!"], lesson: "l20", model: ["Bitte: Mach bitte das Licht an, es ist so dunkel.", "Reaktion: Okay, Moment."] }
      ],
      rubric: [["Bitte passend formuliert (bitte, Imperativ oder Frage)", 4], ["Passende Reaktion", 3], ["Aussprache verständlich", 3]]
    }
  ],
  selfCheck: [
    ["Ich verstehe kurze Gespräche, Ansagen und Telefonnachrichten.", "I understand short conversations, announcements and phone messages."],
    ["Ich verstehe kurze E-Mails, Anzeigen und Schilder.", "I understand short e-mails, adverts and signs."],
    ["Ich kann ein Formular ausfüllen.", "I can fill in a form."],
    ["Ich kann eine kurze Nachricht schreiben (ca. 30 Wörter).", "I can write a short message (about 30 words)."],
    ["Ich kann mich vorstellen, buchstabieren und Zahlen sagen.", "I can introduce myself, spell and say numbers."],
    ["Ich kann Fragen stellen und beantworten und um etwas bitten.", "I can ask and answer questions and make requests."]
  ]
};
