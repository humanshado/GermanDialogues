// Lektion 20 · Räum bitte dein Zimmer auf! (Menschen A1, Modul 7, book pp. 111–114: Im Haushalt)
// Topic: housework · requests and instructions at home · a diary entry · an e-mail
// Grammar: the imperative with du and ihr · personal pronouns in the Akkusativ (mich, dich, ihn …)
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l20", rubrique: 7, num: 20,
  title: "Please tidy your room!",
  titleFr: "Räum bitte dein Zimmer auf!",
  pages: "Book pp. 111–114 · Im Haushalt",
  opener: { fr: "Selin, räum bitte dein Zimmer auf! — Ja, Mama, gleich! — Nicht gleich, sofort!", en: "Selin, please tidy your room! — Yes, Mum, in a minute! — Not in a minute, right now!" },
  hero: { scene: "appartement", people: { "Frau Kaya": "f5", "Selin": "k2" } },
  situations: [
    ["🧹", "Hausarbeit", "housework: [[aufräumen]], [[putzen]], [[staubsaugen]], [[spülen]], [[Wäsche waschen]], [[den Müll rausbringen]]"],
    ["🙏", "Bitten", "requests: [[Kannst du bitte …?]] · [[Hilf mir bitte!]] · [[Würdest du …?]]"],
    ["👆", "Aufforderungen", "instructions: [[Komm sofort runter!]] · [[Macht bitte das Fenster zu!]]"],
    ["📋", "Der Putzplan", "the cleaning rota in a shared flat"],
    ["🧩", "Pronomen", "[[Ich rufe dich an.]] · [[Kannst du ihn bitte holen?]] · [[Ich mache es gleich.]]"]
  ],
  goals: [
    "Name household chores: [[Wäsche waschen]], [[bügeln]], [[kochen]], [[einkaufen]], [[den Tisch decken]], [[die Blumen gießen]]…",
    "Ask, tell and remind people at home: [[Räum bitte auf!]] · [[Vergiss den Müll nicht!]]",
    "Form the imperative for [[du]] ([[Komm!]], [[Hilf mir!]], [[Räum auf!]]) and [[ihr]] ([[Kommt!]], [[Helft mir!]], [[Räumt auf!]])",
    "Make requests polite or urgent with [[bitte]], [[mal]], [[doch]], [[sofort]], [[endlich]]",
    "Use the Akkusativ pronouns [[mich]], [[dich]], [[ihn]], [[sie]], [[es]], [[uns]], [[euch]], [[sie]], [[Sie]] to avoid repeating nouns",
    "Read a diary entry and write a short e-mail about chores"
  ],
  glance: [
    ["🗣️", "Kommunikation", "requests and instructions · reacting · agreeing on chores"],
    ["🧩", "Grammatik", "Imperativ (du / ihr) · Personalpronomen im Akkusativ"],
    ["🗂️", "Wortschatz", "housework · household objects"],
    ["🔊", "Aussprache", "friendly vs strict requests · the -t of ihr-imperatives"],
    ["⭐", "The phrase to learn first", "[[Kannst du mir bitte helfen? — Klar, mache ich!]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "Tidy your room!", titleFr: "Bei Familie Kaya · Räum bitte auf!",
      note: "Saturday morning at Frau Kaya's. Listen to the du-imperative: [[Räum auf!]] · [[Komm!]] · [[Mach … aus!]]",
      scene: "appartement", people: { "Frau Kaya": "f5", "Selin": "k2" },
      lines: [
        ["Frau Kaya", "Selin! Oma kommt heute Nachmittag. Räum bitte dein Zimmer auf!", "Selin! Grandma's coming this afternoon. Please tidy your room!"],
        ["Selin", "Ja, gleich. Ich spiele gerade.", "Yes, in a minute. I'm playing right now."],
        ["Frau Kaya", "Nicht gleich, sofort! Und mach bitte den Computer aus.", "Not in a minute, right now! And please switch the computer off."],
        ["Selin", "Ach Mama! Muss ich auch staubsaugen?", "Oh Mum! Do I have to hoover too?"],
        ["Frau Kaya", "Nein, das mache ich. Aber bring bitte den Müll raus und gieß die Blumen.", "No, I'll do that. But please take the rubbish out and water the flowers."],
        ["Selin", "Okay, okay. Und dann darf ich wieder spielen?", "OK, OK. And then can I play again?"],
        ["Frau Kaya", "Dann hilf mir in der Küche. Wir backen zusammen einen Kuchen für Oma!", "Then help me in the kitchen. We're baking a cake for Grandma together!"]
      ],
      glossary: [["aufräumen", "to tidy up"], ["gleich ↔ sofort", "in a minute ↔ right now"], ["ausmachen", "to switch off"], ["staubsaugen", "to hoover"], ["den Müll rausbringen", "to take the rubbish out"], ["die Blumen gießen", "to water the flowers"]]
    },
    {
      id: "d2", n: 2, title: "The cleaning rota", titleFr: "In der WG · Der Putzplan",
      note: "Tomás's flatmates have a meeting about the kitchen. Listen to the ihr-imperative: [[Macht …!]] · [[Spült …!]] · [[Vergesst … nicht!]]",
      scene: "appartement", people: { "Tomás": "m1", "Jana": "f3", "Paul": "m5" },
      lines: [
        ["Jana", "Leute, so geht das nicht! Die Küche ist total schmutzig. Wer war diese Woche dran?", "Guys, this can't go on! The kitchen is totally dirty. Whose turn was it this week?"],
        ["Paul", "Tomás und ich. Aber Tomás war krank.", "Tomás and me. But Tomás was ill."],
        ["Jana", "Dann macht es jetzt bitte zusammen! Spült das Geschirr und putzt den Herd.", "Then please do it together now! Wash the dishes and clean the cooker."],
        ["Tomás", "Okay, okay. Und wer bringt den Müll raus? Ich bringe ihn nicht schon wieder raus!", "OK, OK. And who's taking the rubbish out? I'm not taking it out again!"],
        ["Jana", "Den bringe ich raus. Aber vergesst bitte den Putzplan nicht! Er hängt am Kühlschrank.", "I'll take it out. But please don't forget the cleaning rota! It's on the fridge."],
        ["Paul", "Ja, wir lesen ihn jeden Tag. Versprochen!", "Yes, we'll read it every day. Promise!"]
      ],
      glossary: [["Wer ist dran?", "Whose turn is it?"], ["schmutzig ↔ sauber", "dirty ↔ clean"], ["das Geschirr spülen", "to do the washing-up"], ["putzen", "to clean"], ["der Putzplan", "the cleaning rota"], ["Versprochen!", "Promise!"]]
    },
    {
      id: "d3", n: 3, title: "Can you help me?", titleFr: "Bei Amaka · Kannst du mir mal helfen?",
      note: "Amaka is preparing her housewarming party. Listen to polite requests and to Akkusativ pronouns: [[ihn]], [[sie]], [[es]].",
      scene: "appartement", people: { "Amaka": "f4", "Malte": "m2" },
      lines: [
        ["Amaka", "Malte, kannst du mir mal helfen? Der Tisch ist so schwer.", "Malte, can you give me a hand? The table's so heavy."],
        ["Malte", "Klar. Wohin soll ich ihn stellen?", "Sure. Where shall I put it?"],
        ["Amaka", "Stell ihn bitte ans Fenster. Und die Lampe? Kannst du sie anmachen? Sie funktioniert nicht.", "Please put it by the window. And the lamp? Can you switch it on? It's not working."],
        ["Malte", "Hm … Ah, der Stecker! So, jetzt geht sie.", "Hm … Ah, the plug! There, now it works."],
        ["Amaka", "Super, danke! Und das Geschirr? Hast du es schon gespült?", "Great, thanks! And the dishes? Have you washed them yet?"],
        ["Malte", "Noch nicht. Ich mache es gleich. Aber zuerst brauche ich einen Kaffee!", "Not yet. I'll do it in a minute. But first I need a coffee!"]
      ],
      glossary: [["Kannst du mir mal helfen?", "Can you give me a hand?"], ["stellen", "to put (upright)"], ["anmachen ↔ ausmachen", "to switch on ↔ off"], ["der Stecker", "the plug"], ["das Geschirr", "the dishes"], ["noch nicht", "not yet"]]
    },
    {
      id: "d4", n: 4, title: "Selin's diary", titleFr: "Selins Tagebuch · Immer muss ich helfen!",
      note: "Selin reads her diary entry to Yuki. Listen to the Perfekt and to [[mich]] / [[mir]].",
      scene: "jardin", people: { "Selin": "k2", "Yuki": "f2" },
      lines: [
        ["Selin", "Soll ich dir mein Tagebuch vorlesen? ‚Liebes Tagebuch, heute war ein schrecklicher Tag.'", "Shall I read you my diary? ‘Dear diary, today was a terrible day.’"],
        ["Yuki", "Oh nein! Warum denn?", "Oh no! Why?"],
        ["Selin", "‚Mama hat mich um acht geweckt. Am Samstag! Dann musste ich mein Zimmer aufräumen, die Blumen gießen und den Müll rausbringen.'", "‘Mum woke me at eight. On a Saturday! Then I had to tidy my room, water the flowers and take the rubbish out.’"],
        ["Yuki", "Das klingt nach viel Arbeit.", "That sounds like a lot of work."],
        ["Selin", "‚Aber dann haben wir einen Kuchen gebacken, und Oma hat mich gelobt. Sie hat gesagt: Selin, du bist super! Der Tag war doch ganz okay.'", "‘But then we baked a cake, and Grandma praised me. She said: Selin, you're great! The day was quite OK after all.’"],
        ["Yuki", "Siehst du? Ende gut, alles gut!", "You see? All's well that ends well!"]
      ],
      glossary: [["das Tagebuch", "the diary"], ["vorlesen", "to read aloud"], ["schrecklich", "terrible"], ["wecken", "to wake (someone)"], ["loben", "to praise"], ["Ende gut, alles gut!", "All's well that ends well!"]]
    },
    {
      id: "d5", n: 5, title: "Who's doing what?", titleFr: "Bei Lisa · Wer macht was?",
      note: "Lisa and her boyfriend Ben share the housework. Listen to suggestions and to [[ihn]] / [[sie]] / [[es]] referring to things.",
      scene: "appartement", people: { "Lisa": "f1", "Ben": "m7" },
      lines: [
        ["Ben", "Was machen wir heute? Die Wohnung ist ein Chaos.", "What are we doing today? The flat is chaos."],
        ["Lisa", "Lass uns die Arbeit teilen. Ich putze das Bad und du saugst Staub. Okay?", "Let's split the work. I'll clean the bathroom and you hoover. OK?"],
        ["Ben", "Einverstanden. Und die Wäsche? Wer wäscht sie?", "Agreed. And the laundry? Who's washing it?"],
        ["Lisa", "Die Wäsche wasche ich. Aber du bügelst die Hemden. Ich bügle sie nicht!", "I'll do the washing. But you're ironing the shirts. I'm not ironing them!"],
        ["Ben", "Na gut. Und das Abendessen? Kochst du es?", "All right. And dinner? Are you cooking it?"],
        ["Lisa", "Nein, heute kochst du! Ich habe es gestern gekocht.", "No, today you cook! I cooked it yesterday."]
      ],
      glossary: [["Lass uns …", "Let's …"], ["teilen", "to share, split"], ["Einverstanden.", "Agreed."], ["die Wäsche waschen", "to do the laundry"], ["bügeln", "to iron"], ["das Hemd", "the shirt"]]
    }
  ],

  vocab: [
    { t: "der Haushalt", pl: "die Haushalte", g: "m", en: "the household, housework", pic: "🏠", cat: "Hausarbeit" },
    { t: "aufräumen", en: "to tidy up", pic: "🧸", cat: "Hausarbeit" },
    { t: "putzen", en: "to clean", pic: "🧽", cat: "Hausarbeit" },
    { t: "staubsaugen", en: "to hoover, vacuum", pic: "🌀", cat: "Hausarbeit", note: "[[ich sauge Staub]] or [[ich staubsauge]]" },
    { t: "spülen", en: "to wash up", pic: "🍽️", cat: "Hausarbeit", note: "also [[abwaschen]]" },
    { t: "Wäsche waschen", en: "to do the laundry", pic: "🧺", cat: "Hausarbeit", note: "[[du wäschst]], [[er wäscht]]" },
    { t: "bügeln", en: "to iron", pic: "👔", cat: "Hausarbeit" },
    { t: "den Tisch decken", en: "to set the table", pic: "🍴", cat: "Hausarbeit" },
    { t: "den Müll rausbringen", en: "to take the rubbish out", pic: "🗑️", cat: "Hausarbeit" },
    { t: "die Blumen gießen", en: "to water the flowers", pic: "🌻", cat: "Hausarbeit" },
    { t: "backen", en: "to bake", pic: "🎂", cat: "Hausarbeit" },
    { t: "wecken", en: "to wake (someone) up", pic: "⏰", cat: "Hausarbeit" },
    { t: "das Geschirr", g: "n", en: "the dishes, crockery", pic: "🥣", cat: "Im Haushalt" },
    { t: "die Wäsche", g: "f", en: "the laundry", pic: "👕", cat: "Im Haushalt" },
    { t: "der Müll", g: "m", en: "the rubbish", pic: "🗑️", cat: "Im Haushalt" },
    { t: "die Waschmaschine", pl: "die Waschmaschinen", g: "f", en: "the washing machine", pic: "🫧", cat: "Im Haushalt" },
    { t: "der Staubsauger", pl: "die Staubsauger", g: "m", en: "the vacuum cleaner", pic: "🧹", cat: "Im Haushalt" },
    { t: "der Kühlschrank", pl: "die Kühlschränke", g: "m", en: "the fridge", pic: "🧊", cat: "Im Haushalt" },
    { t: "der Herd", pl: "die Herde", g: "m", en: "the cooker", pic: "🍳", cat: "Im Haushalt" },
    { t: "die Spülmaschine", pl: "die Spülmaschinen", g: "f", en: "the dishwasher", pic: "🚿", cat: "Im Haushalt" },
    { t: "das Bügeleisen", pl: "die Bügeleisen", g: "n", en: "the iron", pic: "🔥", cat: "Im Haushalt" },
    { t: "die Blume", pl: "die Blumen", g: "f", en: "the flower", pic: "🌷", cat: "Im Haushalt" },
    { t: "das Hemd", pl: "die Hemden", g: "n", en: "the shirt", pic: "👔", cat: "Im Haushalt" },
    { t: "der Putzplan", pl: "die Putzpläne", g: "m", en: "the cleaning rota", pic: "📋", cat: "Im Haushalt" },
    { t: "das Tagebuch", pl: "die Tagebücher", g: "n", en: "the diary", pic: "📔", cat: "Im Haushalt" },
    { t: "anmachen", en: "to switch on", pic: "💡", cat: "Verben", note: "↔ [[ausmachen]]" },
    { t: "ausmachen", en: "to switch off", pic: "🔌", cat: "Verben" },
    { t: "stellen", en: "to put (upright)", pic: "📥", cat: "Verben" },
    { t: "vergessen", en: "to forget", pic: "🤦", cat: "Verben", note: "[[Vergiss das nicht!]] (e → i)" },
    { t: "loben", en: "to praise", pic: "👏", cat: "Verben" },
    { t: "teilen", en: "to share, split", pic: "➗", cat: "Verben" },
    { t: "sofort", en: "immediately, right now", pic: "⚡", cat: "Wörter" },
    { t: "gleich", en: "in a minute", pic: "⏲️", cat: "Wörter" },
    { t: "endlich", en: "finally, at last", pic: "😤", cat: "Wörter" },
    { t: "schmutzig", en: "dirty", pic: "🦠", cat: "Wörter" },
    { t: "Einverstanden.", en: "Agreed. OK.", pic: "🤝", cat: "Wörter" }
  ],

  grammar: [
    {
      id: "g-imp-du-ihr",
      title: "The imperative with [[du]] and [[ihr]]: [[Räum auf!]] · [[Räumt auf!]]",
      body: [
        "<b>du</b>: take the du-form and drop <b>-st</b> (and the [[du]]): [[du kommst]] → [[Komm!]] · [[du machst]] → [[Mach!]] · [[du räumst auf]] → [[Räum auf!]] Verbs with e → i keep the i: [[du hilfst]] → [[Hilf!]] · [[du isst]] → [[Iss!]] · [[du nimmst]] → [[Nimm!]] · [[du vergisst]] → [[Vergiss!]] But a → ä loses the umlaut: [[du fährst]] → [[Fahr!]] · [[du schläfst]] → [[Schlaf!]]",
        "<b>ihr</b>: simply the ihr-form without [[ihr]]: [[ihr kommt]] → [[Kommt!]] · [[ihr helft]] → [[Helft!]] · [[ihr räumt auf]] → [[Räumt auf!]]",
        "<b>Sie</b> (L18): [[Kommen Sie!]] And [[sein]]: [[Sei leise!]] · [[Seid leise!]] · [[Seien Sie leise!]]. Separable verbs: prefix at the end in all three: [[Mach das Licht aus!]]"
      ],
      info: [
        { type: "compare", title: "👆 Three imperatives · du · ihr · Sie", cols: [
          { head: "du", en: "drop -st", color: "#e8a317", pic: "👦", lines: [["Komm!", "Come!"], ["Räum auf!", "Tidy up!"], ["Hilf mir!", "Help me!"], ["Fahr langsam!", "Drive slowly!"], ["Sei leise!", "Be quiet!"]] },
          { head: "ihr", en: "ihr-form", color: "#2f9c8a", pic: "👫", lines: [["Kommt!", "Come!"], ["Räumt auf!", "Tidy up!"], ["Helft mir!", "Help me!"], ["Fahrt langsam!", "Drive slowly!"], ["Seid leise!", "Be quiet!"]] },
          { head: "Sie", en: "verb + Sie", color: "#2f6db5", pic: "🧑‍💼", lines: [["Kommen Sie!", "Come!"], ["Räumen Sie auf!", "Tidy up!"], ["Helfen Sie mir!", "Help me!"], ["Fahren Sie langsam!", "Drive slowly!"], ["Seien Sie leise!", "Be quiet!"]] }
        ] },
        { type: "merge", title: "✂️ du-imperative: du-form − st", rows: [
          { a: "du machst", b: "− st", r: "Mach!", ex: "Mach bitte das Fenster zu!", en: "close the window" },
          { a: "du räumst auf", b: "− st", r: "Räum auf!", ex: "Räum dein Zimmer auf!", en: "tidy your room" },
          { a: "du hilfst", b: "− st", r: "Hilf!", ex: "Hilf mir bitte!", en: "help me (e → i stays)" },
          { a: "du isst", b: "− st", r: "Iss!", ex: "Iss dein Gemüse!", en: "eat your vegetables" },
          { a: "du fährst", b: "− st, ä → a", r: "Fahr!", ex: "Fahr nicht so schnell!", en: "don't drive so fast" }
        ], note: "Verbs in -t / -d often keep an -e: [[Warte!]] · [[Arbeite nicht so viel!]]" }
      ],
      widget: {
        type: "combo", label: "Give instructions · pick who and what",
        rows: [{ k: "du", label: "👦 du" }, { k: "ihr", label: "👫 ihr" }, { k: "sie", label: "🧑‍💼 Sie" }],
        cols: [{ k: "auf", label: "🧸 aufräumen" }, { k: "helfen", label: "🤝 mir helfen" }, { k: "muell", label: "🗑️ den Müll rausbringen" }, { k: "vergessen", label: "🤦 nicht vergessen" }],
        out: {
          "du|auf": ["Räum bitte auf!", "Please tidy up!", "du räumst auf → <b>Räum … auf!</b>"], "du|helfen": ["Hilf mir bitte!", "Please help me!", "e → i stays: <b>Hilf!</b>"], "du|muell": ["Bring bitte den Müll raus!", "Please take the rubbish out!"], "du|vergessen": ["Vergiss das nicht!", "Don't forget that!", "<b>Vergiss!</b>"],
          "ihr|auf": ["Räumt bitte auf!", "Please tidy up!", "ihr räumt auf → <b>Räumt … auf!</b>"], "ihr|helfen": ["Helft mir bitte!", "Please help me!"], "ihr|muell": ["Bringt bitte den Müll raus!", "Please take the rubbish out!"], "ihr|vergessen": ["Vergesst das nicht!", "Don't forget that!"],
          "sie|auf": ["Räumen Sie bitte auf!", "Please tidy up!"], "sie|helfen": ["Helfen Sie mir bitte!", "Please help me!"], "sie|muell": ["Bringen Sie bitte den Müll raus!", "Please take the rubbish out!"], "sie|vergessen": ["Vergessen Sie das nicht!", "Don't forget that!"]
        }
      }
    },
    {
      id: "g-bitten",
      title: "Polite or urgent? [[bitte]], [[mal]], [[doch]] · [[sofort]], [[endlich]]",
      body: [
        "The imperative can sound rude. Soften it: [[bitte]] (please), [[mal]] (just), [[doch]] (why don't you): [[Mach bitte mal das Fenster zu.]] · [[Komm doch mit!]]",
        "Even more polite: a question: [[Kannst du bitte das Fenster zumachen?]] · [[Könntest du mir helfen?]] · [[Würdest du bitte …?]]",
        "Make it urgent or impatient: [[sofort]] (right now), [[endlich]] (at last!), [[jetzt]]: [[Räum jetzt endlich dein Zimmer auf!]] React: [[Ja, gleich!]] · [[Mache ich!]] · [[Klar, kein Problem.]] · [[Okay, okay!]]"
      ],
      info: [
        { type: "scale", title: "🌡️ From very polite to very strict", colors: ["#1f8a4c", "#d0263d"], items: [
          { v: 4, fr: "Könntest du bitte aufräumen?", en: "Could you tidy up, please?", pic: "😇" }, { v: 26, fr: "Kannst du bitte aufräumen?", en: "Can you tidy up, please?", pic: "🙂" },
          { v: 50, fr: "Räum bitte mal auf!", en: "Just tidy up, please!", pic: "😐" }, { v: 74, fr: "Räum sofort auf!", en: "Tidy up right now!", pic: "😠" }, { v: 96, fr: "Räum jetzt endlich auf!", en: "Tidy up now, for heaven's sake!", pic: "🤬" }
        ], ends: ["höflich", "streng"] },
        { type: "flow", title: "🗺️ Conversation map · asking a flatmate", lanes: ["Jana", "Tomás"], av: ["f3", "m1"], steps: [
          { s: 0, fr: "Tomás, kannst du bitte den Müll rausbringen?", en: "Tomás, can you take the rubbish out, please?" },
          { s: 1, fr: "Ja, gleich.", en: "Yes, in a minute.", alt: ["Klar, mache ich!", "Kann das Paul machen?"] },
          { s: 0, fr: "Nicht gleich. Bring ihn bitte jetzt raus. Er stinkt!", en: "Not in a minute. Please take it out now. It stinks!" },
          { s: 1, fr: "Okay, okay. Ich mache es sofort.", en: "OK, OK. I'll do it right now." },
          { s: 0, fr: "Danke! Das ist lieb.", en: "Thanks! That's sweet of you." }
        ] }
      ],
      widget: {
        type: "sort", label: "Polite or strict?",
        cols: [{ k: "p", label: "😇 höflich", color: "#1f8a4c" }, { k: "s", label: "😠 streng", color: "#d0263d" }],
        items: [{ t: "Könntest du mir bitte helfen?", k: "p" }, { t: "Komm sofort runter!", k: "s" }, { t: "Mach doch bitte mal das Licht an.", k: "p" }, { t: "Räum jetzt endlich auf!", k: "s" }, { t: "Kannst du bitte spülen?", k: "p" }, { t: "Sei sofort leise!", k: "s" }]
      }
    },
    {
      id: "g-akk-pron",
      title: "Akkusativ pronouns: [[mich]], [[dich]], [[ihn]], [[sie]], [[es]], [[uns]], [[euch]], [[sie]], [[Sie]]",
      body: [
        "Replace an Akkusativ object with a pronoun: [[Ich bringe den Müll raus.]] → [[Ich bringe ihn raus.]] · [[Wer wäscht die Wäsche?]] → [[Wer wäscht sie?]] · [[Kochst du das Essen?]] → [[Kochst du es?]]",
        "Only <b>masculine</b> changes: [[er]] → [[ihn]]. The others look like the Nominativ: [[sie]], [[es]], [[sie]] (Pl.). For people: [[Mama weckt mich.]] · [[Ich rufe dich an.]] · [[Oma lobt uns.]]",
        "Compare the Dativ (L15): [[Hilf mir!]] (helfen + Dativ) but [[Weck mich!]] (wecken + Akkusativ). Pronouns usually come early in the Mittelfeld: [[Ich habe ihn gestern gesehen.]]"
      ],
      info: [
        { type: "compare", title: "📋 Nominativ · Akkusativ · Dativ", cols: [
          { head: "Nominativ", en: "subject", color: "#2f6db5", pic: "1️⃣", lines: ["ich", "du", "er / sie / es", "wir", "ihr", "sie / Sie"] },
          { head: "Akkusativ", en: "direct object", color: "#d0263d", pic: "2️⃣", lines: ["mich", "dich", "ihn / sie / es", "uns", "euch", "sie / Sie"] },
          { head: "Dativ", en: "after helfen, gefallen…", color: "#7b4fb5", pic: "3️⃣", lines: ["mir", "dir", "ihm / ihr / ihm", "uns", "euch", "ihnen / Ihnen"] }
        ], note: "The only Akkusativ forms that are new: [[mich]], [[dich]], [[ihn]]." },
        { type: "gender", title: "🎨 Things → pronouns (Akkusativ)", cols: [
          { g: "m", badge: "den → ihn", head: "der Müll", items: [["Ich bringe ihn raus.", "I'll take it out."], ["der Tisch → Stell ihn ans Fenster.", "Put it by the window."]] },
          { g: "f", badge: "die → sie", head: "die Wäsche", items: [["Wer wäscht sie?", "Who's washing it?"], ["die Lampe → Mach sie an.", "Switch it on."]] },
          { g: "n", badge: "das → es", head: "das Geschirr", items: [["Ich spüle es gleich.", "I'll wash it in a minute."], ["das Essen → Kochst du es?", "Are you cooking it?"]] },
          { g: "pl", badge: "die → sie", head: "die Hemden", items: [["Ich bügle sie nicht!", "I'm not ironing them!"], ["die Blumen → Gieß sie bitte!", "Water them, please!"]] }
        ] }
      ],
      widget: {
        type: "combo", label: "Replace the noun · pick a verb and a thing",
        rows: [{ k: "spuelen", label: "🍽️ Wer spült …?" }, { k: "brauchen", label: "🛒 Ich brauche …" }, { k: "finden", label: "🔍 Ich finde … nicht." }],
        cols: [{ k: "m", label: "der Teller" }, { k: "f", label: "die Tasse" }, { k: "n", label: "das Glas" }, { k: "pl", label: "die Löffel (Pl.)" }],
        out: {
          "spuelen|m": ["Wer spült den Teller? — Ich spüle ihn.", "Who's washing the plate? — I'll wash it.", "den → <b>ihn</b>"], "spuelen|f": ["Wer spült die Tasse? — Ich spüle sie.", "I'll wash it.", "die → <b>sie</b>"], "spuelen|n": ["Wer spült das Glas? — Ich spüle es.", "I'll wash it.", "das → <b>es</b>"], "spuelen|pl": ["Wer spült die Löffel? — Ich spüle sie.", "I'll wash them.", "plural → <b>sie</b>"],
          "brauchen|m": ["Brauchst du den Teller? — Ja, ich brauche ihn.", "Yes, I need it."], "brauchen|f": ["Brauchst du die Tasse? — Ja, ich brauche sie.", "Yes, I need it."], "brauchen|n": ["Brauchst du das Glas? — Nein, ich brauche es nicht.", "No, I don't need it."], "brauchen|pl": ["Brauchst du die Löffel? — Ja, ich brauche sie.", "Yes, I need them."],
          "finden|m": ["Wo ist der Teller? Ich finde ihn nicht.", "I can't find it."], "finden|f": ["Wo ist die Tasse? Ich finde sie nicht.", "I can't find it."], "finden|n": ["Wo ist das Glas? Ich finde es nicht.", "I can't find it."], "finden|pl": ["Wo sind die Löffel? Ich finde sie nicht.", "I can't find them."]
        }
      }
    }
  ],

  expressions: [
    { fn: "Bitten", fnEn: "requests", icon: "🙏", items: [
      ["Kannst du / Könntest du mir bitte helfen?", "Can / Could you help me, please?", "du", true],
      ["Hilf mir bitte mal!", "Give me a hand, please!", "du", true],
      ["Macht bitte das Fenster zu!", "Please close the window (you all)!", "du"],
      ["Würden Sie bitte …?", "Would you please …?", "sie"]
    ] },
    { fn: "Aufforderungen", fnEn: "instructions", icon: "👆", items: [
      ["Räum sofort dein Zimmer auf!", "Tidy your room right now!", "du", true],
      ["Vergiss den Müll nicht!", "Don't forget the rubbish!", "du", true],
      ["Seid bitte leise!", "Please be quiet (you all)!", "du"],
      ["Jetzt aber endlich!", "Now, for heaven's sake!", "du"]
    ] },
    { fn: "Reagieren", fnEn: "reacting", icon: "👌", items: [
      ["Ja, gleich! / Mache ich!", "Yes, in a minute! / Will do!", "std", true],
      ["Klar, kein Problem.", "Sure, no problem.", "std", true],
      ["Einverstanden.", "Agreed.", "std"],
      ["Muss das sein?", "Do I have to?", "std"]
    ] },
    { fn: "Aufgaben verteilen", fnEn: "sharing chores", icon: "📋", items: [
      ["Wer ist diese Woche dran?", "Whose turn is it this week?", "std", true],
      ["Lass uns die Arbeit teilen.", "Let's split the work.", "du", true],
      ["Ich mache …, und du machst …", "I'll do …, and you do …", "std"]
    ] }
  ],

  sounds: {
    intro: "The same words can be friendly or strict: it's the <b>tone</b>. Friendly: soft, a bit higher, with [[bitte]]: [[Räum bitte auf ↗]]. Strict: short, loud, falling: [[Räum auf! ↘]]. And don't forget the <b>-t</b> of ihr-imperatives: [[Kommt!]], [[Helft!]].",
    letters: [
      { l: "Freundlich ↗", name: "friendly", tip: "Soft voice, rising slightly, with bitte / mal: [[Hilf mir bitte mal!]] · [[Kannst du bitte spülen?]]", ex: ["Hilf mir bitte mal!", "Mach doch mal das Fenster zu.", "Kannst du bitte spülen?", "Räum bitte auf."] },
      { l: "Streng ↘", name: "strict", tip: "Short and falling, stress on the verb or sofort: [[Komm sofort!]] · [[Räum jetzt auf!]]", ex: ["Komm sofort!", "Räum jetzt auf!", "Sei leise!", "Jetzt aber endlich!"] },
      { l: "-t (ihr)", name: "Kommt!", tip: "The ihr-imperative ends in a clear t: [[Kommt!]], [[Macht!]], [[Helft!]], [[Räumt auf!]].", ex: ["Kommt!", "Macht mit!", "Helft mir!", "Räumt auf!"] }
    ],
    pairs: [
      { a: ["Komm!", "Come! (du)"], b: ["Kommt!", "Come! (ihr)"], note: "du / ihr" },
      { a: ["Ich sehe ihn.", "I see him."], b: ["Ich sehe ihm.", "✗ wrong!"], note: "ihn (Akk)" },
      { a: ["Hilf mir!", "Help me!"], b: ["Weck mich!", "Wake me!"], note: "Dat / Akk" },
      { a: ["gleich", "in a minute"], b: ["sofort", "right now"], note: "" },
      { a: ["Iss!", "Eat!"], b: ["Ist?", "Is?"], note: "same sound" }
    ]
  },
  classify: {
    label: "👂 du oder ihr?", q: "Listen: is the instruction for one person (du) or several (ihr)?",
    options: ["👦 du", "👫 ihr"],
    items: [{ say: "Räum dein Zimmer auf!", a: 0 }, { say: "Räumt euer Zimmer auf!", a: 1 }, { say: "Kommt sofort runter!", a: 1 }, { say: "Hilf mir bitte!", a: 0 }, { say: "Helft mir bitte!", a: 1 }, { say: "Vergiss den Schlüssel nicht!", a: 0 }, { say: "Seid bitte leise!", a: 1 }, { say: "Iss dein Gemüse!", a: 0 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Selin soll staubsaugen.", ok: false, explain: "« Nein, das mache ich. »" },
    { type: "mcq", tag: "Dialog 1", q: "Wer kommt am Nachmittag?", options: ["Oma", "Yuki", "Selins Lehrerin"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Tomás war diese Woche krank.", ok: true },
    { type: "mcq", tag: "Dialog 2", q: "Wo hängt der Putzplan?", options: ["am Kühlschrank", "an der Tür", "im Bad"], answer: 0 },
    { type: "tf", tag: "Dialog 3", s: "Malte hat das Geschirr schon gespült.", ok: false, explain: "« Noch nicht. Ich mache es gleich. »" },
    { type: "mcq", tag: "Dialog 4", q: "Wann hat Frau Kaya Selin geweckt?", options: ["um acht Uhr", "um zehn Uhr", "um sieben Uhr"], answer: 0 },
    { type: "mcq", tag: "Dialog 5", q: "Wer kocht heute?", options: ["Ben", "Lisa", "niemand"], answer: 0 },
    { type: "fill", tag: "Imperativ du", sentence: "___ bitte dein Zimmer auf!", options: ["Räum", "Räumst", "Räumt"], answer: 0 },
    { type: "fill", tag: "Imperativ du", sentence: "___ mir bitte!", options: ["Hilf", "Helf", "Hilfst"], answer: 0 },
    { type: "fill", tag: "Imperativ du", sentence: "___ nicht so schnell!", options: ["Fahr", "Fähr", "Fährst"], answer: 0 },
    { type: "fill", tag: "Imperativ du", sentence: "___ leise, das Baby schläft!", options: ["Sei", "Bist", "Seid"], answer: 0 },
    { type: "fill", tag: "Imperativ ihr", sentence: "Kinder, ___ bitte den Tisch!", options: ["deckt", "deck", "decken"], answer: 0 },
    { type: "fill", tag: "Imperativ ihr", sentence: "___ den Schlüssel nicht!", options: ["Vergesst", "Vergiss", "Vergisst"], answer: 0 },
    { type: "fill", tag: "Pronomen", sentence: "Der Müll stinkt! Bring ___ bitte raus!", options: ["ihn", "ihm", "er"], answer: 0 },
    { type: "fill", tag: "Pronomen", sentence: "Wo ist die Lampe? Ich finde ___ nicht.", options: ["sie", "ihr", "ihn"], answer: 0 },
    { type: "fill", tag: "Pronomen", sentence: "Mama weckt ___ jeden Tag um sieben. (ich)", options: ["mich", "mir", "ich"], answer: 0 },
    { type: "fill", tag: "Pronomen", sentence: "Ich rufe ___ morgen an. (du)", options: ["dich", "dir", "du"], answer: 0 },
    { type: "type", tag: "Imperativ", q: "du / das Fenster zumachen → ___!", answers: ["Mach das Fenster zu!", "Mach das Fenster zu", "Mach bitte das Fenster zu!"] },
    { type: "type", tag: "Pronomen", q: "Kochst du das Essen? — Ja, ich koche ___.", answers: ["es", "Ja, ich koche es."] },
    { type: "reply", tag: "Reagieren", prompt: "Kannst du bitte den Tisch decken?", options: ["Klar, mache ich!", "Danke, gleichfalls!", "Gute Besserung!"], answer: 0 },
    { type: "reply", tag: "Reagieren", prompt: "Wer ist diese Woche mit dem Bad dran?", options: ["Ich. Ich putze es morgen.", "Ich putze ihn morgen.", "Das Bad ist dran."], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "Please don't forget the rubbish!", words: ["Vergiss", "bitte", "den", "Müll", "nicht!"] },
    { type: "order", tag: "Bilden Sie den Satz", en: "Please switch off the computer!", words: ["Mach", "bitte", "den", "Computer", "aus!"] },
    { type: "mcq", tag: "Wortschatz", q: "Was macht man mit dem Bügeleisen?", options: ["bügeln", "spülen", "staubsaugen"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "Was passt nicht?", options: ["der Kühlschrank", "spülen", "putzen", "bügeln"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What should the children do?", say: "Kinder, deckt bitte den Tisch und wascht euch die Hände. Das Essen ist gleich fertig!", options: ["set the table and wash their hands", "tidy their rooms", "take out the rubbish"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What does the man not want to do?", say: "Ich koche gern und ich spüle auch, aber bügeln? Nein, das mache ich nie!", options: ["iron", "cook", "wash up"], answer: 0 }
  ],

  roleplays: [
    { title: "📋 WG-Besprechung", brief: "You live in a shared flat. Agree with a flatmate who does which chores this week.", memo: ["Wer ist dran?", "Ich mache …, du machst …", "Kannst du bitte …?", "Einverstanden."], partner: "f3", you: "m1",
      turns: [
        { them: "Die Küche ist schmutzig. Wer ist diese Woche dran?", themEn: "The kitchen's dirty. Whose turn is it this week?", hint: "You and Paul. Suggest you clean the cooker.", you: "Paul und ich. Ich putze den Herd.", youEn: "Paul and me. I'll clean the cooker." },
        { them: "Gut. Und das Geschirr?", themEn: "Good. And the dishes?", hint: "Paul washes them.", you: "Paul spült es.", youEn: "Paul washes them." },
        { them: "Und der Müll? Er ist voll.", themEn: "And the rubbish? It's full.", hint: "Ask her politely to take it out.", you: "Kannst du ihn bitte rausbringen?", youEn: "Can you take it out, please?" },
        { them: "Okay, mache ich.", themEn: "OK, will do.", hint: "Thank her.", you: "Danke, das ist lieb!", youEn: "Thanks, that's sweet!" }
      ] },
    { title: "👩‍👧 Samstagmorgen", brief: "You're a parent. Your child is playing on the tablet. Ask them to help.", memo: ["Mach … aus!", "Räum … auf!", "Hilf mir …!", "sofort / gleich"], partner: "k2", you: "f5",
      turns: [
        { them: "Was ist, Mama?", themEn: "What is it, Mum?", hint: "Tell her to switch off the tablet.", you: "Mach bitte das Tablet aus!", youEn: "Please switch off the tablet!" },
        { them: "Gleich!", themEn: "In a minute!", hint: "Not in a minute: now! Tidy your room!", you: "Nicht gleich, sofort! Räum dein Zimmer auf!", youEn: "Not in a minute, right now! Tidy your room!" },
        { them: "Okay … und dann?", themEn: "OK … and then?", hint: "Then help me in the kitchen.", you: "Dann hilf mir in der Küche!", youEn: "Then help me in the kitchen!" }
      ] }
  ],

  projekte: [
    { title: "Projekt · Unser Putzplan", intro: "Make a cleaning rota for a (real or imaginary) shared flat or family, and write the instructions.",
      steps: [["Vorbereitung", ["List all the chores: bathroom, kitchen, hoovering, rubbish, plants…", "List the people."]], ["Durchführung", ["Make a table: who does what on which day.", "Add 3 house rules in the ihr-imperative: [[Spült das Geschirr sofort!]] · [[Seid nach 22 Uhr leise!]]"]], ["Präsentation", ["Present your rota.", "Role-play a flat meeting: someone forgot their chore!"]]],
      phrases: ["Am Montag ist … dran.", "… putzt / spült / saugt Staub.", "Vergesst … nicht!", "Seid …!"],
      model: { type: "card", style: "receipt", caption: "📋 Tomás's WG rota · tap a line", title: "PUTZPLAN · WG LINDENSTRASSE", sub: "KW 14", rows: [["🛁 Bad", "Jana", "Jana putzt diese Woche das Bad."], ["🍳 Küche", "Tomás + Paul", "Tomás und Paul putzen die Küche."], ["🌀 Staubsaugen", "Mia", "Mia saugt Staub."], ["🗑️ Müll", "Paul (Di + Fr)", "Paul bringt am Dienstag und am Freitag den Müll raus."], ["🌻 Blumen", "Tomás", "Tomás gießt die Blumen."]], foot: "Spült euer Geschirr sofort! 🍽️" } }
  ],
  pruefung: {
    skill: "Sprechen, Teil 3", title: "Goethe A1 speaking part 3: making a request",
    about: "In <b>Sprechen Teil 3</b> you get a card with a <b>picture</b> (e.g. a window, a pen, a coffee). You make a <b>request</b> to your partner, and they react. Then you swap.",
    tips: ["Make a polite request: [[Kannst du / Können Sie bitte …?]] or a polite imperative: [[Mach bitte das Fenster zu!]]", "React naturally: [[Ja, gern.]] · [[Klar!]] · [[Hier, bitte.]] · [[Tut mir leid, …]]", "Use the right verb: a window → [[aufmachen / zumachen]], a light → [[anmachen / ausmachen]]."],
    docs: [{ type: "card", style: "label", caption: "🃏 Picture cards", title: "BITTEN", sub: "What would you say?", rows: [["🪟", "das Fenster"], ["💡", "das Licht"], ["✏️", "ein Kuli"], ["☕", "ein Kaffee"], ["📖", "das Buch"]] }],
    items: [
      { type: "mcq", q: "🪟 (it's cold):", options: ["Kannst du bitte das Fenster zumachen?", "Kannst du das Fenster?", "Fenster bitte zumachen du?"], answer: 0 },
      { type: "mcq", q: "💡 (it's dark):", options: ["Mach bitte das Licht an!", "Mach bitte das Licht aus!", "Licht, bitte."], answer: 0 },
      { type: "mcq", q: "✏️:", options: ["Kannst du mir bitte einen Kuli geben?", "Kannst du mich einen Kuli geben?", "Gib Kuli!"], answer: 0 },
      { type: "mcq", q: "Partner's reaction to « Kannst du mir das Buch geben? »:", options: ["Ja, gern. Hier, bitte.", "Ja, ich gebe dich.", "Gern geschehen."], answer: 0 }
    ]
  },
  spiel: {
    title: "Wer macht was? · chore match",
    intro: "Which chore matches the object?",
    items: [
      { type: "mcq", q: "🍽️ das Geschirr", options: ["spülen", "bügeln", "gießen"], answer: 0 },
      { type: "mcq", q: "🌻 die Blumen", options: ["gießen", "spülen", "staubsaugen"], answer: 0 },
      { type: "mcq", q: "👔 die Hemden", options: ["bügeln", "decken", "gießen"], answer: 0 },
      { type: "mcq", q: "🍴 den Tisch", options: ["decken", "waschen", "bügeln"], answer: 0 },
      { type: "mcq", q: "🗑️ den Müll", options: ["rausbringen", "aufräumen", "spülen"], answer: 0 },
      { type: "mcq", q: "🧺 die Wäsche", options: ["waschen", "decken", "gießen"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "bars", title: "📊 Who does the housework? Hours per week (illustrative)", unit: " h", items: [
      { fr: "Frauen mit Vollzeitjob", en: "women working full-time", v: 16, pic: "👩" }, { fr: "Männer mit Vollzeitjob", en: "men working full-time", v: 10, pic: "👨" },
      { fr: "Studierende in einer WG", en: "students in a shared flat", v: 6, pic: "🎓" }, { fr: "Kinder (10–14 Jahre)", en: "children (10–14)", v: 3, pic: "🧒" }
    ], source: "Rounded, illustrative figures; real numbers vary by study, but women still do more unpaid housework on average.", note: "Discuss: [[Wer macht bei euch den Haushalt?]]" }
  ],
  culture: [
    { icon: "♻️", kind: "Landeskunde", t: "Mülltrennung", d: "Germans sort their rubbish carefully: <b>Papier</b> (blue bin), <b>Verpackungen</b> (yellow bin / bag: plastic and cans), <b>Bio</b> (brown: food waste), <b>Restmüll</b> (grey / black) and glass by colour in street containers. Bottles often have a deposit (<b>Pfand</b>): bring them back to the shop!" },
    { icon: "🤫", kind: "Landeskunde", t: "Sonntagsruhe", d: "On Sundays and public holidays, noisy work is frowned upon (and partly forbidden): no hoovering, drilling or washing machine in many buildings. Recycling bottles at the glass container on a Sunday? Also a no-go!" },
    { icon: "🧽", kind: "Übrigens", t: "Kehrwoche", d: "In Swabia (around Stuttgart) the famous <b>Kehrwoche</b> is a rota system: each household takes turns cleaning the stairs and the pavement. A sign (<b>das Kehrwochenschild</b>) hangs on the door of whoever's turn it is." },
    { icon: "🇨🇭", kind: "D-A-CH", t: "Die Waschküche", d: "In many Swiss apartment buildings there's a shared laundry room (<b>Waschküche</b>) with a strict timetable: each flat has its own washing day. Missing your slot can cause neighbourly drama!" },
    { icon: "🙃", kind: "Klischee?", t: "« Germans clean all the time. »", d: "Order and cleanliness are valued, but surveys show that Germans don't spend more time cleaning than other Europeans. The <b>Mülltrennung</b> though: that's taken very seriously!" }
  ],
  tips: [
    { icon: "✂️", t: "du-imperative = du-form − st", d: "[[du kommst]] → [[Komm!]] · [[du hilfst]] → [[Hilf!]] · but [[du fährst]] → [[Fahr!]] (no ä)." },
    { icon: "🙏", t: "Add bitte, mal, doch", d: "A bare imperative can sound bossy: [[Hilf mir bitte mal!]] is much friendlier." },
    { icon: "🔁", t: "Only er changes", d: "Akkusativ pronouns: only [[er]] → [[ihn]] is really new (plus [[mich]], [[dich]])." }
  ],
  mistakes: [
    ["Du räum dein Zimmer auf!", "Räum dein Zimmer auf!", "no du in the imperative"],
    ["Hilfst mir!", "Hilf mir!", "drop -st"],
    ["Helf mir!", "Hilf mir!", "e → i stays"],
    ["Fähr langsam!", "Fahr langsam!", "no umlaut"],
    ["Bist leise!", "Sei leise!", "sein → sei"],
    ["Ich bringe ihm raus. (den Müll)", "Ich bringe ihn raus.", "Akkusativ: ihn"],
    ["Mama weckt mir.", "Mama weckt mich.", "wecken + Akkusativ"],
    ["Mach aus den Computer!", "Mach den Computer aus!", "prefix at the end"]
  ]
});
