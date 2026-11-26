// Lektion 8 · Hast du am Samstag Zeit? (Menschen A1, Modul 3, book pp. 47–50: Freizeit, Verabredungen)
// Topic: making arrangements · suggesting, accepting and declining · invitations by text message and chat
// Grammar: verb position (verb in position 2 after a time expression) · temporal prepositions am, um · times of day, days, clock times
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l08", rubrique: 3, num: 8,
  title: "Are you free on Saturday?",
  titleFr: "Hast du am Samstag Zeit?",
  pages: "Book pp. 47–50 · Freizeit, Verabredungen",
  opener: { fr: "Am Samstag um acht? Kein Problem, da habe ich Zeit!", en: "Saturday at eight? No problem, I'm free then!" },
  hero: { scene: "kiosque", people: { "Amaka": "f4", "Jonas": "m5" } },
  situations: [
    ["📅", "Wann?", "days and times: [[am Montag]] · [[am Abend]] · [[um halb acht]]"],
    ["🕗", "Wie spät ist es?", "the time: [[Es ist Viertel nach drei.]] · official: [[15:15 Uhr]]"],
    ["🎬", "Gehen wir ins Kino?", "suggest: [[Wollen wir ins Kino gehen?]] · [[Hast du am Freitag Zeit?]]"],
    ["✅", "Ja oder nein", "accept or decline: [[Gute Idee!]] · [[Tut mir leid, da kann ich nicht.]]"],
    ["💬", "Chat & SMS", "arrangements by text: [[Treffen wir uns um 7 vor dem Kino?]]"]
  ],
  goals: [
    "Say the days and times of day: [[am Montag]], [[am Wochenende]], [[am Morgen]], [[am Abend]], but [[in der Nacht]]",
    "Tell the time in two ways: official [[Es ist 19:30 Uhr.]] and everyday [[Es ist halb acht.]]",
    "Use [[am]] (days, times of day) and [[um]] (clock times): [[am Samstag um acht]]",
    "Put the verb in position 2 when a time comes first: [[Am Samstag habe ich Zeit.]]",
    "Make, accept and decline suggestions: [[Hast du Lust?]] · [[Gern!]] · [[Leider kann ich nicht.]]",
    "Understand and write short invitations and replies in a chat"
  ],
  glance: [
    ["🗣️", "Kommunikation", "making arrangements · suggesting · accepting · declining · invitations"],
    ["🧩", "Grammatik", "verb in position 2 (inversion) · am / um · clock times"],
    ["🗂️", "Wortschatz", "days · times of day · clock times · going-out activities"],
    ["🔊", "Aussprache", "the German w (= English v) and v (= f)"],
    ["⭐", "The phrase to learn first", "[[Hast du am Samstag Zeit?]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "Cinema on Saturday?", titleFr: "Am Telefon · Hast du am Samstag Zeit?",
      note: "Jonas invites Amaka to the cinema. Listen to [[am]] + day, [[um]] + time, and the verb in position 2 after a time expression.",
      scene: "appartement", people: { "Jonas": "m5", "Amaka": "f4" }, phone: ["Jonas", "Amaka"],
      lines: [
        ["Jonas", "Hallo Amaka! Hast du am Samstag Zeit? Wollen wir ins Kino gehen?", "Hi Amaka! Are you free on Saturday? Shall we go to the cinema?"],
        ["Amaka", "Am Samstag? Am Nachmittag arbeite ich, aber am Abend habe ich Zeit.", "On Saturday? In the afternoon I'm working, but in the evening I'm free."],
        ["Jonas", "Super! Der Film beginnt um acht.", "Great! The film starts at eight."],
        ["Amaka", "Um acht? Gut. Wo treffen wir uns?", "At eight? Fine. Where shall we meet?"],
        ["Jonas", "Vor dem Kino, um Viertel vor acht.", "In front of the cinema, at quarter to eight."],
        ["Amaka", "Okay, dann bis Samstag!", "OK, see you on Saturday then!"]
      ],
      glossary: [["Hast du Zeit?", "Are you free?"], ["Wollen wir …?", "Shall we …?"], ["am Abend · um acht", "in the evening · at eight"], ["Wo treffen wir uns?", "Where shall we meet?"]]
    },
    {
      id: "d2", n: 2, title: "Not on Tuesday!", titleFr: "Im Kurs · Wann hast du Zeit?",
      note: "Yuki wants to study with Tomás. Listen to how they decline politely and find another day.",
      scene: "classe", people: { "Yuki": "f2", "Tomás": "m1" },
      lines: [
        ["Yuki", "Tomás, lernen wir zusammen für den Test? Vielleicht am Dienstag?", "Tomás, shall we study together for the test? Maybe on Tuesday?"],
        ["Tomás", "Am Dienstag kann ich leider nicht. Da spiele ich Fußball.", "On Tuesday I can't, unfortunately. I play football then."],
        ["Yuki", "Und am Mittwoch?", "And on Wednesday?"],
        ["Tomás", "Am Mittwoch habe ich bis sechs Uhr Unterricht. Danach geht es.", "On Wednesday I have class until six. After that it's OK."],
        ["Yuki", "Dann am Mittwoch um halb sieben? In der Bibliothek?", "Then on Wednesday at half past six? In the library?"],
        ["Tomás", "Perfekt! Das passt.", "Perfect! That works."]
      ],
      glossary: [["Am Dienstag kann ich leider nicht.", "Unfortunately I can't on Tuesday."], ["bis sechs Uhr", "until six o'clock"], ["um halb sieben", "at half past six (6:30!)"], ["Das passt.", "That works / suits me."]]
    },
    {
      id: "d3", n: 3, title: "What time is it?", titleFr: "Auf der Straße · Wie spät ist es?",
      note: "Emre is in a hurry. Listen to everyday times: [[Viertel nach]], [[halb]], [[Viertel vor]]. Careful: [[halb neun]] = 8:30!",
      scene: "rue", people: { "Emre": "m3", "Eine Frau": "f6" },
      lines: [
        ["Emre", "Entschuldigung, wie spät ist es?", "Excuse me, what time is it?"],
        ["Eine Frau", "Es ist Viertel nach acht.", "It's quarter past eight."],
        ["Emre", "Oh nein! Mein Kurs beginnt um halb neun!", "Oh no! My class starts at half past eight!"],
        ["Eine Frau", "Dann haben Sie noch fünfzehn Minuten. Das geht doch.", "Then you still have fifteen minutes. That's fine."],
        ["Emre", "Nicht mit dem Bus! Vielen Dank! Tschüs!", "Not by bus! Thank you! Bye!"]
      ],
      glossary: [["Wie spät ist es?", "What time is it?"], ["Viertel nach acht", "quarter past eight"], ["halb neun", "half past eight (8:30)"], ["noch fünfzehn Minuten", "fifteen minutes left"]]
    },
    {
      id: "d4", n: 4, title: "A birthday invitation", titleFr: "Im Chat · Einladung zum Geburtstag",
      note: "Lisa invites friends in a group chat. Read the messages; some accept, some decline (Absage).",
      scene: "appartement", people: { "Lisa": "f1", "Malte": "m2", "Yuki": "f2" },
      lines: [
        ["Lisa", "Hallo ihr Lieben! Am Freitag feiere ich meinen Geburtstag. Ab sieben bei mir. Kommt ihr? 🎉", "Hello dears! On Friday I'm celebrating my birthday. From seven at my place. Are you coming? 🎉"],
        ["Malte", "Na klar komme ich! 😄 Soll ich etwas mitbringen?", "Of course I'm coming! 😄 Shall I bring something?"],
        ["Lisa", "Vielleicht einen Salat? Danke!", "Maybe a salad? Thanks!"],
        ["Yuki", "Oh, wie schade! Am Freitag arbeite ich bis zehn. Aber ich komme danach, so um halb elf. Ist das okay?", "Oh, what a shame! On Friday I work until ten. But I'll come afterwards, around half past ten. Is that OK?"],
        ["Lisa", "Klar! Wir feiern lange. 🥳", "Sure! We'll party late. 🥳"]
      ],
      glossary: [["feiern", "to celebrate, party"], ["ab sieben", "from seven"], ["mitbringen", "to bring along"], ["Wie schade!", "What a shame!"]]
    },
    {
      id: "d5", n: 5, title: "Breakfast at the weekend", titleFr: "Im Café · Treffen wir uns zum Frühstück?",
      note: "Amaka and Malte arrange a weekend breakfast. Listen to the times of day and to suggestions with [[Wie wäre es mit…?]]",
      scene: "cafe", people: { "Malte": "m2", "Amaka": "f4" },
      lines: [
        ["Malte", "Wie wäre es mit Frühstück am Sonntag? Hier im Café gibt es ein tolles Buffet.", "How about breakfast on Sunday? There's a great buffet here in the café."],
        ["Amaka", "Gute Idee! Aber nicht so früh, bitte. Am Sonntagmorgen schlafe ich lange.", "Good idea! But not so early, please. On Sunday mornings I sleep in."],
        ["Malte", "Um elf Uhr?", "At eleven?"],
        ["Amaka", "Hm, um halb zwölf ist besser.", "Hm, half past eleven is better."],
        ["Malte", "Okay, um halb zwölf. Dann ist es schon fast Mittag!", "OK, half past eleven. Then it's almost midday already!"],
        ["Amaka", "Genau: Brunch!", "Exactly: brunch!"]
      ],
      glossary: [["Wie wäre es mit …?", "How about …?"], ["Gute Idee!", "Good idea!"], ["lange schlafen", "to sleep in"], ["der Mittag", "midday, noon"]]
    }
  ],

  vocab: [
    { t: "der Montag", pl: "die Montage", g: "m", en: "Monday", pic: "1️⃣", cat: "Wochentage" },
    { t: "der Dienstag", pl: "die Dienstage", g: "m", en: "Tuesday", pic: "2️⃣", cat: "Wochentage" },
    { t: "der Mittwoch", pl: "die Mittwoche", g: "m", en: "Wednesday", pic: "3️⃣", cat: "Wochentage" },
    { t: "der Donnerstag", pl: "die Donnerstage", g: "m", en: "Thursday", pic: "4️⃣", cat: "Wochentage" },
    { t: "der Freitag", pl: "die Freitage", g: "m", en: "Friday", pic: "5️⃣", cat: "Wochentage" },
    { t: "der Samstag", pl: "die Samstage", g: "m", en: "Saturday", pic: "6️⃣", cat: "Wochentage", note: "also [[der Sonnabend]] (northern Germany)" },
    { t: "der Sonntag", pl: "die Sonntage", g: "m", en: "Sunday", pic: "7️⃣", cat: "Wochentage" },
    { t: "das Wochenende", pl: "die Wochenenden", g: "n", en: "the weekend", pic: "🎉", cat: "Wochentage" },
    { t: "der Morgen", g: "m", en: "the morning (early)", pic: "🌅", cat: "Tageszeiten", note: "[[am Morgen]] · [[morgens]]" },
    { t: "der Vormittag", g: "m", en: "the late morning", pic: "☕", cat: "Tageszeiten" },
    { t: "der Mittag", g: "m", en: "midday", pic: "🍽️", cat: "Tageszeiten" },
    { t: "der Nachmittag", g: "m", en: "the afternoon", pic: "🌤️", cat: "Tageszeiten" },
    { t: "der Abend", g: "m", en: "the evening", pic: "🌆", cat: "Tageszeiten" },
    { t: "die Nacht", pl: "die Nächte", g: "f", en: "the night", pic: "🌙", cat: "Tageszeiten", note: "[[in der Nacht]] (not am!)" },
    { t: "die Uhr", pl: "die Uhren", g: "f", en: "the clock; o'clock", pic: "🕗", cat: "Uhrzeit", note: "[[Es ist acht Uhr.]]" },
    { t: "die Stunde", pl: "die Stunden", g: "f", en: "the hour", pic: "⏳", cat: "Uhrzeit" },
    { t: "die Minute", pl: "die Minuten", g: "f", en: "the minute", pic: "⏱️", cat: "Uhrzeit" },
    { t: "Viertel nach", en: "quarter past", pic: "🕒", cat: "Uhrzeit" },
    { t: "Viertel vor", en: "quarter to", pic: "🕘", cat: "Uhrzeit" },
    { t: "halb", en: "half (to the next hour!)", pic: "🕧", cat: "Uhrzeit", note: "[[halb acht]] = 7:30" },
    { t: "früh", en: "early", pic: "🐓", cat: "Uhrzeit" },
    { t: "spät", en: "late", pic: "🦉", cat: "Uhrzeit" },
    { t: "die Zeit", g: "f", en: "time", pic: "⌛", cat: "Verabredung", note: "[[Hast du Zeit?]]" },
    { t: "die Lust", g: "f", en: "desire, wish", pic: "😋", cat: "Verabredung", note: "[[Hast du Lust?]] = Do you fancy it?" },
    { t: "das Kino", pl: "die Kinos", g: "n", en: "the cinema", pic: "🎬", cat: "Verabredung" },
    { t: "das Konzert", pl: "die Konzerte", g: "n", en: "the concert", pic: "🎵", cat: "Verabredung" },
    { t: "das Theater", pl: "die Theater", g: "n", en: "the theatre", pic: "🎭", cat: "Verabredung" },
    { t: "die Party", pl: "die Partys", g: "f", en: "the party", pic: "🥳", cat: "Verabredung" },
    { t: "der Geburtstag", pl: "die Geburtstage", g: "m", en: "the birthday", pic: "🎂", cat: "Verabredung" },
    { t: "die Einladung", pl: "die Einladungen", g: "f", en: "the invitation", pic: "💌", cat: "Verabredung" },
    { t: "die Absage", pl: "die Absagen", g: "f", en: "the refusal, cancellation", pic: "🙅", cat: "Verabredung" },
    { t: "sich treffen", en: "to meet", pic: "🤝", cat: "Verabredung", note: "[[Wir treffen uns um acht.]]" },
    { t: "beginnen", en: "to begin", pic: "▶️", cat: "Verabredung" },
    { t: "feiern", en: "to celebrate, party", pic: "🎊", cat: "Verabredung" },
    { t: "einladen", en: "to invite", pic: "💌", cat: "Verabredung" },
    { t: "Das passt.", en: "That works / suits me.", pic: "👌", cat: "Verabredung" },
    { t: "Wie schade!", en: "What a shame!", pic: "😢", cat: "Verabredung" }
  ],

  grammar: [
    {
      id: "g-zeit",
      title: "[[am]] + day / time of day · [[um]] + clock time · [[in der Nacht]]",
      body: [
        "[[am]] (= an dem) with days and times of day: [[am Montag]], [[am Wochenende]], [[am Morgen]], [[am Abend]]. Exception: [[in der Nacht]].",
        "[[um]] with clock times: [[um acht (Uhr)]], [[um halb neun]]. Together: [[am Samstag um acht]] (day first, then time).",
        "Regular habits: add <b>-s</b> and write small: [[montags]] (= every Monday), [[morgens]], [[abends]]: [[Abends sehe ich fern.]] Ask: [[Wann?]] · [[Um wie viel Uhr?]]"
      ],
      info: [
        { type: "calendar", title: "📅 Die Woche · tap a day", note: "All days are masculine: [[der Montag]] → [[am Montag]]. Sa + So = [[das Wochenende]]." },
        { type: "timeline", title: "🕐 Die Tageszeiten · am … but in der Nacht", ends: ["6 Uhr", "12 Uhr", "24 Uhr"], items: [
          { x: 6, fr: "am Morgen", en: "6–10", pic: "🌅" }, { x: 24, fr: "am Vormittag", en: "10–12", pic: "☕" }, { x: 40, fr: "am Mittag", en: "12–14", pic: "🍽️" },
          { x: 58, fr: "am Nachmittag", en: "14–18", pic: "🌤️" }, { x: 76, fr: "am Abend", en: "18–22", pic: "🌆" }, { x: 94, fr: "in der Nacht", en: "22–6", pic: "🌙" }
        ] }
      ],
      widget: {
        type: "sort", label: "am, um or in der? Sort the time expressions",
        cols: [{ k: "am", label: "am", color: "#2f6db5" }, { k: "um", label: "um", color: "#d0263d" }, { k: "in", label: "in der", color: "#7b4fb5" }],
        items: [{ t: "… Freitag", k: "am", say: "am Freitag" }, { t: "… halb acht", k: "um", say: "um halb acht" }, { t: "… Nacht", k: "in", say: "in der Nacht" }, { t: "… Wochenende", k: "am", say: "am Wochenende" }, { t: "… 19 Uhr", k: "um", say: "um neunzehn Uhr" }, { t: "… Nachmittag", k: "am", say: "am Nachmittag" }, { t: "… Viertel vor neun", k: "um", say: "um Viertel vor neun" }]
      }
    },
    {
      id: "g-uhr",
      title: "Telling the time: official ([[19:30 Uhr]]) and everyday ([[halb acht]])",
      body: [
        "<b>Official</b> (timetables, radio, opening hours): 24-hour clock, hours + [[Uhr]] + minutes: [[19:30]] → [[neunzehn Uhr dreißig]] · [[8:05]] → [[acht Uhr fünf]].",
        "<b>Everyday</b>: 12-hour clock with [[nach]] (past), [[vor]] (to), [[Viertel]] (quarter) and [[halb]] (half): [[Viertel nach drei]] (3:15) · [[Viertel vor vier]] (3:45).",
        "⚠️ [[halb]] looks <b>forward</b> to the next hour: [[halb acht]] = 7:30 (half <i>to</i> eight), not 8:30! Around half: [[fünf vor halb acht]] (7:25), [[fünf nach halb acht]] (7:35).",
        "Ask: [[Wie spät ist es?]] or [[Wie viel Uhr ist es?]] Answer: [[Es ist …]]"
      ],
      info: { type: "agenda", title: "🕗 Tap a clock · everyday time", items: [
        { h: 7, m: 0, fr: "Es ist sieben Uhr.", en: "7:00", pic: "⏰" }, { h: 7, m: 15, fr: "Es ist Viertel nach sieben.", en: "7:15", pic: "🥐" }, { h: 7, m: 30, fr: "Es ist halb acht.", en: "7:30 ⚠️ half TO eight", pic: "🚌" },
        { h: 7, m: 45, fr: "Es ist Viertel vor acht.", en: "7:45", pic: "🏃" }, { h: 7, m: 25, fr: "Es ist fünf vor halb acht.", en: "7:25", pic: "☕" }, { h: 7, m: 50, fr: "Es ist zehn vor acht.", en: "7:50", pic: "🏫" }
      ], note: "Official time is easier: just read the numbers: [[sieben Uhr fünfundzwanzig]]." },
      widget: [
        { type: "clock12", label: "Wie spät ist es? · everyday time", times: [[7, 0], [8, 15], [9, 30], [10, 45], [12, 0], [14, 20], [16, 25], [18, 35], [19, 50], [20, 30], [23, 45], [1, 10]] },
        { type: "clock", label: "Die offizielle Uhrzeit · cinema times, trains, opening hours", times: [[9, 0, "Kurs"], [13, 30, "Mittag"], [17, 45, "Zug"], [19, 30, "Kino"], [20, 15, "Tagesschau"], [22, 5, "Konzert"]] }
      ]
    },
    {
      id: "g-verbpos",
      title: "Verb in position 2: [[Am Samstag habe ich Zeit.]]",
      body: [
        "The verb is <b>always</b> the second element of a statement. If something other than the subject comes first (a time, a place…), the <b>subject moves behind the verb</b>: [[Ich habe am Samstag Zeit.]] → [[Am Samstag habe ich Zeit.]]",
        "Putting the time first is very common in German, especially to contrast: [[Am Nachmittag arbeite ich, aber am Abend habe ich Zeit.]]",
        "Never two things before the verb: ~~Am Samstag ich habe Zeit~~."
      ],
      info: { type: "sk", title: "🧱 Who's in position 1?", rows: [
        { parts: [["Ich", "p1"], ["habe", "v"], ["am Samstag Zeit.", "mf"]], en: "I'm free on Saturday." },
        { parts: [["Am Samstag", "p1"], ["habe", "v"], ["ich Zeit.", "mf"]], en: "On Saturday I'm free." },
        { parts: [["Um acht", "p1"], ["beginnt", "v"], ["der Film.", "mf"]], en: "The film starts at eight." },
        { parts: [["Am Dienstag", "p1"], ["kann", "v"], ["ich leider nicht", "mf"], ["kommen.", "end"]], en: "On Tuesday I unfortunately can't come." },
        { parts: [["Abends", "p1"], ["sehe", "v"], ["ich gern fern.", "mf"]], en: "In the evenings I like watching TV." }
      ], note: "Position 1 can hold one block of any length: [[Am Samstagabend um acht]] is one block." },
      widget: {
        type: "combo", label: "Start with the time · pick a time and a plan",
        rows: [{ k: "sa", label: "am Samstag" }, { k: "abend", label: "am Abend" }, { k: "acht", label: "um acht" }],
        cols: [{ k: "zeit", label: "⌛ ich · Zeit haben" }, { k: "kino", label: "🎬 wir · ins Kino gehen" }, { k: "arbeit", label: "💼 Yuki · arbeiten" }],
        out: {
          "sa|zeit": ["Am Samstag habe ich Zeit.", "On Saturday I'm free.", "verb 2, subject 3"], "sa|kino": ["Am Samstag gehen wir ins Kino.", "On Saturday we're going to the cinema."], "sa|arbeit": ["Am Samstag arbeitet Yuki.", "On Saturday Yuki is working."],
          "abend|zeit": ["Am Abend habe ich Zeit.", "In the evening I'm free."], "abend|kino": ["Am Abend gehen wir ins Kino.", "In the evening we're going to the cinema."], "abend|arbeit": ["Am Abend arbeitet Yuki.", "In the evening Yuki works."],
          "acht|zeit": ["Um acht habe ich Zeit.", "At eight I'm free."], "acht|kino": ["Um acht gehen wir ins Kino.", "At eight we're going to the cinema."], "acht|arbeit": ["Um acht arbeitet Yuki.", "At eight Yuki is working."]
        }
      }
    },
    {
      id: "g-verabredung",
      title: "Suggest, accept, decline",
      body: [
        "Suggest: [[Hast du am Freitag Zeit?]] · [[Hast du Lust auf Kino?]] · [[Wollen wir ins Konzert gehen?]] · [[Wie wäre es mit Samstag?]] · [[Gehen wir zusammen essen?]]",
        "Accept: [[Gern!]] · [[Gute Idee!]] · [[Ja, das passt.]] · [[Super, ich komme gern.]] Decline politely: [[Tut mir leid, da kann ich nicht.]] · [[Leider habe ich keine Zeit.]] · [[Schade, am Freitag arbeite ich.]] Then suggest another time: [[Aber am Sonntag geht es.]]",
        "Fix the details: [[Wann treffen wir uns?]] · [[Wo treffen wir uns?]] · [[Um wie viel Uhr?]]"
      ],
      info: [
        { type: "flow", title: "🗺️ Conversation map · making a plan", lanes: ["Jonas", "Amaka"], av: ["m5", "f4"], steps: [
          { s: 0, fr: "Hast du am Samstag Zeit?", en: "Are you free on Saturday?" },
          { s: 1, fr: "Am Nachmittag nicht, aber am Abend.", en: "Not in the afternoon, but in the evening." },
          { s: 0, fr: "Wollen wir ins Kino gehen?", en: "Shall we go to the cinema?", alt: ["Hast du Lust auf Kino?"] },
          { s: 1, fr: "Gute Idee! Um wie viel Uhr?", en: "Good idea! What time?", alt: ["Tut mir leid, Kino mag ich nicht so."] },
          { s: 0, fr: "Um acht. Wir treffen uns um Viertel vor acht vor dem Kino.", en: "At eight. Let's meet at quarter to eight in front of the cinema." },
          { s: 1, fr: "Okay, bis Samstag!", en: "OK, see you Saturday!" }
        ] },
        { type: "sms", title: "💬 A group chat · tap a message", with: "🎂 Lisas Geburtstag", msgs: [
          { t: "Am Freitag feiere ich Geburtstag! Ab 19 Uhr bei mir. Kommt ihr? 🎉", en: "I'm celebrating my birthday on Friday! From 7 p.m. at my place. Are you coming?" },
          { t: "Super, ich komme gern! 😄", en: "Great, I'd love to come!", me: true },
          { t: "Leider kann ich nicht, ich bin in Hamburg. Feiert schön! 🥳", en: "Unfortunately I can't, I'm in Hamburg. Have a great party!" },
          { t: "Ich komme später, so um halb elf. Okay?", en: "I'll come later, around half ten. OK?" }
        ] }
      ],
      widget: {
        type: "sort", label: "Yes, no, or a suggestion? Sort the replies",
        cols: [{ k: "v", label: "💡 Vorschlag", color: "#2f6db5" }, { k: "ja", label: "✅ Zusage", color: "#1f8a4c" }, { k: "nein", label: "❌ Absage", color: "#d0263d" }],
        items: [{ t: "Hast du Lust auf Kino?", k: "v" }, { t: "Gute Idee!", k: "ja" }, { t: "Tut mir leid, da kann ich nicht.", k: "nein" }, { t: "Wie wäre es mit Sonntag?", k: "v" }, { t: "Ja, das passt.", k: "ja" }, { t: "Leider habe ich keine Zeit.", k: "nein" }, { t: "Wollen wir zusammen kochen?", k: "v" }, { t: "Gern, ich komme!", k: "ja" }]
      }
    }
  ],

  expressions: [
    { fn: "Einen Vorschlag machen", fnEn: "suggesting", icon: "💡", items: [
      ["Hast du am Samstag Zeit?", "Are you free on Saturday?", "du", true],
      ["Hast du Lust auf Kino?", "Do you fancy the cinema?", "du", true],
      ["Wollen wir ins Konzert gehen?", "Shall we go to a concert?", "std", true],
      ["Wie wäre es mit Sonntag?", "How about Sunday?", "std"],
      ["Haben Sie am Montag Zeit?", "Are you available on Monday?", "sie"]
    ] },
    { fn: "Zusagen", fnEn: "accepting", icon: "✅", items: [
      ["Gern! · Gute Idee!", "Gladly! · Good idea!", "std", true],
      ["Ja, das passt.", "Yes, that works.", "std", true],
      ["Super, ich komme gern!", "Great, I'd love to come!", "std"]
    ] },
    { fn: "Absagen", fnEn: "declining", icon: "❌", items: [
      ["Tut mir leid, da kann ich nicht.", "Sorry, I can't then.", "std", true],
      ["Leider habe ich keine Zeit.", "Unfortunately I don't have time.", "std", true],
      ["Schade! Am Freitag arbeite ich.", "Shame! On Friday I'm working.", "std"],
      ["Aber am Sonntag geht es.", "But Sunday is OK.", "std"]
    ] },
    { fn: "Zeit und Ort", fnEn: "time and place", icon: "🕗", items: [
      ["Wann treffen wir uns? · Um wie viel Uhr?", "When shall we meet? · What time?", "std", true],
      ["Wo treffen wir uns?", "Where shall we meet?", "std", true],
      ["Wie spät ist es? — Es ist halb acht.", "What time is it? — It's half past seven.", "std", true]
    ] }
  ],

  sounds: {
    intro: "Two letters that trick English speakers: German <b>w</b> sounds like English <b>v</b> ([[Wochenende]] = ‘vochenende’), and German <b>v</b> usually sounds like <b>f</b> ([[vier]], [[Viertel]], [[Vormittag]]).",
    letters: [
      { l: "w", name: "[v] · Wochenende", tip: "Teeth on the lower lip, voiced: [[Wochenende]], [[Mittwoch]], [[wann]], [[wie]], [[wollen]].", ex: ["Wochenende", "Mittwoch", "wann", "wollen"] },
      { l: "v", name: "[f] · Viertel", tip: "Like f: [[Viertel]], [[vor]], [[Vormittag]], [[vielleicht]]. (In loanwords like [[Video]], v = [v].)", ex: ["Viertel vor", "Vormittag", "vielleicht", "vier"] }
    ],
    pairs: [
      { a: ["halb acht", "7:30"], b: ["halb neun", "8:30"], note: "halb = to the next hour" },
      { a: ["Viertel nach acht", "8:15"], b: ["Viertel vor acht", "7:45"], note: "nach / vor" },
      { a: ["vier", "four"], b: ["wir", "we"], note: "v [f] / w [v]" },
      { a: ["Ich habe am Samstag Zeit.", "I'm free on Saturday."], b: ["Am Samstag habe ich Zeit.", "On Saturday I'm free."], note: "verb stays 2nd" },
      { a: ["am Abend", "in the evening"], b: ["abends", "in the evenings"], note: "once / regularly" }
    ]
  },
  classify: {
    label: "👂 Welche Uhrzeit?", q: "Listen: is it before half past (… nach / Viertel nach) or after half past (… vor / Viertel vor)?",
    options: ["0–29 Minuten", "31–59 Minuten"],
    items: [{ say: "Viertel nach drei", a: 0 }, { say: "Viertel vor drei", a: 1 }, { say: "zehn nach sieben", a: 0 }, { say: "zehn vor sieben", a: 1 }, { say: "fünf vor halb neun", a: 0 }, { say: "fünf nach halb neun", a: 1 }, { say: "zwanzig nach zwölf", a: 0 }, { say: "zwanzig vor zwölf", a: 1 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Amaka arbeitet am Samstagnachmittag.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Wann treffen sich Jonas und Amaka?", options: ["um Viertel vor acht", "um acht", "um halb acht"], answer: 0 },
    { type: "mcq", tag: "Dialog 2", q: "Warum kann Tomás am Dienstag nicht?", options: ["Er spielt Fußball.", "Er hat Unterricht.", "Er arbeitet."], answer: 0 },
    { type: "mcq", tag: "Dialog 2", q: "Sie lernen zusammen am Mittwoch um …", options: ["18:30", "17:30", "16:00"], answer: 0, explain: "halb sieben = 6:30 p.m." },
    { type: "mcq", tag: "Dialog 3", q: "Emres Kurs beginnt um …", options: ["8:30", "9:30", "8:15"], answer: 0 },
    { type: "tf", tag: "Dialog 4", s: "Yuki kommt nicht zur Party.", ok: false, explain: "She comes later, around half past ten." },
    { type: "tf", tag: "Dialog 5", s: "Amaka möchte am Sonntag früh frühstücken.", ok: false, explain: "« Nicht so früh, bitte. »" },
    { type: "fill", tag: "am / um", sentence: "Hast du ___ Freitag Zeit?", options: ["am", "um", "im"], answer: 0 },
    { type: "fill", tag: "am / um", sentence: "Der Film beginnt ___ acht Uhr.", options: ["um", "am", "in"], answer: 0 },
    { type: "fill", tag: "am / um", sentence: "Ich schlafe gut ___ der Nacht.", options: ["in", "am", "um"], answer: 0 },
    { type: "fill", tag: "am / um", sentence: "Wir treffen uns ___ Wochenende.", options: ["am", "um", "in"], answer: 0 },
    { type: "order", tag: "Verbposition", en: "On Saturday I'm free.", words: ["Am", "Samstag", "habe", "ich", "Zeit."] },
    { type: "order", tag: "Verbposition", en: "At eight the film starts.", words: ["Um", "acht", "beginnt", "der", "Film."] },
    { type: "fill", tag: "Verbposition", sentence: "Am Abend ___ ich fern.", options: ["sehe", "ich sehe", "sehen"], answer: 0 },
    { type: "mcq", tag: "Uhrzeit", q: "« halb acht » = ?", options: ["7:30", "8:30", "8:00"], answer: 0 },
    { type: "mcq", tag: "Uhrzeit", q: "« Viertel vor zehn » = ?", options: ["9:45", "10:15", "10:45"], answer: 0 },
    { type: "mcq", tag: "Uhrzeit", q: "« fünf vor halb drei » = ?", options: ["2:25", "2:35", "3:25"], answer: 0 },
    { type: "mcq", tag: "Uhrzeit", q: "20:15 Uhr (official) = …", options: ["zwanzig Uhr fünfzehn", "zwanzig Viertel", "acht nach fünfzehn"], answer: 0 },
    { type: "type", tag: "Uhrzeit", q: "Everyday German for 4:30 (Es ist …)", answers: ["halb fünf", "Es ist halb fünf.", "Es ist halb fünf"] },
    { type: "reply", tag: "Was passt?", prompt: "Hast du Lust auf Kino?", options: ["Gute Idee! Wann?", "Es ist halb acht.", "Am Kino."], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Wie spät ist es?", options: ["Es ist Viertel nach zwei.", "Am Montag.", "Ich habe Zeit."], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Kommst du am Freitag zu meiner Party?", options: ["Tut mir leid, da kann ich nicht.", "Um Viertel nach.", "Ja, das ist spät."], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "Der Tag nach Dienstag ist …", options: ["Mittwoch", "Montag", "Donnerstag"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "« montags » means …", options: ["every Monday", "next Monday", "last Monday"], answer: 0 },
    { type: "listen", tag: "Hören", q: "When does the concert start?", say: "Das Konzert beginnt um zwanzig Uhr dreißig.", options: ["8:30 p.m.", "8:00 p.m.", "2:30 p.m."], answer: 0 },
    { type: "listen", tag: "Hören", q: "When can the person meet?", say: "Am Donnerstag kann ich leider nicht, aber am Freitagnachmittag habe ich Zeit.", options: ["Friday afternoon", "Thursday", "Friday evening"], answer: 0 }
  ],

  roleplays: [
    { title: "🎬 Verabredung · Kino", brief: "A friend invites you. You can't on Friday, but Saturday is fine. Fix a time and place.", memo: ["Am Freitag kann ich leider nicht.", "Aber am Samstag…", "Um wie viel Uhr?", "Wo treffen wir uns?"], partner: "m5", you: "f2",
      turns: [
        { them: "Hast du am Freitag Zeit? Wollen wir ins Kino gehen?", themEn: "Are you free on Friday? Shall we go to the cinema?", hint: "Not Friday: you're working. Suggest Saturday.", you: "Am Freitag kann ich leider nicht, da arbeite ich. Aber am Samstag habe ich Zeit.", youEn: "I can't on Friday, I'm working. But on Saturday I'm free." },
        { them: "Okay, Samstag! Der Film beginnt um halb neun.", themEn: "OK, Saturday! The film starts at half past eight.", hint: "Ask where you'll meet.", you: "Super! Wo treffen wir uns?", youEn: "Great! Where shall we meet?" },
        { them: "Vor dem Kino, um Viertel nach acht?", themEn: "In front of the cinema, at quarter past eight?", hint: "Agree and say see you Saturday.", you: "Ja, das passt. Bis Samstag!", youEn: "Yes, that works. See you Saturday!" }
      ] },
    { title: "🕗 Wie spät ist es?", brief: "Ask a stranger for the time, then tell another person your train time (official).", memo: ["Entschuldigung, wie spät ist es?", "Vielen Dank!", "Mein Zug fährt um … Uhr."], partner: "f6", you: "m3",
      turns: [
        { them: "Ja, bitte?", themEn: "Yes?", hint: "Excuse me, ask the time.", you: "Entschuldigung, wie spät ist es?", youEn: "Excuse me, what time is it?" },
        { them: "Es ist zehn vor fünf.", themEn: "It's ten to five.", hint: "Thank her; say your train leaves at 17:05.", you: "Vielen Dank! Mein Zug fährt um siebzehn Uhr fünf.", youEn: "Thank you! My train leaves at 17:05." },
        { them: "Dann müssen Sie schnell sein!", themEn: "Then you'd better hurry!", hint: "Agree: yes, bye!", you: "Ja! Tschüs!", youEn: "Yes! Bye!" }
      ] }
  ],

  projekte: [
    { title: "Projekt · Unser Wochenplan (Doodle)", intro: "Plan a class outing: everyone fills in a week plan, then you find a day and a time for everyone.",
      steps: [["Vorbereitung", ["Draw a table: Mo–So, morgens / nachmittags / abends.", "Fill in your week: [[Am Montag arbeite ich bis 17 Uhr.]]"]], ["Durchführung", ["In pairs, compare: [[Hast du am Dienstagabend Zeit?]] — [[Nein, da habe ich Sport.]]", "Find a free slot for the whole group."]], ["Präsentation", ["Write the invitation in the chat: day, time, place, what to bring."]]],
      phrases: ["Hast du am … Zeit?", "Am … kann ich nicht.", "Da habe ich …", "Wie wäre es mit …?"],
      model: { type: "card", style: "board", caption: "📅 A week plan · tap a line", title: "MEINE WOCHE · AMAKA", sub: "morgens · nachmittags · abends", rows: [["Montag", "9–12 Deutschkurs · abends frei", "Am Montag habe ich von neun bis zwölf Deutschkurs."], ["Dienstag", "Chor um 19 Uhr", "Am Dienstag um neunzehn Uhr singe ich im Chor."], ["Mittwoch", "9–12 Kurs · Bibliothek", "Am Mittwoch lerne ich in der Bibliothek."], ["Freitag", "Lisas Party ab 19 Uhr 🎉", "Am Freitag gehe ich zu Lisas Party."], ["Samstag", "nachmittags Arbeit · 20 Uhr Kino", "Am Samstag arbeite ich am Nachmittag, am Abend gehe ich ins Kino."], ["Sonntag", "11:30 Brunch mit Malte", "Am Sonntag um halb zwölf frühstücke ich mit Malte."]], foot: "Frei: Montagabend, Donnerstag 🙂" } }
  ],
  pruefung: {
    skill: "Schreiben, Teil 2", title: "Goethe A1 writing part 2: a short message (accept or decline)",
    about: "In <b>Schreiben Teil 2</b> you write a short message or email (about <b>30 words</b>) to a friend or a company, answering <b>three points</b> given in the task, e.g. thank for the invitation, say you can't come and why, suggest another day. Don't forget a greeting and a closing!",
    tips: ["Write about each of the three points: 1–2 sentences each.", "Start with [[Liebe … / Lieber …,]] or [[Hallo …,]] and end with [[Viele Grüße]] + your name.", "Use the verb in position 2 and time expressions: [[Am Samstag kann ich leider nicht.]]", "Reasons: [[Ich arbeite.]] · [[Ich habe einen Termin.]] · [[Ich bin krank.]]"],
    docs: [{ type: "postcard", caption: "✉️ A model answer: you can't come to the party", pic: "🎂", place: "Einladung", stamp: "💌", to: ["An: Lisa"], lines: [["Liebe Lisa,", "Dear Lisa,"], ["vielen Dank für die Einladung!", "thanks a lot for the invitation!"], ["Am Freitag kann ich leider nicht kommen. Ich bin in Hamburg.", "Unfortunately I can't come on Friday. I'm in Hamburg."], ["Hast du am Sonntag Zeit? Wir können zusammen frühstücken.", "Are you free on Sunday? We can have breakfast together."], ["Viele Grüße, Amaka", "Best wishes, Amaka"]] }],
    items: [
      { type: "mcq", q: "How do you start a message to your friend Jonas?", options: ["Lieber Jonas,", "Liebe Jonas,", "Sehr geehrter Jonas,"], answer: 0 },
      { type: "mcq", q: "Point: ‘say you can't come on Saturday’", options: ["Am Samstag kann ich leider nicht kommen.", "Am Samstag ich kann nicht kommen.", "Samstag nicht kommen."], answer: 0 },
      { type: "mcq", q: "Point: ‘give a reason’", options: ["Ich muss arbeiten.", "Ich arbeite gern.", "Arbeit ist gut."], answer: 0 },
      { type: "mcq", q: "Point: ‘suggest another day’", options: ["Hast du am Sonntag Zeit?", "Sonntag ist ein Tag.", "Ich habe Sonntag."], answer: 0 },
      { type: "mcq", q: "How do you end the message?", options: ["Viele Grüße, Amaka", "Auf Wiederhören, Amaka", "Gute Nacht, Amaka"], answer: 0 }
    ]
  },
  spiel: {
    title: "Uhrzeiten-Duell · clock duel",
    intro: "Which everyday time matches the clock time?",
    items: [
      { type: "mcq", q: "14:30", options: ["halb drei", "halb zwei", "drei Uhr dreißig"], answer: 0 },
      { type: "mcq", q: "9:45", options: ["Viertel vor zehn", "Viertel nach neun", "drei Viertel neun only"], answer: 0 },
      { type: "mcq", q: "18:20", options: ["zwanzig nach sechs", "zwanzig vor sechs", "halb sieben"], answer: 0 },
      { type: "mcq", q: "11:55", options: ["fünf vor zwölf", "fünf nach elf", "halb zwölf"], answer: 0 },
      { type: "mcq", q: "7:35", options: ["fünf nach halb acht", "fünf vor halb acht", "fünf nach halb sieben"], answer: 0 },
      { type: "mcq", q: "0:15", options: ["Viertel nach zwölf", "Viertel vor eins", "halb eins"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "card", style: "board", caption: "📺 Evening routines · tap a line", title: "DER ABEND IN DEUTSCHLAND", sub: "a few traditions", rows: [["18:00–19:00", "Abendbrot: bread, cheese, cold meat", "Um sechs oder sieben Uhr essen viele Familien Abendbrot."], ["20:00", "die Tagesschau: TV news since 1952", "Um zwanzig Uhr kommt die Tagesschau."], ["20:15", "the evening film starts on TV", "Um zwanzig Uhr fünfzehn beginnt der Film."], ["22:00", "Nachtruhe in many flats: be quiet!", "Ab zweiundzwanzig Uhr ist Nachtruhe."]], foot: "Sunday is a quiet day: most shops are closed." }
  ],
  culture: [
    { icon: "⏰", kind: "Landeskunde", t: "Pünktlichkeit", d: "Being on time matters, especially for appointments and work: arriving 5 minutes early is normal. With friends, 10–15 minutes late is usually OK, but send a message: [[Ich komme 10 Minuten später!]]" },
    { icon: "📅", kind: "Landeskunde", t: "Der Sonntag", d: "In Germany and Austria, shops are closed on Sundays (except bakeries for a few hours, petrol stations and stations). It's a day for family, walks, cake (<b>Kaffee und Kuchen</b>) and rest. Loud DIY on Sundays annoys the neighbours!" },
    { icon: "🕧", kind: "Sprache", t: "halb acht = 7:30", d: "German <b>halb</b> counts towards the next hour: ‘half (on the way to) eight’. In parts of eastern and southern Germany and Austria, people also say <b>viertel acht</b> (7:15) and <b>dreiviertel acht</b> (7:45)!" },
    { icon: "🎂", kind: "Übrigens", t: "Birthday rules", d: "In Germany, the birthday person often <b>invites</b> and pays: they bring cake to work and host the party. And never congratulate someone <b>before</b> their birthday: it's said to bring bad luck!" },
    { icon: "🙃", kind: "Klischee?", t: "« Germans plan everything weeks ahead. »", d: "Many people do use a <b>Terminkalender</b> and plan dinners well in advance. But spontaneous plans happen too, especially among young people: [[Hast du heute Abend Zeit?]]" }
  ],
  tips: [
    { icon: "🧱", t: "Time first? Verb still second!", d: "[[Am Samstag]] <b>habe</b> [[ich Zeit.]] The subject jumps behind the verb." },
    { icon: "🕧", t: "halb = half TO", d: "[[halb neun]] = 8:30. Think ‘halfway to nine’." },
    { icon: "📌", t: "am day, um time", d: "[[am Freitag um acht]]: big unit (day) first, small unit (time) second." }
  ],
  mistakes: [
    ["Am Samstag ich habe Zeit.", "Am Samstag habe ich Zeit.", "verb in position 2"],
    ["um Montag", "am Montag", "days: am"],
    ["am acht Uhr", "um acht Uhr", "clock times: um"],
    ["am Nacht", "in der Nacht", "exception"],
    ["halb acht (meaning 8:30)", "halb neun", "halb = to the next hour"],
    ["Es ist acht Uhren.", "Es ist acht Uhr.", "Uhr has no plural here"],
    ["Hast du Zeit am Samstag? (OK, but…)", "Hast du am Samstag Zeit?", "time before Zeit sounds more natural"],
    ["Ich treffe am Samstag. (meet)", "Wir treffen uns am Samstag.", "sich treffen"]
  ]
});
