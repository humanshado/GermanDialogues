// Lektion 6 · Der Drucker funktioniert nicht! (Menschen A1, Modul 2, book pp. 35–38: Büro & Technik)
// Topic: the office and the computer · phone calls and phone strategies · reading emails and text messages
// Grammar: plural forms of nouns · the accusative (den, einen, keinen)
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l06", rubrique: 2, num: 6,
  title: "The printer isn't working!",
  titleFr: "Der Drucker funktioniert nicht!",
  pages: "Book pp. 35–38 · Büro & Technik",
  opener: { fr: "Ich brauche einen Drucker, keinen Laptop!", en: "I need a printer, not a laptop!" },
  hero: { scene: "bureau", people: { "Jonas": "m5", "Lisa": "f1", "Herr Brandt": "m4" } },
  situations: [
    ["🖥️", "Im Büro", "office things in the plural: [[die Computer]], [[die Drucker]], [[die Bildschirme]]"],
    ["🧾", "Was brauchst du?", "the accusative: [[Ich brauche einen Laptop.]] · [[Wir haben keinen Drucker.]]"],
    ["☎️", "Am Telefon", "phone calls: [[Firma Brandt, Lisa Weber, guten Tag!]] · [[Kann ich bitte Herrn Brandt sprechen?]]"],
    ["🔁", "Telefonstrategien", "when you don't understand: [[Können Sie das bitte buchstabieren?]] · [[Ich rufe später noch mal an.]]"],
    ["📧", "E-Mail und SMS", "read short emails and text messages at work"]
  ],
  goals: [
    "Form plurals: [[der Computer]] → [[die Computer]], [[der Drucker]] → [[die Drucker]], [[die Maus]] → [[die Mäuse]], [[das Handy]] → [[die Handys]]",
    "Use the accusative after [[haben]], [[brauchen]], [[suchen]], [[kaufen]]: [[Ich brauche einen Drucker.]] · [[Ich suche den Schlüssel.]]",
    "Know that only the masculine changes: [[der]] → [[den]], [[ein]] → [[einen]], [[kein]] → [[keinen]]",
    "Answer the phone and ask for someone: [[Kann ich bitte Frau Weber sprechen?]] · [[Einen Moment, bitte.]]",
    "Use phone strategies: [[Wie bitte?]] · [[Können Sie das bitte wiederholen?]] · [[Ich rufe später zurück.]]",
    "Understand short emails and text messages (SMS)"
  ],
  glance: [
    ["🗣️", "Kommunikation", "phone calls · phone strategies · emails and text messages"],
    ["🧩", "Grammatik", "plural forms · Akkusativ: den / einen / keinen"],
    ["🗂️", "Wortschatz", "office · computer · technology"],
    ["🔊", "Aussprache", "word stress: COMputer, DRUcker, but TeleFON"],
    ["⭐", "The phrase to learn first", "[[Ich brauche einen neuen Drucker.]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "The printer!", titleFr: "Im Büro · Der Drucker funktioniert nicht!",
      note: "Jonas has a problem with the printer. Listen to the accusative: [[Ich brauche einen Drucker]], [[Hast du den Schlüssel?]]",
      scene: "bureau", people: { "Jonas": "m5", "Lisa": "f1" },
      lines: [
        ["Jonas", "Oh nein! Der Drucker funktioniert schon wieder nicht!", "Oh no! The printer isn't working again!"],
        ["Lisa", "Hat er kein Papier?", "Hasn't it got any paper?"],
        ["Jonas", "Doch, Papier hat er. Aber er druckt nicht. Ich brauche die Dokumente um zehn!", "Yes, it's got paper. But it isn't printing. I need the documents at ten!"],
        ["Lisa", "Nimm doch den Drucker im Büro von Herrn Brandt.", "Use the printer in Mr Brandt's office."],
        ["Jonas", "Gute Idee! Hast du den Schlüssel?", "Good idea! Have you got the key?"],
        ["Lisa", "Ja, hier. Und wir brauchen wirklich einen neuen Drucker!", "Yes, here. And we really need a new printer!"]
      ],
      glossary: [["funktionieren", "to work (machines)"], ["drucken / der Drucker", "to print / the printer"], ["schon wieder", "yet again"], ["einen neuen Drucker", "a new printer (Akk.)"]]
    },
    {
      id: "d2", n: 2, title: "What do we need?", titleFr: "Im Büro · Was brauchen wir?",
      note: "Herr Brandt plans the new office. Listen to the plurals and to [[keinen]] / [[keine]].",
      scene: "bureau", people: { "Herr Brandt": "m4", "Lisa": "f1" },
      lines: [
        ["Herr Brandt", "Frau Weber, wir haben ab Juni drei neue Kollegen. Was brauchen wir?", "Ms Weber, from June we'll have three new colleagues. What do we need?"],
        ["Lisa", "Wir brauchen drei Laptops, drei Bildschirme und drei Mäuse.", "We need three laptops, three monitors and three mice."],
        ["Herr Brandt", "Und Schreibtische?", "And desks?"],
        ["Lisa", "Wir haben zwei Schreibtische. Wir brauchen nur einen Schreibtisch.", "We have two desks. We only need one desk."],
        ["Herr Brandt", "Brauchen wir auch Telefone?", "Do we need phones too?"],
        ["Lisa", "Nein, wir brauchen keine Telefone. Alle haben Handys.", "No, we don't need phones. Everyone has a mobile."],
        ["Herr Brandt", "Und einen Drucker? Der Drucker ist ja kaputt.", "And a printer? The printer is broken, after all."],
        ["Lisa", "Ja, unbedingt! Wir brauchen einen Drucker.", "Yes, definitely! We need a printer."]
      ],
      glossary: [["der Bildschirm", "the screen, monitor"], ["die Maus / die Mäuse", "the mouse / the mice"], ["der Schreibtisch", "the desk"], ["kaputt", "broken"]]
    },
    {
      id: "d3", n: 3, title: "A phone call", titleFr: "Am Telefon · Kann ich bitte Herrn Brandt sprechen?",
      note: "A customer phones the company. Listen to how Lisa answers the phone and takes a message.",
      scene: "bureau", people: { "Lisa": "f1", "Frau Arslan": "f5" }, phone: ["Lisa", "Frau Arslan"],
      lines: [
        ["Lisa", "Brandt Design, Lisa Weber, guten Tag!", "Brandt Design, Lisa Weber speaking, hello!"],
        ["Frau Arslan", "Guten Tag, hier ist Arslan. Kann ich bitte Herrn Brandt sprechen?", "Hello, this is Arslan. Can I speak to Mr Brandt, please?"],
        ["Lisa", "Tut mir leid, Herr Brandt ist nicht im Büro. Kann ich etwas ausrichten?", "I'm sorry, Mr Brandt isn't in the office. Can I take a message?"],
        ["Frau Arslan", "Ja, bitte. Er hat meine E-Mail noch nicht beantwortet. Er soll mich zurückrufen.", "Yes, please. He hasn't answered my email yet. He should call me back."],
        ["Lisa", "Wie ist Ihr Name, bitte? Können Sie ihn buchstabieren?", "What's your name, please? Can you spell it?"],
        ["Frau Arslan", "Arslan: A – R – S – L – A – N. Meine Nummer ist null sechs neun, vierundachtzig, siebenundzwanzig, dreizehn.", "Arslan: A – R – S – L – A – N. My number is 069 84 27 13."],
        ["Lisa", "Danke, Frau Arslan. Ich sage es ihm. Auf Wiederhören!", "Thank you, Ms Arslan. I'll tell him. Goodbye!"],
        ["Frau Arslan", "Auf Wiederhören!", "Goodbye!"]
      ],
      glossary: [["Kann ich bitte … sprechen?", "Can I speak to …, please?"], ["Kann ich etwas ausrichten?", "Can I take a message?"], ["zurückrufen", "to call back"], ["Auf Wiederhören!", "Goodbye! (on the phone)"]]
    },
    {
      id: "d4", n: 4, title: "A bad line", titleFr: "Am Telefon · Die Verbindung ist schlecht",
      note: "Amaka calls a computer shop. The line is bad. Listen to the phone strategies.",
      scene: "appartement", people: { "Amaka": "f4", "Herr Lang": "m6" }, phone: ["Amaka", "Herr Lang"],
      lines: [
        ["Herr Lang", "Computer-Service Lang, guten Tag.", "Computer-Service Lang, hello."],
        ["Amaka", "Guten Tag. Mein Laptop ist kaputt. Er startet nicht.", "Hello. My laptop is broken. It doesn't start."],
        ["Herr Lang", "… bringen Sie … Montag …", "… bring … Monday …"],
        ["Amaka", "Entschuldigung, die Verbindung ist schlecht. Können Sie das bitte wiederholen?", "Sorry, the line is bad. Could you repeat that, please?"],
        ["Herr Lang", "Bringen Sie den Laptop am Montag. Wir haben bis achtzehn Uhr offen.", "Bring the laptop on Monday. We're open until 6 p.m."],
        ["Amaka", "Am Montag bis achtzehn Uhr. Okay. Und was kostet die Reparatur?", "On Monday until 6 p.m. OK. And how much does the repair cost?"],
        ["Herr Lang", "Das weiß ich noch nicht. Ich rufe Sie dann an.", "I don't know yet. I'll call you then."],
        ["Amaka", "Gut, vielen Dank. Auf Wiederhören!", "Fine, thank you very much. Goodbye!"]
      ],
      glossary: [["Er startet nicht.", "It doesn't start."], ["Die Verbindung ist schlecht.", "The line is bad."], ["die Reparatur", "the repair"], ["Ich rufe Sie an.", "I'll call you."]]
    },
    {
      id: "d5", n: 5, title: "Text messages", titleFr: "SMS · Hast du den Akku?",
      note: "Jonas and Lisa write messages. Read them in the grammar tab too, and notice the short style.",
      scene: "bureau", people: { "Jonas": "m5", "Lisa": "f1" }, phone: ["Jonas", "Lisa"],
      lines: [
        ["Jonas", "Lisa, hast du ein Ladekabel? Mein Akku ist leer.", "Lisa, have you got a charging cable? My battery is dead."],
        ["Lisa", "Ja, im Schreibtisch, rechts. Aber bitte zurückbringen!", "Yes, in the desk, on the right. But please bring it back!"],
        ["Jonas", "Klar! Brauchst du etwas aus dem Supermarkt?", "Sure! Do you need anything from the supermarket?"],
        ["Lisa", "Ja, Kaffee! Wir haben keinen Kaffee mehr. 😱", "Yes, coffee! We don't have any coffee left. 😱"],
        ["Jonas", "Okay, ich kaufe Kaffee und Milch. Bis gleich!", "OK, I'll buy coffee and milk. See you soon!"]
      ],
      glossary: [["das Ladekabel", "the charging cable"], ["der Akku", "the (phone) battery"], ["zurückbringen", "to bring back"], ["Bis gleich!", "See you in a moment!"]]
    }
  ],

  vocab: [
    { t: "das Büro", pl: "die Büros", g: "n", en: "the office", pic: "🏢", cat: "Büro" },
    { t: "der Schreibtisch", pl: "die Schreibtische", g: "m", en: "the desk", pic: "🗃️", cat: "Büro" },
    { t: "der Drucker", pl: "die Drucker", g: "m", en: "the printer", pic: "🖨️", cat: "Büro" },
    { t: "das Papier", g: "n", en: "the paper", pic: "📄", cat: "Büro" },
    { t: "das Dokument", pl: "die Dokumente", g: "n", en: "the document", pic: "📑", cat: "Büro" },
    { t: "der Termin", pl: "die Termine", g: "m", en: "the appointment, meeting", pic: "📆", cat: "Büro" },
    { t: "das Telefon", pl: "die Telefone", g: "n", en: "the telephone", pic: "☎️", cat: "Büro" },
    { t: "der Kopierer", pl: "die Kopierer", g: "m", en: "the photocopier", pic: "📠", cat: "Büro" },
    { t: "die Notiz", pl: "die Notizen", g: "f", en: "the note", pic: "🗒️", cat: "Büro" },
    { t: "der Computer", pl: "die Computer", g: "m", en: "the computer", pic: "🖥️", cat: "Computer" },
    { t: "der Laptop", pl: "die Laptops", g: "m", en: "the laptop", pic: "💻", cat: "Computer" },
    { t: "der Bildschirm", pl: "die Bildschirme", g: "m", en: "the screen, monitor", pic: "🖥️", cat: "Computer" },
    { t: "die Tastatur", pl: "die Tastaturen", g: "f", en: "the keyboard", pic: "⌨️", cat: "Computer" },
    { t: "die Maus", pl: "die Mäuse", g: "f", en: "the mouse", pic: "🖱️", cat: "Computer" },
    { t: "das Internet", g: "n", en: "the internet", pic: "🌐", cat: "Computer" },
    { t: "die E-Mail", pl: "die E-Mails", g: "f", en: "the email", pic: "📧", cat: "Computer" },
    { t: "die SMS", pl: "die SMS", g: "f", en: "the text message", pic: "💬", cat: "Computer" },
    { t: "das Ladekabel", pl: "die Ladekabel", g: "n", en: "the charging cable", pic: "🔌", cat: "Computer" },
    { t: "der Akku", pl: "die Akkus", g: "m", en: "the (rechargeable) battery", pic: "🔋", cat: "Computer" },
    { t: "das Passwort", pl: "die Passwörter", g: "n", en: "the password", pic: "🔐", cat: "Computer" },
    { t: "brauchen", en: "to need", pic: "🛒", cat: "Verben" },
    { t: "haben", en: "to have", pic: "🤲", cat: "Verben" },
    { t: "kaufen", en: "to buy", pic: "🛍️", cat: "Verben" },
    { t: "drucken", en: "to print", pic: "🖨️", cat: "Verben" },
    { t: "schreiben", en: "to write", pic: "✍️", cat: "Verben" },
    { t: "funktionieren", en: "to work, function", pic: "⚙️", cat: "Verben" },
    { t: "anrufen", en: "to call (phone)", pic: "📞", cat: "Verben", note: "[[Ich rufe Sie an.]] (separable, Lektion 10)" },
    { t: "zurückrufen", en: "to call back", pic: "↩️", cat: "Verben" },
    { t: "kaputt", en: "broken", pic: "💥", cat: "Verben" },
    { t: "leer", en: "empty; flat (battery)", pic: "🪫", cat: "Verben" },
    { t: "Einen Moment, bitte.", en: "One moment, please.", pic: "⏳", cat: "Telefon" },
    { t: "Kann ich etwas ausrichten?", en: "Can I take a message?", pic: "📝", cat: "Telefon" },
    { t: "Auf Wiederhören!", en: "Goodbye! (on the phone)", pic: "📞", cat: "Telefon" },
    { t: "Tut mir leid.", en: "I'm sorry.", pic: "😔", cat: "Telefon" },
    { t: "die Verbindung", pl: "die Verbindungen", g: "f", en: "the (phone) connection", pic: "📶", cat: "Telefon" }
  ],

  grammar: [
    {
      id: "g-plural",
      title: "Plural forms: five patterns, one article ([[pl:die]])",
      body: [
        "In the plural, all nouns take [[pl:die]], but the <b>ending</b> varies. Learn every noun with its plural, e.g. <i>der Tisch, -e</i> = die Tische.",
        "<b>-e</b> (often + umlaut): [[die Tische]], [[die Stühle]] · <b>-(e)n</b> (most die-words): [[die Lampen]], [[die Tastaturen]] · <b>-er</b> (+ umlaut where possible): [[die Bilder]], [[die Bücher]] · <b>-s</b> (foreign words, words ending in a vowel): [[die Handys]], [[die Laptops]], [[die Büros]] · <b>– / ¨</b> (no ending, often der/das-words in -er, -el): [[die Computer]], [[die Drucker]], [[die Schlüssel]], sometimes with an umlaut: [[die Mütter]].",
        "In dictionaries: <i>die Maus, ¨-e</i> → die Mäuse · <i>der Computer, -</i> → die Computer."
      ],
      info: [
        { type: "compare", title: "📚 The five plural patterns · tap", cols: [
          { head: "-e / ¨-e", color: "#2f6db5", lines: [["der Tisch → die Tische", ""], ["der Stuhl → die Stühle", ""], ["die Maus → die Mäuse", ""]] },
          { head: "-(e)n", color: "#d0263d", lines: [["die Lampe → die Lampen", ""], ["die Tastatur → die Tastaturen", ""], ["die Notiz → die Notizen", ""]] },
          { head: "-er / ¨-er", color: "#1f8a4c", lines: [["das Bild → die Bilder", ""], ["das Buch → die Bücher", ""], ["das Passwort → die Passwörter", ""]] },
          { head: "-s", color: "#7b4fb5", lines: [["das Handy → die Handys", ""], ["der Laptop → die Laptops", ""], ["das Büro → die Büros", ""]] },
          { head: "– / ¨", color: "#b8651b", lines: [["der Computer → die Computer", ""], ["der Drucker → die Drucker", ""], ["die Mutter → die Mütter", ""]] }
        ], note: "Rules of thumb: die-words ending in -e → <b>-n</b>. der/das-words ending in -er, -el, -en → <b>no ending</b>. English & French loanwords → <b>-s</b>." }
      ],
      widget: {
        type: "sort", label: "Which plural pattern? Sort the words",
        cols: [{ k: "e", label: "-e / ¨-e", color: "#2f6db5" }, { k: "n", label: "-(e)n", color: "#d0263d" }, { k: "er", label: "-er", color: "#1f8a4c" }, { k: "s", label: "-s", color: "#7b4fb5" }, { k: "0", label: "– / ¨", color: "#b8651b" }],
        items: [
          { t: "der Bildschirm → Bildschirme", k: "e" }, { t: "die Lampe → Lampen", k: "n" }, { t: "das Buch → Bücher", k: "er" }, { t: "das Handy → Handys", k: "s" }, { t: "der Drucker → Drucker", k: "0" },
          { t: "die Maus → Mäuse", k: "e" }, { t: "die E-Mail → E-Mails", k: "s" }, { t: "das Bild → Bilder", k: "er" }, { t: "der Schlüssel → Schlüssel", k: "0" }, { t: "die Tastatur → Tastaturen", k: "n" }
        ]
      }
    },
    {
      id: "g-akk",
      title: "The accusative (Akkusativ): [[den]], [[einen]], [[keinen]] · only the masculine changes!",
      body: [
        "The <b>subject</b> (who does it) is in the <b>Nominativ</b>: [[Der Drucker ist kaputt.]] The <b>direct object</b> (what you have, need, buy, look for) is in the <b>Akkusativ</b>: [[Ich brauche einen Drucker.]]",
        "Good news: only <b>masculine</b> articles change: [[der]] → [[den]], [[ein]] → [[einen]], [[kein]] → [[keinen]], [[mein]] → [[meinen]]. Feminine, neuter and plural stay the same!",
        "Verbs with the accusative: [[haben]], [[brauchen]], [[kaufen]], [[suchen]], [[finden]], [[nehmen]], [[möchten]], [[es gibt]]… Also the question word: [[Wen?]] / [[Was?]] — [[Was brauchst du?]]"
      ],
      info: [
        { type: "sk", title: "🧱 Subject (Nominativ) and object (Akkusativ)", cols: ["p1", "v", "mf"], head: { p1: "Subjekt · Nominativ", v: "Verb", mf: "Objekt · Akkusativ" }, rows: [
          { parts: [["Ich", "p1"], ["brauche", "v"], ["einen Drucker.", "mf"]], en: "I need a printer." },
          { parts: [["Lisa", "p1"], ["sucht", "v"], ["den Schlüssel.", "mf"]], en: "Lisa is looking for the key." },
          { parts: [["Wir", "p1"], ["haben", "v"], ["keinen Kaffee.", "mf"]], en: "We have no coffee." },
          { parts: [["Jonas", "p1"], ["kauft", "v"], ["eine Maus.", "mf"]], en: "Jonas buys a mouse. (die: no change)" },
          { parts: [["Der Drucker", "p1"], ["ist", "v"], ["kaputt.", "mf"]], en: "The printer is broken. (sein: no object, Nominativ)" }
        ], note: "After [[sein]] there is no Akkusativ: [[Das ist ein Drucker.]] (Nominativ)." },
        { type: "card", style: "board", caption: "📋 Only der-words change · tap a line", title: "NOMINATIV → AKKUSATIV", sub: "maskulin ✎ · feminin, neutral, Plural = gleich", rows: [
          ["der Drucker", "→ den Drucker", "Ich brauche den Drucker."], ["ein Drucker", "→ einen Drucker", "Ich brauche einen Drucker."], ["kein Drucker", "→ keinen Drucker", "Ich brauche keinen Drucker."],
          ["die / eine Maus", "= die / eine Maus", "Ich brauche eine Maus."], ["das / ein Handy", "= das / ein Handy", "Ich brauche ein Handy."], ["die Laptops", "= die Laptops", "Ich brauche die Laptops."]
        ], foot: "der → den · ein → einen · kein → keinen" }
      ],
      widget: {
        type: "artikel", label: "Nominativ or Akkusativ? · pick a noun, an article and a case", kinds: ["def", "ein", "kein"], cases: ["nom", "akk"], frames: { nom: "Das ist {x}.", akk: "Ich brauche {x}." },
        nouns: [{ t: "Drucker", g: "m", pl: "Drucker", pic: "🖨️", en: "printer" }, { t: "Laptop", g: "m", pl: "Laptops", pic: "💻", en: "laptop" }, { t: "Maus", g: "f", pl: "Mäuse", pic: "🖱️", en: "mouse" }, { t: "Tastatur", g: "f", pl: "Tastaturen", pic: "⌨️", en: "keyboard" }, { t: "Ladekabel", g: "n", pl: "Ladekabel", pic: "🔌", en: "charging cable" }, { t: "Handy", g: "n", pl: "Handys", pic: "📱", en: "phone" }]
      }
    },
    {
      id: "g-akkverben",
      title: "What do you need? Sentences with the accusative",
      body: [
        "[[Was brauchst du?]] — [[Ich brauche einen Laptop / eine Maus / ein Ladekabel / Druckerpapier.]]",
        "Negative: [[Ich habe keinen Akku / keine Zeit / kein Papier / keine Kopfhörer.]]",
        "Without an article for uncountable things: [[Wir brauchen Papier und Kaffee.]] Negative: [[Wir haben keinen Kaffee mehr.]] (no more coffee)."
      ],
      info: { type: "sms", title: "💬 Text messages · tap a message", with: "Lisa 💼", msgs: [
        { t: "Hast du einen Kuli für mich? Meiner ist leer 🙈", en: "Have you got a pen for me? Mine's run out." },
        { t: "Klar, im Schreibtisch. Brauchst du auch Papier?", en: "Sure, in the desk. Do you need paper too?", me: true },
        { t: "Nein, Papier habe ich. Aber ich habe keinen Kaffee mehr ☕😢", en: "No, I've got paper. But I've got no coffee left." },
        { t: "Ich kaufe einen Kaffee für dich. Bis gleich!", en: "I'll buy a coffee for you. See you soon!", me: true }
      ], note: "In messages, Germans often drop the subject: [[Bin gleich da!]] (= Ich bin gleich da)." },
      widget: {
        type: "combo", label: "Need or don't need? · pick a verb and a thing",
        rows: [{ k: "brauche", label: "✅ Ich brauche …" }, { k: "habe", label: "❌ Ich habe … (kein)" }, { k: "suche", label: "🔎 Ich suche … (der/die/das)" }],
        cols: [{ k: "akku", label: "🔋 der Akku" }, { k: "maus", label: "🖱️ die Maus" }, { k: "kabel", label: "🔌 das Ladekabel" }, { k: "kopf", label: "🎧 die Kopfhörer (Pl.)" }],
        out: {
          "brauche|akku": ["Ich brauche einen Akku.", "I need a battery.", "der → <b>einen</b>"], "brauche|maus": ["Ich brauche eine Maus.", "I need a mouse.", "die: no change"], "brauche|kabel": ["Ich brauche ein Ladekabel.", "I need a charging cable.", "das: no change"], "brauche|kopf": ["Ich brauche Kopfhörer.", "I need headphones.", "plural: no article"],
          "habe|akku": ["Ich habe keinen Akku.", "I haven't got a battery.", "kein → <b>keinen</b>"], "habe|maus": ["Ich habe keine Maus.", "I haven't got a mouse."], "habe|kabel": ["Ich habe kein Ladekabel.", "I haven't got a charging cable."], "habe|kopf": ["Ich habe keine Kopfhörer.", "I haven't got headphones."],
          "suche|akku": ["Ich suche den Akku.", "I'm looking for the battery.", "der → <b>den</b>"], "suche|maus": ["Ich suche die Maus.", "I'm looking for the mouse."], "suche|kabel": ["Ich suche das Ladekabel.", "I'm looking for the charging cable."], "suche|kopf": ["Ich suche die Kopfhörer.", "I'm looking for the headphones."]
        }
      }
    },
    {
      id: "g-telefon",
      title: "On the phone: answering, asking for someone, phone strategies",
      body: [
        "Answering: Germans say their <b>surname</b> or company: [[Weber.]] · [[Brandt Design, Lisa Weber, guten Tag!]]",
        "Calling: [[Guten Tag, hier ist Okafor.]] · [[Kann ich bitte Herrn Brandt / Frau Weber sprechen?]] (Herr → Herr<b>n</b> in the accusative!)",
        "Strategies: [[Wie bitte?]] · [[Können Sie das bitte wiederholen?]] · [[Können Sie bitte langsamer sprechen?]] · [[Die Verbindung ist schlecht.]] · [[Ich rufe später noch einmal an.]] Goodbye on the phone: [[Auf Wiederhören!]] (you <i>hear</i> each other again)."
      ],
      info: { type: "flow", title: "🗺️ Conversation map · a business call", lanes: ["Firma", "Anruferin"], av: ["f1", "f5"], steps: [
        { s: 0, fr: "Brandt Design, Lisa Weber, guten Tag!", en: "Brandt Design, Lisa Weber speaking, hello!" },
        { s: 1, fr: "Guten Tag, hier ist Arslan. Kann ich bitte Herrn Brandt sprechen?", en: "Hello, this is Arslan. Can I speak to Mr Brandt, please?" },
        { s: 0, fr: "Einen Moment, bitte. … Tut mir leid, er ist nicht da.", en: "One moment, please. … Sorry, he's not here.", alt: ["Ich verbinde.", "Er ist in einem Termin."] },
        { s: 1, fr: "Kann er mich zurückrufen?", en: "Can he call me back?" },
        { s: 0, fr: "Natürlich. Wie ist Ihre Nummer?", en: "Of course. What's your number?" },
        { s: 1, fr: "069 84 27 13. Vielen Dank. Auf Wiederhören!", en: "069 84 27 13. Thank you. Goodbye!" }
      ] },
      widget: {
        type: "sort", label: "Who says it? The caller or the person answering?",
        cols: [{ k: "a", label: "📞 Anrufer (caller)", color: "#2f6db5" }, { k: "b", label: "🏢 Firma (answering)", color: "#1f8a4c" }],
        items: [{ t: "Kann ich bitte Frau Weber sprechen?", k: "a" }, { t: "Einen Moment, bitte.", k: "b" }, { t: "Hier ist Okafor.", k: "a" }, { t: "Kann ich etwas ausrichten?", k: "b" }, { t: "Tut mir leid, sie ist nicht da.", k: "b" }, { t: "Ich rufe später noch einmal an.", k: "a" }]
      }
    }
  ],

  expressions: [
    { fn: "Am Telefon", fnEn: "on the phone", icon: "☎️", items: [
      ["Brandt Design, Lisa Weber, guten Tag!", "Brandt Design, Lisa Weber speaking, hello!", "sie", true],
      ["Guten Tag, hier ist …", "Hello, this is …", "std", true],
      ["Kann ich bitte Herrn / Frau … sprechen?", "Can I speak to Mr / Ms … please?", "sie", true],
      ["Einen Moment, bitte. · Ich verbinde.", "One moment, please. · I'll put you through.", "sie"],
      ["Tut mir leid, er / sie ist nicht da.", "Sorry, he / she isn't here.", "std"],
      ["Kann ich etwas ausrichten?", "Can I take a message?", "sie"],
      ["Auf Wiederhören!", "Goodbye! (phone)", "sie", true]
    ] },
    { fn: "Telefonstrategien", fnEn: "when it's hard to understand", icon: "🔁", items: [
      ["Wie bitte? · Noch einmal, bitte.", "Sorry? · Once more, please.", "std", true],
      ["Können Sie bitte langsamer sprechen?", "Could you speak more slowly, please?", "sie", true],
      ["Die Verbindung ist schlecht.", "The line is bad.", "std"],
      ["Ich rufe später noch einmal an.", "I'll call again later.", "std"],
      ["Können Sie mich bitte zurückrufen?", "Could you call me back, please?", "sie"]
    ] },
    { fn: "Etwas brauchen", fnEn: "needing things", icon: "🧾", items: [
      ["Ich brauche einen Laptop / eine Maus / ein Kabel.", "I need a laptop / a mouse / a cable.", "std", true],
      ["Wir haben keinen Drucker / kein Papier mehr.", "We don't have a printer / any paper left.", "std"],
      ["Der Drucker funktioniert nicht. · Er ist kaputt.", "The printer isn't working. · It's broken.", "std", true]
    ] }
  ],

  sounds: {
    intro: "<b>Word stress</b>: most German words are stressed on the <b>first syllable</b>: [[DRU-cker]], [[BILD-schirm]], [[SCHREIB-tisch]]. Many foreign words are stressed at the end: [[Te-le-FON]], [[Bü-RO]], [[Do-ku-MENT]], [[Pa-PIER]], [[funk-tio-NIE-ren]] (all -ieren verbs).",
    letters: [
      { l: "´ · · ", name: "first syllable", tip: "German words and compounds: [[der Drucker]], [[der Bildschirm]], [[der Schreibtisch]], [[das Ladekabel]]. In compounds, the first part carries the stress.", ex: ["der Drucker", "der Bildschirm", "der Schreibtisch", "das Ladekabel"] },
      { l: "· · ´", name: "last syllable", tip: "Loanwords: [[das Telefon]], [[das Büro]], [[das Papier]], [[die Tastatur]], [[das Dokument]], and verbs in -ieren: [[telefonieren]], [[funktionieren]].", ex: ["das Telefon", "das Büro", "das Dokument", "telefonieren"] }
    ],
    pairs: [
      { a: ["der Drucker", "the printer"], b: ["die Drucker", "the printers"], note: "same form, other article" },
      { a: ["der Computer", "the computer"], b: ["den Computer", "the computer (Akk.)"], note: "der / den" },
      { a: ["ein Laptop", "a laptop"], b: ["einen Laptop", "a laptop (Akk.)"], note: "ein / einen" },
      { a: ["die Maus", "the mouse"], b: ["die Mäuse", "the mice"], note: "au / äu" },
      { a: ["Auf Wiedersehen!", "Goodbye (in person)"], b: ["Auf Wiederhören!", "Goodbye (phone)"], note: "sehen / hören" }
    ]
  },
  classify: {
    label: "👂 Nominativ oder Akkusativ?", q: "Listen: is the masculine noun the subject (der / ein) or the object (den / einen)?",
    options: ["Nominativ (der / ein)", "Akkusativ (den / einen)"],
    items: [{ say: "Der Drucker ist neu.", a: 0 }, { say: "Ich kaufe den Drucker.", a: 1 }, { say: "Wir brauchen einen Laptop.", a: 1 }, { say: "Das ist ein Laptop.", a: 0 }, { say: "Ich habe keinen Akku.", a: 1 }, { say: "Der Akku ist leer.", a: 0 }, { say: "Sie sucht den Schlüssel.", a: 1 }, { say: "Hier ist der Schlüssel.", a: 0 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Der Drucker hat kein Papier.", ok: false, explain: "« Doch, Papier hat er. Aber er druckt nicht. »" },
    { type: "mcq", tag: "Dialog 1", q: "Jonas nimmt den Drucker …", options: ["im Büro von Herrn Brandt", "im Supermarkt", "zu Hause"], answer: 0 },
    { type: "mcq", tag: "Dialog 2", q: "Wie viele Schreibtische brauchen sie?", options: ["einen", "drei", "keinen"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Sie brauchen neue Telefone.", ok: false, explain: "« Wir brauchen keine Telefone. Alle haben Handys. »" },
    { type: "tf", tag: "Dialog 3", s: "Herr Brandt ist nicht im Büro.", ok: true },
    { type: "mcq", tag: "Dialog 4", q: "Wann bringt Amaka den Laptop?", options: ["am Montag", "heute um 18 Uhr", "am Wochenende"], answer: 0 },
    { type: "tf", tag: "Dialog 5", s: "Sie haben keinen Kaffee mehr.", ok: true },
    { type: "fill", tag: "Akkusativ", sentence: "Ich brauche ___ Drucker.", options: ["einen", "ein", "eine"], answer: 0 },
    { type: "fill", tag: "Akkusativ", sentence: "Wir kaufen ___ Maus.", options: ["eine", "einen", "ein"], answer: 0, explain: "die Maus: feminine doesn't change." },
    { type: "fill", tag: "Akkusativ", sentence: "Hast du ___ Schlüssel? (the)", options: ["den", "der", "die"], answer: 0 },
    { type: "fill", tag: "Akkusativ", sentence: "Ich habe ___ Akku.", options: ["keinen", "kein", "keine"], answer: 0 },
    { type: "fill", tag: "Akkusativ", sentence: "Lisa hat ___ Handy.", options: ["ein", "einen", "eine"], answer: 0 },
    { type: "fill", tag: "Nom. oder Akk.?", sentence: "___ Laptop ist kaputt.", options: ["Der", "Den", "Einen"], answer: 0, explain: "Subject → Nominativ." },
    { type: "fill", tag: "Nom. oder Akk.?", sentence: "Das ist ___ Bildschirm.", options: ["ein", "einen", "eine"], answer: 0, explain: "After sein → Nominativ." },
    { type: "type", tag: "Akkusativ", q: "Complete: Ich suche ___ Computer. (the)", answers: ["den", "den Computer"] },
    { type: "type", tag: "Plural", q: "Plural: die Maus → die …", answers: ["Mäuse", "die Mäuse"] },
    { type: "type", tag: "Plural", q: "Plural: das Handy → die …", answers: ["Handys", "die Handys"] },
    { type: "mcq", tag: "Plural", q: "Plural: der Computer → die …", options: ["Computer", "Computers", "Computeren"], answer: 0 },
    { type: "mcq", tag: "Plural", q: "Plural: das Passwort → die …", options: ["Passwörter", "Passworte", "Passworts"], answer: 0 },
    { type: "reply", tag: "Telefon", prompt: "Kann ich bitte Frau Weber sprechen?", options: ["Einen Moment, bitte.", "Auf Wiedersehen!", "Ich brauche einen Drucker."], answer: 0 },
    { type: "reply", tag: "Telefon", prompt: "Tut mir leid, sie ist nicht im Büro.", options: ["Kann sie mich zurückrufen?", "Gern geschehen!", "Er ist kaputt."], answer: 0 },
    { type: "mcq", tag: "Telefon", q: "You end a phone call. You say …", options: ["Auf Wiederhören!", "Auf Wiedersehen!", "Gute Nacht!"], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "We need a new printer.", words: ["Wir", "brauchen", "einen", "neuen", "Drucker."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "Can I speak to Mr Brandt, please?", words: ["Kann", "ich", "bitte", "Herrn", "Brandt", "sprechen?"] },
    { type: "listen", tag: "Hören", q: "What's broken?", say: "Hallo Lisa, die Tastatur funktioniert nicht. Hast du eine neue?", options: ["the keyboard", "the mouse", "the screen"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What does the caller want?", say: "Hier ist Müller. Herr Brandt soll mich bitte heute noch zurückrufen.", options: ["a call back today", "an email", "a meeting tomorrow"], answer: 0 }
  ],

  roleplays: [
    { title: "☎️ Am Telefon · Sie rufen an", brief: "You call a company to speak to Frau Weber. She's not there. Leave a message.", memo: ["Hier ist…", "Kann ich bitte … sprechen?", "Kann sie mich zurückrufen?", "Auf Wiederhören!"], partner: "m6", you: "f4",
      turns: [
        { them: "Brandt Design, guten Tag!", themEn: "Brandt Design, hello!", hint: "Say who you are (Okafor) and ask for Frau Weber.", you: "Guten Tag, hier ist Okafor. Kann ich bitte Frau Weber sprechen?", youEn: "Hello, this is Okafor. Can I speak to Ms Weber, please?" },
        { them: "Tut mir leid, Frau Weber ist nicht da.", themEn: "Sorry, Ms Weber isn't here.", hint: "Ask if she can call you back.", you: "Kann sie mich bitte zurückrufen?", youEn: "Can she call me back, please?" },
        { them: "Natürlich. Wie ist Ihre Nummer?", themEn: "Of course. What's your number?", hint: "0157 24 68 19.", you: "Null eins fünf sieben, vierundzwanzig, achtundsechzig, neunzehn.", youEn: "0157 24 68 19." },
        { them: "Gut, ich richte es aus.", themEn: "Fine, I'll pass it on.", hint: "Thank him and say goodbye (phone).", you: "Vielen Dank! Auf Wiederhören!", youEn: "Thank you very much! Goodbye!" }
      ] },
    { title: "🖥️ Im Büro · Was brauchen wir?", brief: "Your boss asks what equipment the new colleague needs. Use the accusative.", memo: ["Wir brauchen einen / eine / ein…", "Wir haben keinen / keine / kein…"], partner: "m4", you: "f1",
      turns: [
        { them: "Was braucht die neue Kollegin?", themEn: "What does the new colleague need?", hint: "A laptop and a monitor.", you: "Sie braucht einen Laptop und einen Bildschirm.", youEn: "She needs a laptop and a monitor." },
        { them: "Hat sie schon einen Schreibtisch?", themEn: "Has she already got a desk?", hint: "No, she hasn't got a desk.", you: "Nein, sie hat keinen Schreibtisch.", youEn: "No, she hasn't got a desk." },
        { them: "Und ein Telefon?", themEn: "And a phone?", hint: "She doesn't need a phone: she has a mobile.", you: "Sie braucht kein Telefon. Sie hat ein Handy.", youEn: "She doesn't need a phone. She has a mobile." }
      ] }
  ],

  projekte: [
    { title: "Projekt · Unser Büro-Einkauf", intro: "Plan the equipment for a small office (or your home office) with a budget of 3.000 € and write a short email to your boss.",
      steps: [["Vorbereitung", ["List the people and what each one needs.", "Find prices (online) for laptops, screens, a printer, chairs…"]], ["Durchführung", ["Make a table: Was? · Wie viele? · Preis. Use plurals: [[zwei Laptops]], [[drei Stühle]].", "Write a 5-sentence email: [[Wir brauchen… Wir haben keinen / keine / kein…]]"]], ["Präsentation", ["Present your list. The others ask: [[Brauchen wir wirklich einen…?]]"]]],
      phrases: ["Wir brauchen …", "Wir haben keinen / keine / kein …", "Zusammen kostet das …", "Viele Grüße"],
      model: { type: "card", style: "receipt", caption: "📧 Lisa's email · tap a line", title: "Betreff: Neue Kollegen – Bestellung", sub: "An: Herrn Brandt", rows: [["Lieber Herr Brandt,", "", "Lieber Herr Brandt,"], ["wir brauchen", "3 Laptops, 3 Bildschirme, 3 Mäuse", "wir brauchen drei Laptops, drei Bildschirme und drei Mäuse."], ["und", "einen Schreibtisch und einen Drucker", "Wir brauchen auch einen Schreibtisch und einen Drucker."], ["wir brauchen", "keine Telefone", "Wir brauchen keine Telefone."], ["Preis", "ca. 2.850 €", "Das kostet ungefähr zweitausendachthundertfünfzig Euro."], ["Viele Grüße", "Lisa Weber", "Viele Grüße, Lisa Weber"]], foot: "Gesendet am Montag, 9:15" } }
  ],
  pruefung: {
    skill: "Lesen, Teil 1", title: "Goethe A1 reading part 1: short emails and messages",
    about: "In <b>Lesen Teil 1</b> you read two short texts, often an <b>email</b> or a <b>text message</b>, and decide whether five statements are <b>richtig</b> or <b>falsch</b>. The texts use everyday words; you don't need to understand every word.",
    tips: ["Read the statements first, then look for the matching part of the text.", "Watch out for small words: [[nicht]], [[kein]], [[nur]], [[noch]], [[schon]].", "Times, days and numbers are often the key.", "If the text says something different, or doesn't say it at all → falsch."],
    docs: [{ type: "sms", title: "📱 Read the message", with: "Jonas", msgs: [{ t: "Hi Lisa! Ich bin heute nicht im Büro, mein Sohn ist krank. Der Termin mit Frau Arslan ist um 14 Uhr. Kannst du bitte die Dokumente drucken? Sie sind auf meinem Schreibtisch, im blauen Ordner. Der Drucker im ersten Stock funktioniert, unser Drucker ist ja kaputt. Danke!! Jonas" }] }],
    items: [
      { type: "tf", s: "Jonas ist heute krank.", ok: false, explain: "His son is ill, not Jonas." },
      { type: "tf", s: "Der Termin mit Frau Arslan ist am Nachmittag.", ok: true },
      { type: "tf", s: "Die Dokumente sind im blauen Ordner.", ok: true },
      { type: "tf", s: "Lisa soll den Drucker im Büro nehmen.", ok: false, explain: "Their printer is broken: she should use the one on the first floor." },
      { type: "tf", s: "Jonas braucht einen neuen Laptop.", ok: false, explain: "Not mentioned." }
    ]
  },
  spiel: {
    title: "Ein Wort, zwei Bedeutungen · tech words",
    intro: "Many German tech words have a second, everyday meaning. Can you guess?",
    items: [
      { type: "mcq", q: "die Maus 🖱️ … and also?", options: ["a small animal", "a coffee cup", "a cable"], answer: 0 },
      { type: "mcq", q: "das Handy 📱 is German for …", options: ["mobile phone", "handy, practical", "glove"], answer: 0, explain: "A false friend: English speakers don't say ‘handy’ for phones!" },
      { type: "mcq", q: "der Akku 🔋 is short for …", options: ["Akkumulator (rechargeable battery)", "Akkusativ", "Akkordeon"], answer: 0 },
      { type: "mcq", q: "der Bildschirm = Bild + Schirm = …", options: ["picture + screen/shield", "picture + umbrella only", "image + window"], answer: 0 },
      { type: "mcq", q: "der Rechner (from rechnen, to calculate) means …", options: ["computer / calculator", "printer", "keyboard"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "card", style: "board", caption: "✉️ Emails at work · tap a line", title: "E-MAIL-FORMELN", sub: "formell · informell", rows: [
      ["Sehr geehrte Frau Arslan,", "very formal opening", "Sehr geehrte Frau Arslan,"], ["Sehr geehrter Herr Brandt,", "very formal opening", "Sehr geehrter Herr Brandt,"], ["Liebe Lisa, / Hallo Jonas,", "informal opening", "Liebe Lisa, Hallo Jonas,"],
      ["Mit freundlichen Grüßen", "formal closing", "Mit freundlichen Grüßen"], ["Viele Grüße / Liebe Grüße", "informal closing", "Viele Grüße, Liebe Grüße"]
    ], foot: "After the comma, the email continues with a small letter." }
  ],
  culture: [
    { icon: "📞", kind: "Landeskunde", t: "Answering with your surname", d: "Many Germans answer the phone by saying only their <b>surname</b>: « Weber? » or « Weber, hallo? ». Companies use the name of the firm + your name. A plain « Hallo? » is common on mobiles." },
    { icon: "✉️", kind: "Landeskunde", t: "Formal emails", d: "Business emails start with <b>Sehr geehrte Frau…</b> / <b>Sehr geehrter Herr…</b> and end with <b>Mit freundlichen Grüßen</b>. Among colleagues, <b>Hallo Lisa,</b> and <b>Viele Grüße</b> are fine." },
    { icon: "📠", kind: "Übrigens", t: "Fax and paper", d: "Germany is known for loving paper: some offices and doctors still use <b>fax machines</b> and letters. But digital forms are spreading quickly." },
    { icon: "🔌", kind: "Sprache", t: "Denglisch", d: "Many tech words come from English: <b>der Laptop</b>, <b>die E-Mail</b>, <b>das Meeting</b>, <b>downloaden</b>, <b>googeln</b>. They get German articles and endings: [[Ich habe das gegoogelt.]]" },
    { icon: "🙃", kind: "Klischee?", t: "« Germans don't use first names at work. »", d: "In traditional companies, colleagues may use <b>Sie</b> for years. In start-ups, IT and creative firms, <b>du</b> and first names are the norm from day one." }
  ],
  tips: [
    { icon: "🔵", t: "Akkusativ = only masculine!", d: "If the noun is die, das or plural, nothing changes. Only check der-words: der → den, ein → einen." },
    { icon: "🧠", t: "Learn the plural like a family name", d: "Say it as a pair: der Stuhl – die Stühle, das Buch – die Bücher." },
    { icon: "📞", t: "Auf Wiederhören", d: "On the phone you don't ‘see’ each other again, you ‘hear’ each other again!" }
  ],
  mistakes: [
    ["Ich brauche ein Drucker.", "Ich brauche einen Drucker.", "der → einen"],
    ["Ich habe kein Akku.", "Ich habe keinen Akku.", "der → keinen"],
    ["Ich kaufe einen Maus.", "Ich kaufe eine Maus.", "die: no change"],
    ["Den Drucker ist kaputt.", "Der Drucker ist kaputt.", "subject → Nominativ"],
    ["Das ist einen Laptop.", "Das ist ein Laptop.", "sein → Nominativ"],
    ["die Computers", "die Computer", "-er words: no ending"],
    ["Kann ich Herr Brandt sprechen?", "Kann ich Herrn Brandt sprechen?", "Herr → Herrn (Akk.)"],
    ["Auf Wiedersehen! (on the phone)", "Auf Wiederhören!", "phone"]
  ]
});
