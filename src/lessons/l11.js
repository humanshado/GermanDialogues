// Lektion 11 · Wie war dein Tag? (Menschen A1, Modul 4, book pp. 63–66: Tagesablauf, Vergangenes)
// Topic: daily routine · talking about what you did · diary and appointments
// Grammar: Perfekt with haben (ge-…-t / ge-…-en, separable verbs) · von … bis, ab
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l11", rubrique: 4, num: 11,
  title: "How was your day?",
  titleFr: "Wie war dein Tag?",
  pages: "Book pp. 63–66 · Tagesablauf, Vergangenes",
  opener: { fr: "Was hast du heute gemacht? — Ich habe von neun bis fünf gearbeitet und dann eingekauft.", en: "What did you do today? — I worked from nine to five and then did the shopping." },
  hero: { scene: "appartement", people: { "Lisa": "f1", "Jonas": "m5" } },
  situations: [
    ["⏰", "Mein Tag", "daily routine: [[aufstehen]], [[frühstücken]], [[arbeiten]], [[einkaufen]], [[kochen]], [[fernsehen]], [[schlafen]]"],
    ["🕰️", "Was hast du gemacht?", "the past: [[Ich habe gearbeitet.]] · [[Wir haben Pizza gegessen.]] · [[Hast du gut geschlafen?]]"],
    ["📅", "Termine", "a diary: [[von neun bis zwölf]] · [[ab acht Uhr]] · [[am Vormittag]] · [[am Nachmittag]]"],
    ["✉️", "E-Mail", "telling a friend about your weekend in an e-mail"],
    ["🧩", "Perfekt", "[[haben]] in position 2 + [[ge…t]] / [[ge…en]] at the end"]
  ],
  goals: [
    "Describe a typical day: [[Ich stehe um sieben auf.]] · [[Mittags esse ich in der Kantine.]] · [[Abends sehe ich fern.]]",
    "Talk about the past with the Perfekt: [[Ich habe eine E-Mail geschrieben.]] · [[Was hast du am Wochenende gemacht?]]",
    "Form the participle: regular [[ge-mach-t]], irregular [[ge-schrieb-en]], separable [[ein-ge-kauf-t]], and verbs in -ieren [[telefoniert]]",
    "Put [[haben]] in position 2 and the participle at the end (Satzklammer)",
    "Give time spans: [[von 9 bis 17 Uhr]] · [[ab 18 Uhr]] · [[bis Freitag]]",
    "Read a diary page and write a short text about your day"
  ],
  glance: [
    ["🗣️", "Kommunikation", "daily routine · talking about yesterday and the weekend · diary"],
    ["🧩", "Grammatik", "Perfekt mit haben · Partizip II · von … bis, ab"],
    ["🗂️", "Wortschatz", "everyday activities · parts of the day"],
    ["🔊", "Aussprache", "the unstressed ge-: geMACHT, geSCHLAfen · -t at the end"],
    ["⭐", "The phrase to learn first", "[[Was hast du gestern gemacht? — Ich habe lange geschlafen und dann gekocht.]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "A typical day", titleFr: "Im Kurs · Wie sieht dein Tag aus?",
      note: "Frau Lorenz asks about daily routines. Listen to the separable verbs [[aufstehen]], [[fernsehen]] and to the parts of the day.",
      scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Tomás": "m1", "Amaka": "f4" },
      lines: [
        ["Frau Lorenz", "Tomás, wie sieht Ihr Tag aus? Wann stehen Sie auf?", "Tomás, what does your day look like? When do you get up?"],
        ["Tomás", "Sehr früh! Ich stehe um halb sechs auf. Ich arbeite ab sieben Uhr im Restaurant.", "Very early! I get up at half past five. I work in the restaurant from seven."],
        ["Frau Lorenz", "Und wie lange arbeiten Sie?", "And how long do you work?"],
        ["Tomás", "Von sieben bis drei. Am Nachmittag habe ich Deutschkurs, und abends koche ich für meine Mitbewohner.", "From seven till three. In the afternoon I have German class, and in the evening I cook for my flatmates."],
        ["Frau Lorenz", "Und Sie, Amaka?", "And you, Amaka?"],
        ["Amaka", "Ich stehe um sieben auf und frühstücke. Von neun bis fünf bin ich im Büro. Abends gehe ich joggen oder sehe fern.", "I get up at seven and have breakfast. From nine to five I'm at the office. In the evening I go jogging or watch TV."]
      ],
      glossary: [["Wie sieht dein Tag aus?", "What does your day look like?"], ["aufstehen", "to get up"], ["von … bis", "from … to/till"], ["ab", "from (… on)"], ["fernsehen", "to watch TV"]]
    },
    {
      id: "d2", n: 2, title: "How was your weekend?", titleFr: "Im Büro · Wie war dein Wochenende?",
      note: "Monday morning: Jonas and Lisa talk about the weekend. Listen to the Perfekt: [[habe]] … [[gemacht]], [[gespielt]], [[gegessen]].",
      scene: "bureau", people: { "Jonas": "m5", "Lisa": "f1" },
      lines: [
        ["Jonas", "Guten Morgen, Lisa! Wie war dein Wochenende?", "Morning, Lisa! How was your weekend?"],
        ["Lisa", "Super! Am Samstag habe ich mit Freunden Volleyball gespielt. Und du? Was hast du gemacht?", "Great! On Saturday I played volleyball with friends. And you? What did you do?"],
        ["Jonas", "Nicht viel. Ich habe lange geschlafen und dann meine Wohnung aufgeräumt.", "Not much. I slept late and then tidied my flat."],
        ["Lisa", "Wie langweilig! Und am Sonntag?", "How boring! And on Sunday?"],
        ["Jonas", "Am Sonntag habe ich meine Eltern besucht. Meine Mutter hat Rouladen gekocht. Wir haben viel gegessen!", "On Sunday I visited my parents. My mother cooked beef olives. We ate a lot!"],
        ["Lisa", "Lecker! Ich habe nur eine Pizza bestellt.", "Yum! I just ordered a pizza."]
      ],
      glossary: [["Wie war …?", "How was …?"], ["gespielt (spielen)", "played"], ["geschlafen (schlafen)", "slept"], ["aufgeräumt (aufräumen)", "tidied up"], ["besucht (besuchen)", "visited"], ["bestellt (bestellen)", "ordered"]]
    },
    {
      id: "d3", n: 3, title: "A stressful day", titleFr: "Zu Hause · So ein Stress!",
      note: "Amaka comes home late. Her flatmate Yuki asks about her day. Listen to separable participles: [[eingekauft]], [[angerufen]], [[abgeholt]].",
      scene: "appartement", people: { "Yuki": "f2", "Amaka": "f4" },
      lines: [
        ["Yuki", "Hallo Amaka! Du bist aber spät! Was hast du denn heute gemacht?", "Hi Amaka! You're late! So what did you do today?"],
        ["Amaka", "Oh, so ein Stress! Ich habe von acht bis sechs gearbeitet. Mein Chef hat dreimal angerufen.", "Oh, what a stressful day! I worked from eight to six. My boss called three times."],
        ["Yuki", "Und danach?", "And afterwards?"],
        ["Amaka", "Danach habe ich eingekauft und mein Paket bei der Post abgeholt.", "Afterwards I did the shopping and picked up my parcel from the post office."],
        ["Yuki", "Hast du schon gegessen?", "Have you eaten yet?"],
        ["Amaka", "Nein, noch nicht. Ich habe nur einen Kaffee getrunken.", "No, not yet. I've only had a coffee."],
        ["Yuki", "Dann komm! Ich habe Curry gekocht.", "Then come on! I've cooked curry."]
      ],
      glossary: [["spät", "late"], ["angerufen (anrufen)", "called"], ["danach", "afterwards"], ["eingekauft (einkaufen)", "shopped"], ["abgeholt (abholen)", "picked up"], ["noch nicht", "not yet"]]
    },
    {
      id: "d4", n: 4, title: "Did you take photos?", titleFr: "Im Café · Hast du fotografiert?",
      note: "Malte was at a concert. Listen to the verbs in [[-ieren]]: their participle has <b>no ge-</b>: [[fotografiert]], [[telefoniert]].",
      scene: "cafe", people: { "Emre": "m3", "Malte": "m2" },
      lines: [
        ["Emre", "Na, wie war das Konzert gestern?", "So, how was the concert yesterday?"],
        ["Malte", "Fantastisch! Die Band hat drei Stunden gespielt.", "Fantastic! The band played for three hours."],
        ["Emre", "Hast du fotografiert?", "Did you take photos?"],
        ["Malte", "Ja, klar! Schau mal. Und ich habe ein Video gemacht.", "Yes, of course! Look. And I made a video."],
        ["Emre", "Toll! Hast du Tickets für nächsten Monat gekauft?", "Great! Did you buy tickets for next month?"],
        ["Malte", "Nein, ich habe gestern mit dem Ticketbüro telefoniert. Alles ist schon ausverkauft!", "No, I phoned the ticket office yesterday. It's all sold out already!"]
      ],
      glossary: [["gestern", "yesterday"], ["fotografiert (fotografieren)", "photographed"], ["gekauft (kaufen)", "bought"], ["telefoniert (telefonieren)", "phoned"], ["ausverkauft", "sold out"]]
    },
    {
      id: "d5", n: 5, title: "Did you do your homework?", titleFr: "Im Kurs · Habt ihr die Hausaufgaben gemacht?",
      note: "Back in class. Listen to the [[ihr]] form ([[habt]]) and to irregular participles: [[geschrieben]], [[gelesen]], [[vergessen]].",
      scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Yuki": "f2", "Tomás": "m1" },
      lines: [
        ["Frau Lorenz", "Guten Morgen! Habt ihr die Hausaufgaben gemacht?", "Good morning! Have you done your homework?"],
        ["Yuki", "Ja. Ich habe den Text gelesen und eine E-Mail geschrieben.", "Yes. I read the text and wrote an e-mail."],
        ["Tomás", "Oh nein! Ich habe das Heft zu Hause vergessen.", "Oh no! I've left my exercise book at home."],
        ["Frau Lorenz", "Aber haben Sie die E-Mail geschrieben, Tomás?", "But did you write the e-mail, Tomás?"],
        ["Tomás", "Ja, gestern Abend, von zehn bis elf. Ehrlich!", "Yes, last night, from ten to eleven. Honestly!"],
        ["Frau Lorenz", "Gut. Dann lesen Sie sie bitte morgen vor.", "Good. Then please read it out tomorrow."]
      ],
      glossary: [["die Hausaufgaben", "the homework"], ["gelesen (lesen)", "read"], ["geschrieben (schreiben)", "written"], ["vergessen", "forgotten"], ["Ehrlich!", "Honestly!"]]
    }
  ],

  vocab: [
    { t: "aufstehen", en: "to get up", pic: "⏰", cat: "Tagesablauf", note: "[[Ich stehe um 7 auf.]]" },
    { t: "frühstücken", en: "to have breakfast", pic: "🥐", cat: "Tagesablauf" },
    { t: "arbeiten", en: "to work", pic: "💼", cat: "Tagesablauf", note: "Perfekt: [[gearbeitet]]" },
    { t: "einkaufen", en: "to do the shopping", pic: "🛒", cat: "Tagesablauf", note: "Perfekt: [[eingekauft]]" },
    { t: "kochen", en: "to cook", pic: "🍳", cat: "Tagesablauf" },
    { t: "aufräumen", en: "to tidy up", pic: "🧹", cat: "Tagesablauf", note: "Perfekt: [[aufgeräumt]]" },
    { t: "fernsehen", en: "to watch TV", pic: "📺", cat: "Tagesablauf", note: "[[du siehst fern]] · Perfekt: [[ferngesehen]]" },
    { t: "duschen", en: "to shower", pic: "🚿", cat: "Tagesablauf" },
    { t: "schlafen", en: "to sleep", pic: "😴", cat: "Tagesablauf", note: "[[du schläfst]] · Perfekt: [[geschlafen]]" },
    { t: "Hausaufgaben machen", en: "to do homework", pic: "📝", cat: "Tagesablauf" },
    { t: "besuchen", en: "to visit", pic: "🏠", cat: "Tagesablauf", note: "Perfekt: [[besucht]] (no ge-!)" },
    { t: "bestellen", en: "to order", pic: "📲", cat: "Tagesablauf", note: "Perfekt: [[bestellt]]" },
    { t: "lesen", en: "to read", pic: "📖", cat: "Tagesablauf", note: "Perfekt: [[gelesen]]" },
    { t: "schreiben", en: "to write", pic: "✍️", cat: "Tagesablauf", note: "Perfekt: [[geschrieben]]" },
    { t: "telefonieren", en: "to phone", pic: "☎️", cat: "Tagesablauf", note: "Perfekt: [[telefoniert]]" },
    { t: "fotografieren", en: "to take photos", pic: "📷", cat: "Tagesablauf" },
    { t: "der Morgen", pl: "die Morgen", g: "m", en: "the morning (early)", pic: "🌅", cat: "Tageszeiten", note: "[[am Morgen]]" },
    { t: "der Vormittag", pl: "die Vormittage", g: "m", en: "the morning (till noon)", pic: "🌤️", cat: "Tageszeiten" },
    { t: "der Mittag", pl: "die Mittage", g: "m", en: "midday, lunchtime", pic: "🕛", cat: "Tageszeiten" },
    { t: "der Nachmittag", pl: "die Nachmittage", g: "m", en: "the afternoon", pic: "🌇", cat: "Tageszeiten" },
    { t: "der Abend", pl: "die Abende", g: "m", en: "the evening", pic: "🌆", cat: "Tageszeiten" },
    { t: "die Nacht", pl: "die Nächte", g: "f", en: "the night", pic: "🌙", cat: "Tageszeiten", note: "[[in der Nacht]] (not am!)" },
    { t: "gestern", en: "yesterday", pic: "⬅️", cat: "Zeit" },
    { t: "heute", en: "today", pic: "📍", cat: "Zeit" },
    { t: "morgen", en: "tomorrow", pic: "➡️", cat: "Zeit" },
    { t: "danach", en: "afterwards", pic: "⏭️", cat: "Zeit" },
    { t: "zuerst", en: "first", pic: "1️⃣", cat: "Zeit" },
    { t: "dann", en: "then", pic: "2️⃣", cat: "Zeit" },
    { t: "später", en: "later", pic: "⏩", cat: "Zeit" },
    { t: "früh", en: "early", pic: "🐓", cat: "Zeit" },
    { t: "spät", en: "late", pic: "🦉", cat: "Zeit" },
    { t: "der Termin", pl: "die Termine", g: "m", en: "the appointment", pic: "📌", cat: "Termine" },
    { t: "der Kalender", pl: "die Kalender", g: "m", en: "the diary, calendar", pic: "📅", cat: "Termine" },
    { t: "die Besprechung", pl: "die Besprechungen", g: "f", en: "the meeting", pic: "👥", cat: "Termine" },
    { t: "das Wochenende", pl: "die Wochenenden", g: "n", en: "the weekend", pic: "🎉", cat: "Termine", note: "[[am Wochenende]]" },
    { t: "die Hausaufgabe", pl: "die Hausaufgaben", g: "f", en: "the homework", pic: "📓", cat: "Termine" }
  ],

  grammar: [
    {
      id: "g-perfekt",
      title: "The Perfekt with [[haben]]: [[Ich habe gearbeitet.]]",
      body: [
        "In spoken German, you talk about the past with the <b>Perfekt</b>: [[haben]] (conjugated, in <b>position 2</b>) + the <b>Partizip II</b> (at the <b>end</b>). One form = English ‘I worked’, ‘I have worked’ and ‘I did work’.",
        "It is the same bracket as with [[können]] and separable verbs: [[Ich <b>habe</b> gestern lange <b>geschlafen</b>.]] · [[Was <b>hast</b> du <b>gemacht</b>?]]",
        "Most verbs use [[haben]]. Verbs of movement from A to B (fahren, gehen…) use [[sein]]: that's Lektion 12."
      ],
      info: [
        { type: "sk", title: "🧱 Perfekt = haben (Pos. 2) … Partizip (end)", head: { p1: "Position 1", v: "haben · Pos. 2", mf: "Mittelfeld", end: "Partizip II" }, rows: [
          { parts: [["Ich", "p1"], ["habe", "v"], ["von 9 bis 5", "mf"], ["gearbeitet.", "end"]], en: "I worked from 9 to 5." },
          { parts: [["Gestern", "p1"], ["hat", "v"], ["Lisa Volleyball", "mf"], ["gespielt.", "end"]], en: "Yesterday Lisa played volleyball." },
          { parts: [["Wir", "p1"], ["haben", "v"], ["viel", "mf"], ["gegessen.", "end"]], en: "We ate a lot." },
          { parts: [["Was", "p1"], ["hast", "v"], ["du", "mf"], ["gemacht?", "end"]], en: "What did you do?" },
          { parts: [["Hast", "v"], ["du gut", "mf"], ["geschlafen?", "end"]], en: "Did you sleep well?" }
        ], note: "Position 1 can be the subject or a time ([[Gestern]], [[Am Samstag]]): then the subject comes right <b>after</b> haben." },
        { type: "conj", title: "🔁 haben + Partizip · tap a form · quiz me", verbs: [
          { inf: "machen → gemacht", en: "to do, make", forms: ["ich habe |gemacht", "du hast |gemacht", "er hat |gemacht", "wir haben |gemacht", "ihr habt |gemacht", "sie haben |gemacht"] },
          { inf: "essen → gegessen", en: "to eat", forms: ["ich habe |gegessen", "du hast |gegessen", "er hat |gegessen", "wir haben |gegessen", "ihr habt |gegessen", "sie haben |gegessen"] }
        ], note: "Only [[haben]] changes; the participle never changes." },
        { type: "timeline", title: "🕰️ Past · now · future", items: [
          { x: 8, fr: "Ich habe gestern gekocht.", en: "I cooked yesterday.", pic: "🍳" },
          { x: 30, fr: "Ich habe heute Morgen gefrühstückt.", en: "I had breakfast this morning.", pic: "🥐" },
          { x: 52, fr: "Ich lerne jetzt Deutsch.", en: "I'm learning German now.", pic: "📚" },
          { x: 78, fr: "Morgen kaufe ich ein.", en: "Tomorrow I'll go shopping.", pic: "🛒" }
        ], ends: ["gestern", "jetzt", "morgen"], note: "Future plans often just use the <b>present</b> + a time word: [[Morgen kaufe ich ein.]]" }
      ],
      widget: {
        type: "combo", label: "What did they do? · pick a person and an activity",
        rows: [{ k: "ich", label: "ich" }, { k: "du", label: "du (Frage)" }, { k: "lisa", label: "Lisa" }, { k: "wir", label: "wir" }],
        cols: [{ k: "kochen", label: "🍳 kochen" }, { k: "lesen", label: "📖 lesen" }, { k: "einkaufen", label: "🛒 einkaufen" }],
        out: {
          "ich|kochen": ["Ich habe gekocht.", "I cooked.", "ge-koch-t"], "ich|lesen": ["Ich habe ein Buch gelesen.", "I read a book.", "ge-les-en (irregular)"], "ich|einkaufen": ["Ich habe eingekauft.", "I did the shopping.", "ein-ge-kauf-t"],
          "du|kochen": ["Hast du gekocht?", "Did you cook?", "haben first, participle last"], "du|lesen": ["Hast du die Zeitung gelesen?", "Did you read the paper?"], "du|einkaufen": ["Hast du schon eingekauft?", "Have you done the shopping yet?"],
          "lisa|kochen": ["Lisa hat Suppe gekocht.", "Lisa cooked soup.", "er / sie → hat"], "lisa|lesen": ["Lisa hat einen Roman gelesen.", "Lisa read a novel."], "lisa|einkaufen": ["Lisa hat im Supermarkt eingekauft.", "Lisa shopped at the supermarket."],
          "wir|kochen": ["Wir haben zusammen gekocht.", "We cooked together."], "wir|lesen": ["Wir haben den Text gelesen.", "We read the text."], "wir|einkaufen": ["Wir haben am Samstag eingekauft.", "We did the shopping on Saturday."]
        }
      }
    },
    {
      id: "g-partizip",
      title: "Building the participle: [[ge-mach-t]] · [[ge-schrieb-en]] · [[ein-ge-kauf-t]] · [[telefonier-t]]",
      body: [
        "<b>Regular</b> verbs: [[ge]] + stem + [[t]]: [[machen]] → [[gemacht]], [[spielen]] → [[gespielt]], [[kaufen]] → [[gekauft]]. Stem ends in -t / -d? Add <b>-et</b>: [[arbeiten]] → [[gearbeitet]].",
        "<b>Irregular</b> verbs: [[ge]] + stem (often with a new vowel) + [[en]]: [[schlafen]] → [[geschlafen]], [[essen]] → [[gegessen]], [[trinken]] → [[getrunken]], [[schreiben]] → [[geschrieben]], [[lesen]] → [[gelesen]], [[sehen]] → [[gesehen]]. Learn them by heart!",
        "<b>Separable</b> verbs: the [[ge]] goes <b>between</b> prefix and verb: [[einkaufen]] → [[eingekauft]], [[aufräumen]] → [[aufgeräumt]], [[anrufen]] → [[angerufen]], [[fernsehen]] → [[ferngesehen]].",
        "<b>No ge-</b>: verbs in <b>-ieren</b> ([[telefoniert]], [[fotografiert]], [[studiert]]) and verbs starting with <b>be-, ver-, er-</b> ([[besucht]], [[bestellt]], [[vergessen]]): more in Lektion 19."
      ],
      info: [
        { type: "merge", title: "🧩 Four ways to build the Partizip II", rows: [
          { a: "ge + mach", b: "t", r: "gemacht", ex: "Ich habe Sport gemacht.", en: "regular: ge…t" },
          { a: "ge + arbeit", b: "et", r: "gearbeitet", ex: "Ich habe viel gearbeitet.", en: "stem in -t: ge…et" },
          { a: "ge + schrieb", b: "en", r: "geschrieben", ex: "Sie hat eine E-Mail geschrieben.", en: "irregular: ge…en" },
          { a: "ein + ge + kauf", b: "t", r: "eingekauft", ex: "Wir haben eingekauft.", en: "separable: ge in the middle" },
          { a: "telefonier", b: "t", r: "telefoniert", ex: "Er hat telefoniert.", en: "-ieren: no ge-" },
          { a: "besuch", b: "t", r: "besucht", ex: "Ich habe Oma besucht.", en: "be- / ver-: no ge-" }
        ] },
        { type: "compare", title: "📋 Partizip II · the four groups", cols: [
          { head: "ge…t", en: "regular", color: "#0f7b6c", pic: "✅", lines: [["gemacht", "done"], ["gespielt", "played"], ["gekocht", "cooked"], ["gearbeitet", "worked"]] },
          { head: "ge…en", en: "irregular", color: "#d0263d", pic: "⚠️", lines: [["geschlafen", "slept"], ["gegessen", "eaten"], ["getrunken", "drunk"], ["gelesen", "read"]] },
          { head: "…ge…", en: "separable", color: "#e8a317", pic: "✂️", lines: [["eingekauft", "shopped"], ["aufgeräumt", "tidied"], ["angerufen", "called"], ["ferngesehen", "watched TV"]] },
          { head: "no ge-", en: "-ieren / be- / ver-", color: "#7b4fb5", pic: "🚫", lines: [["telefoniert", "phoned"], ["fotografiert", "photographed"], ["besucht", "visited"], ["vergessen", "forgotten"]] }
        ] }
      ],
      widget: {
        type: "sort", label: "Which group? Sort the participles",
        cols: [{ k: "t", label: "ge…t", color: "#0f7b6c" }, { k: "en", label: "ge…en", color: "#d0263d" }, { k: "sep", label: "…ge…", color: "#e8a317" }, { k: "no", label: "no ge-", color: "#7b4fb5" }],
        items: [{ t: "gekauft", k: "t" }, { t: "geschlafen", k: "en" }, { t: "aufgestanden", k: "sep" }, { t: "studiert", k: "no" }, { t: "gesehen", k: "en" }, { t: "gefrühstückt", k: "t" }, { t: "abgeholt", k: "sep" }, { t: "bestellt", k: "no" }, { t: "getrunken", k: "en" }, { t: "gewohnt", k: "t" }]
      }
    },
    {
      id: "g-zeit",
      title: "Time spans: [[von … bis]] · [[ab]] · [[am Vormittag]]",
      body: [
        "[[von]] + start [[bis]] + end: [[Ich arbeite von neun bis fünf.]] · [[von Montag bis Freitag]].",
        "[[ab]] + start (open end): [[Ab acht Uhr bin ich im Büro.]] · [[Der Supermarkt ist ab sieben geöffnet.]] — [[bis]] alone = until: [[Ich bin bis Freitag in Berlin.]]",
        "Parts of the day take [[am]]: [[am Morgen]], [[am Vormittag]], [[am Mittag]], [[am Nachmittag]], [[am Abend]], but [[in der Nacht]]. As routine (= every day) add -s: [[morgens]], [[mittags]], [[abends]], [[nachts]]."
      ],
      info: [
        { type: "agenda", title: "📅 Amaka's Monday (Dialog 3) · tap a time", items: [
          { h: 7, m: 0, fr: "Um sieben ist Amaka aufgestanden.", en: "At seven Amaka got up.", pic: "⏰" },
          { h: 8, m: 0, t: "8:00–18:00", fr: "Von acht bis sechs hat sie gearbeitet.", en: "From eight to six she worked.", pic: "💼" },
          { h: 11, m: 30, fr: "Um halb zwölf hat der Chef angerufen.", en: "At half past eleven her boss called.", pic: "📞" },
          { h: 18, m: 30, fr: "Danach hat sie eingekauft.", en: "Afterwards she did the shopping.", pic: "🛒" },
          { h: 19, m: 15, fr: "Dann hat sie ihr Paket abgeholt.", en: "Then she picked up her parcel.", pic: "📦" },
          { h: 20, m: 30, fr: "Um halb neun hat sie Curry gegessen.", en: "At half past eight she ate curry.", pic: "🍛" }
        ], note: "Careful: [[aufstehen]] takes <b>sein</b> in the Perfekt ([[ist aufgestanden]]); you'll see why in Lektion 12." },
        { type: "scale", title: "🌞 Parts of the day", colors: ["#fff1c7", "#1f2a44"], items: [
          { v: 4, fr: "am Morgen", en: "early morning", pic: "🌅" }, { v: 22, fr: "am Vormittag", en: "morning", pic: "🌤️" }, { v: 40, fr: "am Mittag", en: "midday", pic: "🕛" },
          { v: 58, fr: "am Nachmittag", en: "afternoon", pic: "🌇" }, { v: 78, fr: "am Abend", en: "evening", pic: "🌆" }, { v: 96, fr: "in der Nacht", en: "at night", pic: "🌙" }
        ], ends: ["6 Uhr", "24 Uhr"] }
      ],
      widget: {
        type: "sort", label: "von … bis, ab or bis?",
        cols: [{ k: "vb", label: "von … bis (start + end)", color: "#2f6db5" }, { k: "ab", label: "ab (start only)", color: "#0f7b6c" }, { k: "bis", label: "bis (end only)", color: "#d0263d" }],
        items: [{ t: "Ich arbeite 9–17 Uhr.", k: "vb" }, { t: "Geöffnet: 7 Uhr …", k: "ab" }, { t: "Ich bin in Berlin … Freitag.", k: "bis" }, { t: "Kurs: Montag–Freitag", k: "vb" }, { t: "Rabatt: … heute!", k: "ab" }, { t: "Wir warten … 8 Uhr.", k: "bis" }]
      }
    }
  ],

  expressions: [
    { fn: "Den Tagesablauf beschreiben", fnEn: "daily routine", icon: "⏰", items: [
      ["Ich stehe um … auf.", "I get up at …", "std", true],
      ["Von … bis … arbeite ich.", "I work from … to …", "std", true],
      ["Mittags / Abends …", "At lunchtime / In the evening …", "std"],
      ["Zuerst …, dann …, danach …", "First …, then …, afterwards …", "std", true]
    ] },
    { fn: "Über Vergangenes sprechen", fnEn: "talking about the past", icon: "🕰️", items: [
      ["Was hast du gestern / am Wochenende gemacht?", "What did you do yesterday / at the weekend?", "du", true],
      ["Was haben Sie am Wochenende gemacht?", "What did you do at the weekend?", "sie"],
      ["Ich habe … gespielt / gekocht / gelesen.", "I played / cooked / read …", "std", true],
      ["Wie war dein Tag / dein Wochenende?", "How was your day / your weekend?", "du", true],
      ["Hast du schon gegessen? — Nein, noch nicht.", "Have you eaten yet? — No, not yet.", "du"]
    ] },
    { fn: "Reagieren", fnEn: "reacting", icon: "😮", items: [
      ["Super! / Toll! / Interessant!", "Great! / Interesting!", "std"],
      ["Wie langweilig!", "How boring!", "std"],
      ["So ein Stress!", "What a stressful time!", "std", true],
      ["Oh, das tut mir leid.", "Oh, I'm sorry.", "std"]
    ] }
  ],

  sounds: {
    intro: "The <b>ge-</b> of the participle is short and never stressed: [[ge<b>MACHT</b>]], [[ge<b>SCHLA</b>fen]]. In separable participles the <b>prefix</b> keeps the stress: [[<b>EIN</b>gekauft]], [[<b>AUF</b>geräumt]].",
    letters: [
      { l: "ge-", name: "[gə] · gemacht", tip: "A quick, weak ‘guh’, then stress on the stem: [[gemacht]], [[gespielt]], [[gelesen]], [[getrunken]].", ex: ["gemacht", "gespielt", "gelesen", "getrunken"] },
      { l: "-t / -et", name: "final t", tip: "Say the final t clearly: it tells you it's a participle: [[gekauft]], [[gearbeitet]], [[telefoniert]].", ex: ["gekauft", "gearbeitet", "telefoniert", "besucht"] },
      { l: "Prefix first", name: "EINgekauft", tip: "Separable: stress the prefix: [[eingekauft]], [[aufgeräumt]], [[angerufen]], [[ferngesehen]].", ex: ["eingekauft", "aufgeräumt", "angerufen", "ferngesehen"] }
    ],
    pairs: [
      { a: ["Ich kaufe ein.", "I'm shopping."], b: ["Ich habe eingekauft.", "I did the shopping."], note: "present / Perfekt" },
      { a: ["gelesen", "read"], b: ["gelegen", "lain"], note: "s / g" },
      { a: ["Er hat gegessen.", "He has eaten."], b: ["Er hat vergessen.", "He has forgotten."], note: "ge- / ver-" },
      { a: ["am Abend", "in the evening"], b: ["abends", "evenings"], note: "once / every day" },
      { a: ["von acht bis neun", "from 8 to 9"], b: ["ab acht", "from 8 on"], note: "span / start" }
    ]
  },
  classify: {
    label: "👂 jetzt oder gestern?", q: "Listen: is it the present (jetzt) or the past (Perfekt)?",
    options: ["⏺️ jetzt · Präsens", "⏮️ gestern · Perfekt"],
    items: [{ say: "Ich koche Nudeln.", a: 0 }, { say: "Ich habe Nudeln gekocht.", a: 1 }, { say: "Wir haben Fußball gespielt.", a: 1 }, { say: "Wir spielen Fußball.", a: 0 }, { say: "Er kauft ein.", a: 0 }, { say: "Er hat eingekauft.", a: 1 }, { say: "Hast du gut geschlafen?", a: 1 }, { say: "Schläfst du schon?", a: 0 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Tomás steht um halb sechs auf.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Wann arbeitet Tomás?", options: ["von sieben bis drei", "von neun bis fünf", "ab drei Uhr"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Jonas hat am Samstag Volleyball gespielt.", ok: false, explain: "Lisa hat Volleyball gespielt. Jonas hat geschlafen und aufgeräumt." },
    { type: "mcq", tag: "Dialog 2", q: "Was hat Jonas am Sonntag gemacht?", options: ["Er hat seine Eltern besucht.", "Er hat Pizza bestellt.", "Er hat gekocht."], answer: 0 },
    { type: "tf", tag: "Dialog 3", s: "Amaka hat schon gegessen.", ok: false, explain: "« Nein, noch nicht. »" },
    { type: "tf", tag: "Dialog 4", s: "Malte hat Tickets für nächsten Monat gekauft.", ok: false, explain: "Alles ist ausverkauft." },
    { type: "mcq", tag: "Dialog 5", q: "Was hat Tomás vergessen?", options: ["sein Heft", "die E-Mail", "den Text"], answer: 0 },
    { type: "fill", tag: "Perfekt", sentence: "Ich ___ gestern lange geschlafen.", options: ["habe", "hat", "bin"], answer: 0 },
    { type: "fill", tag: "Perfekt", sentence: "Was ___ du am Wochenende gemacht?", options: ["hast", "habt", "hat"], answer: 0 },
    { type: "fill", tag: "Perfekt", sentence: "Wir haben Pizza ___.", options: ["gegessen", "geesst", "essen"], answer: 0 },
    { type: "fill", tag: "Partizip", sentence: "Lisa hat eine E-Mail ___.", options: ["geschrieben", "geschreibt", "schreibt"], answer: 0 },
    { type: "fill", tag: "Partizip", sentence: "Hast du schon ___?", options: ["eingekauft", "geeinkauft", "einkaufen"], answer: 0 },
    { type: "fill", tag: "Partizip", sentence: "Ich habe mit meiner Mutter ___.", options: ["telefoniert", "getelefoniert", "telefonieren"], answer: 0 },
    { type: "fill", tag: "Partizip", sentence: "Sie hat von neun bis fünf ___.", options: ["gearbeitet", "gearbeitt", "arbeitet"], answer: 0 },
    { type: "fill", tag: "Zeit", sentence: "Ich arbeite ___ Montag bis Freitag.", options: ["von", "ab", "am"], answer: 0 },
    { type: "fill", tag: "Zeit", sentence: "___ acht Uhr bin ich im Büro.", options: ["Ab", "Bis", "Von"], answer: 0 },
    { type: "fill", tag: "Zeit", sentence: "Wir essen ___ Abend.", options: ["am", "im", "um"], answer: 0 },
    { type: "type", tag: "Partizip", q: "trinken → hat …", answers: ["getrunken"] },
    { type: "type", tag: "Partizip", q: "aufräumen → hat …", answers: ["aufgeräumt"] },
    { type: "type", tag: "Perfekt", q: "Put in the Perfekt: Ich spiele Tennis.", answers: ["Ich habe Tennis gespielt."] },
    { type: "reply", tag: "Reagieren", prompt: "Wie war dein Wochenende?", options: ["Super! Ich habe Freunde besucht.", "Ich besuche Freunde gestern.", "Am Wochenende."], answer: 0 },
    { type: "reply", tag: "Reagieren", prompt: "Ich habe von sieben bis acht Uhr abends gearbeitet!", options: ["So ein Stress!", "Wie langweilig!", "Guten Appetit!"], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "Yesterday I visited my parents.", words: ["Gestern", "habe", "ich", "meine", "Eltern", "besucht."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "Did you do your homework?", words: ["Hast", "du", "die", "Hausaufgaben", "gemacht?"] },
    { type: "mcq", tag: "Wortschatz", q: "Was passt nicht?", options: ["der Kalender", "der Vormittag", "der Nachmittag", "der Abend"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What did the person do on Saturday?", say: "Am Samstag habe ich meine Wohnung aufgeräumt und am Sonntag habe ich gelesen.", options: ["tidied the flat", "read", "visited friends"], answer: 0 },
    { type: "listen", tag: "Hören", q: "When does the person work?", say: "Ich arbeite von Dienstag bis Samstag, immer ab zehn Uhr.", options: ["Tue–Sat, from 10", "Mon–Fri, from 10", "Tue–Sat, until 10"], answer: 0 }
  ],

  roleplays: [
    { title: "☕ Montagmorgen", brief: "Monday morning at work. A colleague asks about your weekend.", memo: ["Ich habe … gemacht / gespielt / gekocht.", "am Samstag / am Sonntag", "Und du?"], partner: "f1", you: "m3",
      turns: [
        { them: "Morgen! Wie war dein Wochenende?", themEn: "Morning! How was your weekend?", hint: "It was great.", you: "Super, danke!", youEn: "Great, thanks!" },
        { them: "Was hast du gemacht?", themEn: "What did you do?", hint: "On Saturday you played football.", you: "Am Samstag habe ich Fußball gespielt.", youEn: "On Saturday I played football." },
        { them: "Und am Sonntag?", themEn: "And on Sunday?", hint: "You slept late and then cooked.", you: "Am Sonntag habe ich lange geschlafen und dann gekocht.", youEn: "On Sunday I slept late and then cooked." },
        { them: "Schön! Ich habe nur gearbeitet.", themEn: "Nice! I only worked.", hint: "React: what a stressful time!", you: "Oh, so ein Stress!", youEn: "Oh, how stressful!" }
      ] },
    { title: "📅 Wie sieht dein Tag aus?", brief: "A new friend asks about your daily routine.", memo: ["Ich stehe um … auf.", "von … bis …", "abends …"], partner: "f2", you: "f4",
      turns: [
        { them: "Wann stehst du auf?", themEn: "When do you get up?", hint: "At half past six.", you: "Ich stehe um halb sieben auf.", youEn: "I get up at half past six." },
        { them: "Und wann arbeitest du?", themEn: "And when do you work?", hint: "From 8 to 4.", you: "Ich arbeite von acht bis vier.", youEn: "I work from eight to four." },
        { them: "Was machst du abends?", themEn: "What do you do in the evening?", hint: "You cook and watch TV.", you: "Abends koche ich und sehe fern.", youEn: "In the evenings I cook and watch TV." }
      ] }
  ],

  projekte: [
    { title: "Projekt · Ein Tag in meinem Leben", intro: "Make an illustrated timeline of yesterday: what you did, from getting up to going to bed.",
      steps: [["Vorbereitung", ["Write down 6–8 activities from yesterday with times.", "Find or draw a small picture for each."]], ["Durchführung", ["Write a sentence in the Perfekt for each: [[Um acht habe ich gefrühstückt.]]", "Use [[zuerst]], [[dann]], [[danach]], [[später]] to link them."]], ["Präsentation", ["Show your timeline. The others ask questions: [[Was hast du zu Mittag gegessen?]]", "Compare: who got up earliest? Who worked longest?"]]],
      phrases: ["Zuerst habe ich …", "Dann habe ich …", "Von … bis … habe ich …", "Abends habe ich …"],
      model: { type: "sms", title: "✉️ Yuki's e-mail to a friend · tap a line", with: "E-Mail an Mio", msgs: [
        { t: "Liebe Mio, wie geht's dir? Mein Wochenende war toll!", en: "Dear Mio, how are you? My weekend was great!" },
        { t: "Am Samstag habe ich lange geschlafen. Dann habe ich mit Amaka eingekauft.", en: "On Saturday I slept late. Then I went shopping with Amaka." },
        { t: "Abends haben wir Freunde eingeladen und zusammen gekocht.", en: "In the evening we invited friends and cooked together." },
        { t: "Am Sonntag habe ich für den Kurs gelernt und ein Buch gelesen. Und du? Was hast du gemacht?", en: "On Sunday I studied for the course and read a book. And you? What did you do?" },
        { t: "Liebe Grüße, Yuki", en: "Love, Yuki" }
      ] } }
  ],
  pruefung: {
    skill: "Schreiben, Teil 2", title: "Goethe A1 writing part 2: a short message",
    about: "In <b>Schreiben Teil 2</b> you write a short <b>message or e-mail</b> (about 30 words) to a friend or a person. There are <b>three points</b> you must cover. Use a greeting and a closing!",
    tips: ["Write about each of the three points, one or two sentences each.", "Opening: [[Liebe Mio,]] / [[Lieber Tim,]] · [[Hallo Tim,]]. Closing: [[Viele Grüße]] / [[Liebe Grüße]] + your name.", "Check the verb in position 2 and the Perfekt participle at the end."],
    docs: [{ type: "card", style: "label", caption: "📝 The task", title: "AUFGABE", sub: "Your friend Tim couldn't come to your party on Saturday. Write to him.", rows: [["1", "Was haben Sie gemacht?"], ["2", "Wer war da?"], ["3", "Nächste Party: wann?"]], foot: "about 30 words" }],
    items: [
      { type: "mcq", q: "Which opening is correct for Tim?", options: ["Lieber Tim,", "Liebe Tim,", "Sehr geehrter Tim,"], answer: 0 },
      { type: "mcq", q: "Point 1:", options: ["Wir haben getanzt und viel gegessen.", "Wir tanzen und essen viel morgen.", "Wir haben getanzt gegessen."], answer: 0 },
      { type: "mcq", q: "Point 2:", options: ["Lisa, Emre und Yuki waren da.", "Lisa, Emre und Yuki haben da.", "Da war Lisa, Emre, Yuki gemacht."], answer: 0 },
      { type: "mcq", q: "Point 3:", options: ["Die nächste Party ist im Mai. Kommst du?", "Die nächste Party habe ich gemacht.", "Party nächste Mai kommen?"], answer: 0 },
      { type: "mcq", q: "Closing:", options: ["Viele Grüße, Amaka", "Hochachtungsvoll, Amaka", "Tschüs Amaka viele"], answer: 0 }
    ]
  },
  spiel: {
    title: "Partizip-Jagd · find the right participle",
    intro: "Choose the correct Partizip II.",
    items: [
      { type: "mcq", q: "schlafen →", options: ["geschlafen", "geschlaft", "geschläft"], answer: 0 },
      { type: "mcq", q: "kaufen →", options: ["gekauft", "gekaufen", "kauft"], answer: 0 },
      { type: "mcq", q: "fernsehen →", options: ["ferngesehen", "gefernsehen", "ferngeseht"], answer: 0 },
      { type: "mcq", q: "studieren →", options: ["studiert", "gestudiert", "gestudieren"], answer: 0 },
      { type: "mcq", q: "trinken →", options: ["getrunken", "getrinkt", "getrankt"], answer: 0 },
      { type: "mcq", q: "besuchen →", options: ["besucht", "gebesucht", "besuchen"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "bars", title: "📊 A typical working day (illustrative)", unit: " h", items: [
      { fr: "schlafen", en: "sleep", v: 7.5, pic: "😴" }, { fr: "arbeiten", en: "work", v: 8, pic: "💼" }, { fr: "Freizeit", en: "free time", v: 4, pic: "🎮" },
      { fr: "Haushalt", en: "housework", v: 2, pic: "🧹" }, { fr: "essen", en: "eating", v: 1.5, pic: "🍽️" }, { fr: "unterwegs", en: "commuting", v: 1, pic: "🚋" }
    ], source: "Rounded, illustrative figures for a full-time worker; not official statistics.", note: "Talk about yours: [[Ich schlafe sieben Stunden.]]" }
  ],
  culture: [
    { icon: "⏰", kind: "Landeskunde", t: "Früh aufstehen", d: "Many people in Germany start work early (7 or 8 a.m.) and finish around 4 or 5 p.m. Shops usually open between 8 and 10 a.m. Schools often start at 8 a.m.!" },
    { icon: "🍞", kind: "Landeskunde", t: "Feierabend", d: "<b>Feierabend</b> is the time after work, and a sacred word in German! [[Schönen Feierabend!]] is what colleagues say when they leave. Many people avoid work e-mails in the evening." },
    { icon: "🗓️", kind: "Übrigens", t: "Der Kalender", d: "Germans love planning: diaries and shared calendars are full of <b>Termine</b> weeks in advance, even for meeting friends. Spontaneous visits are less common than in many other countries." },
    { icon: "🇦🇹", kind: "D-A-CH", t: "Jause & Znüni", d: "In Austria, a mid-morning snack is a <b>Jause</b>; in Switzerland it's the <b>Znüni</b> (at 9 o'clock, <i>zu neun</i>) and in the afternoon the <b>Zvieri</b> (at 4)." },
    { icon: "🙃", kind: "Klischee?", t: "« Germans only work. »", d: "Germans actually work fewer hours per year than people in most other countries, with 25–30 days of paid holiday. Free time and <b>Feierabend</b> are taken very seriously." }
  ],
  tips: [
    { icon: "🧱", t: "Perfekt = bracket", d: "[[habe]] in position 2, participle at the very end: [[Ich habe gestern Pizza gegessen.]]" },
    { icon: "📒", t: "Learn three forms", d: "Learn verbs with their participle: [[schreiben – geschrieben]], [[lesen – gelesen]], [[trinken – getrunken]]." },
    { icon: "🚫", t: "No ge- with -ieren", d: "[[telefoniert]], [[fotografiert]], [[studiert]]: no ge-!" }
  ],
  mistakes: [
    ["Ich habe gemacht Sport.", "Ich habe Sport gemacht.", "participle at the end"],
    ["Ich gemacht habe Sport.", "Ich habe Sport gemacht.", "haben in position 2"],
    ["Er hat geesst.", "Er hat gegessen.", "irregular: gegessen"],
    ["Ich habe geeinkauft.", "Ich habe eingekauft.", "ge- in the middle"],
    ["Ich habe getelefoniert.", "Ich habe telefoniert.", "-ieren: no ge-"],
    ["Ich habe gebesucht meine Oma.", "Ich habe meine Oma besucht.", "be-: no ge-"],
    ["Ich arbeite von 9 Uhr zu 17 Uhr.", "Ich arbeite von 9 bis 17 Uhr.", "von … bis"],
    ["am Nacht", "in der Nacht", "die Nacht → in der"]
  ]
});
