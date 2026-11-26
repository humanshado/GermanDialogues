// Lektion 12 · Wir sind nach Wien gefahren! (Menschen A1, Modul 4, book pp. 67–70: Feste, Vergangenes)
// Topic: festivals and trips · seasons and months · talking about what happened
// Grammar: Perfekt with sein · temporal preposition im (+ month / season)
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l12", rubrique: 4, num: 12,
  title: "We went to Vienna!",
  titleFr: "Wir sind nach Wien gefahren!",
  pages: "Book pp. 67–70 · Feste, Vergangenes",
  opener: { fr: "Was ist denn hier passiert? — Wir haben gefeiert! Alle sind bis drei Uhr geblieben.", en: "What on earth happened here? — We had a party! Everyone stayed till three." },
  hero: { scene: "fete", people: { "Yuki": "f2", "Tomás": "m1", "Amaka": "f4" } },
  situations: [
    ["🎉", "Feste", "festivals: [[das Oktoberfest]], [[der Karneval]], [[das Weinfest]], [[der Weihnachtsmarkt]], [[Silvester]]"],
    ["🧳", "Reisen", "trips: [[Wir sind nach Wien gefahren.]] · [[Ich bin geflogen.]] · [[Wir sind drei Tage geblieben.]]"],
    ["🗓️", "Monate und Jahreszeiten", "[[im Januar]], [[im Sommer]], [[im Herbst]]…"],
    ["💥", "Was ist passiert?", "[[Was ist passiert?]] · [[Ich bin zu spät gekommen.]] · [[Er ist eingeschlafen.]]"],
    ["🧩", "Perfekt mit sein", "movement from A to B and change: [[gehen]] → [[ist gegangen]]"]
  ],
  goals: [
    "Talk about festivals and trips in the past: [[Im Sommer bin ich nach Wien gefahren.]]",
    "Use [[sein]] in the Perfekt with verbs of <b>movement</b> (A → B) and <b>change</b>: [[ist gefahren]], [[ist gekommen]], [[ist aufgestanden]], [[ist eingeschlafen]]",
    "Remember the special ones: [[sein]] → [[ist gewesen]], [[bleiben]] → [[ist geblieben]], [[passieren]] → [[ist passiert]]",
    "Name the months and seasons and use [[im]]: [[im Mai]], [[im Winter]]",
    "Ask [[Was ist passiert?]] and react with surprise",
    "Read short texts about festivals in D-A-CH"
  ],
  glance: [
    ["🗣️", "Kommunikation", "talking about festivals and trips · telling what happened"],
    ["🧩", "Grammatik", "Perfekt mit sein · haben or sein? · im + month / season"],
    ["🗂️", "Wortschatz", "months · seasons · festivals · travel verbs"],
    ["🔊", "Aussprache", "long and short vowels: Mai, Juli, Juni · the -er of Oktober, Winter"],
    ["⭐", "The phrase to learn first", "[[Im Sommer sind wir nach Wien gefahren. Wir sind eine Woche geblieben. Es war toll!]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "What happened here?", titleFr: "Sonntagmorgen · Was ist denn hier passiert?",
      note: "Sunday morning, after Yuki and Amaka's party. Listen to [[ist passiert]], [[sind gekommen]], [[ist geblieben]]: verbs with [[sein]].",
      scene: "appartement", people: { "Tomás": "m1", "Yuki": "f2", "Amaka": "f4" },
      lines: [
        ["Tomás", "Guten Morgen! Oh je, was ist denn hier passiert?", "Good morning! Oh dear, what on earth happened here?"],
        ["Yuki", "Wir haben Amakas Geburtstag gefeiert. Du bist ja so früh gegangen!", "We celebrated Amaka's birthday. You left so early!"],
        ["Tomás", "Ja, ich bin um elf nach Hause gefahren. Ich habe heute früh gearbeitet. Wie lange seid ihr geblieben?", "Yes, I went home at eleven. I worked early today. How long did you all stay?"],
        ["Amaka", "Bis drei! Dreißig Leute sind gekommen. Wir haben getanzt und gesungen.", "Till three! Thirty people came. We danced and sang."],
        ["Yuki", "Und Malte ist auf dem Sofa eingeschlafen. Er schläft immer noch!", "And Malte fell asleep on the sofa. He's still asleep!"],
        ["Tomás", "Ha! Na dann: Ich helfe euch beim Aufräumen.", "Ha! Well then: I'll help you tidy up."]
      ],
      glossary: [["Was ist passiert?", "What happened?"], ["gegangen (gehen)", "gone, left"], ["geblieben (bleiben)", "stayed"], ["gekommen (kommen)", "come"], ["eingeschlafen (einschlafen)", "fallen asleep"]]
    },
    {
      id: "d2", n: 2, title: "A weekend in Vienna", titleFr: "Im Kurs · Wir sind nach Wien gefahren",
      note: "Lisa tells the class about a trip. Listen to [[sind gefahren]], [[sind gelaufen]] and to [[haben … besichtigt]]: both helpers in one story.",
      scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Lisa": "f1" },
      lines: [
        ["Frau Lorenz", "Lisa, Sie waren im Urlaub. Wo sind Sie gewesen?", "Lisa, you were on holiday. Where have you been?"],
        ["Lisa", "Ich bin mit meinem Freund nach Wien gefahren. Mit dem Nachtzug!", "I went to Vienna with my boyfriend. On the night train!"],
        ["Frau Lorenz", "Toll! Wie lange sind Sie geblieben?", "Great! How long did you stay?"],
        ["Lisa", "Vier Tage. Wir sind viel gelaufen und haben das Schloss Schönbrunn besichtigt.", "Four days. We walked a lot and visited Schönbrunn Palace."],
        ["Frau Lorenz", "Und haben Sie Sachertorte gegessen?", "And did you eat Sachertorte?"],
        ["Lisa", "Natürlich! Und am Abend sind wir in die Oper gegangen. Es war wunderschön.", "Of course! And in the evening we went to the opera. It was beautiful."]
      ],
      glossary: [["der Urlaub", "the holiday, vacation"], ["gewesen (sein)", "been"], ["gefahren (fahren)", "gone, travelled"], ["gelaufen (laufen)", "walked"], ["besichtigt (besichtigen)", "visited (sights)"]]
    },
    {
      id: "d3", n: 3, title: "At the Oktoberfest", titleFr: "Im Büro · Warst du schon auf dem Oktoberfest?",
      note: "Jonas tells Emre about Munich. Listen to months with [[im]] and to [[war]] (the short past of sein).",
      scene: "bureau", people: { "Emre": "m3", "Jonas": "m5" },
      lines: [
        ["Emre", "Warst du schon mal auf dem Oktoberfest?", "Have you ever been to the Oktoberfest?"],
        ["Jonas", "Ja, letztes Jahr. Wir sind im September nach München geflogen.", "Yes, last year. We flew to Munich in September."],
        ["Emre", "Im September? Ich dachte, das Oktoberfest ist im Oktober!", "In September? I thought the Oktoberfest was in October!"],
        ["Jonas", "Nein, es beginnt im September und endet Anfang Oktober.", "No, it starts in September and ends at the beginning of October."],
        ["Emre", "Und wie war es?", "And what was it like?"],
        ["Jonas", "Lustig, aber sehr voll! Ich bin dreimal Karussell gefahren und habe zu viele Brezeln gegessen.", "Fun, but very crowded! I went on the rides three times and ate too many pretzels."]
      ],
      glossary: [["Warst du schon mal …?", "Have you ever been …?"], ["letztes Jahr", "last year"], ["geflogen (fliegen)", "flown"], ["Anfang Oktober", "at the beginning of October"], ["voll", "full, crowded"]]
    },
    {
      id: "d4", n: 4, title: "Late again!", titleFr: "Vor dem Kino · Warum bist du so spät?",
      note: "Malte is late for the film. Listen to [[ist aufgestanden]], [[bin … gerannt]], [[ist abgefahren]]: verbs of change and movement.",
      scene: "spectacle", people: { "Amaka": "f4", "Malte": "m2" },
      lines: [
        ["Amaka", "Malte! Der Film hat schon angefangen! Was ist passiert?", "Malte! The film has already started! What happened?"],
        ["Malte", "Entschuldigung! Ich bin nach der Arbeit eingeschlafen und zu spät aufgewacht.", "Sorry! I fell asleep after work and woke up too late."],
        ["Amaka", "Und dann?", "And then?"],
        ["Malte", "Dann bin ich zur Haltestelle gerannt, aber der Bus ist direkt vor mir abgefahren!", "Then I ran to the stop, but the bus left right in front of me!"],
        ["Amaka", "Oh nein! Und wie bist du gekommen?", "Oh no! And how did you get here?"],
        ["Malte", "Mit dem Fahrrad. Ich bin ganz schnell gefahren!", "By bike. I rode really fast!"]
      ],
      glossary: [["angefangen (anfangen)", "started"], ["aufgewacht (aufwachen)", "woken up"], ["gerannt (rennen)", "run"], ["abgefahren (abfahren)", "left"], ["Entschuldigung!", "Sorry!"]]
    },
    {
      id: "d5", n: 5, title: "New Year's Eve in Zurich", titleFr: "Am Telefon · Silvester in Zürich",
      note: "Yuki calls her friend Mio about New Year. Listen to the seasons and months, and to [[es war]].",
      scene: "fete", people: { "Yuki": "f2", "Mio": "f8" }, phone: ["Yuki", "Mio"],
      lines: [
        ["Mio", "Yuki! Frohes neues Jahr! Wie hast du Silvester gefeiert?", "Yuki! Happy New Year! How did you celebrate New Year's Eve?"],
        ["Yuki", "Danke, dir auch! Ich bin mit Freunden nach Zürich gefahren. Um Mitternacht haben wir das Feuerwerk am See gesehen.", "Thanks, you too! I went to Zurich with friends. At midnight we watched the fireworks by the lake."],
        ["Mio", "Wie schön! War es kalt?", "How lovely! Was it cold?"],
        ["Yuki", "Ja, sehr! Im Winter ist es in der Schweiz kalt. Aber wir haben Glühwein getrunken.", "Yes, very! In winter it's cold in Switzerland. But we drank mulled wine."],
        ["Mio", "Und wann kommst du wieder nach Japan?", "And when are you coming back to Japan?"],
        ["Yuki", "Im Frühling, im April. Zur Kirschblüte!", "In spring, in April. For the cherry blossom!"]
      ],
      glossary: [["Frohes neues Jahr!", "Happy New Year!"], ["Silvester", "New Year's Eve"], ["die Mitternacht", "midnight"], ["das Feuerwerk", "the fireworks"], ["der Glühwein", "mulled wine"]]
    }
  ],

  vocab: [
    { t: "der Januar", g: "m", en: "January", pic: "❄️", cat: "Monate", note: "Austria: [[der Jänner]]" },
    { t: "der Februar", g: "m", en: "February", pic: "🎭", cat: "Monate" },
    { t: "der März", g: "m", en: "March", pic: "🌱", cat: "Monate" },
    { t: "der April", g: "m", en: "April", pic: "🌷", cat: "Monate" },
    { t: "der Mai", g: "m", en: "May", pic: "🌼", cat: "Monate" },
    { t: "der Juni", g: "m", en: "June", pic: "🍓", cat: "Monate", note: "often [[Juno]] on the phone, to avoid confusion with Juli" },
    { t: "der Juli", g: "m", en: "July", pic: "🏖️", cat: "Monate" },
    { t: "der August", g: "m", en: "August", pic: "☀️", cat: "Monate", note: "stress: Au-GUST" },
    { t: "der September", g: "m", en: "September", pic: "🍎", cat: "Monate" },
    { t: "der Oktober", g: "m", en: "October", pic: "🎃", cat: "Monate" },
    { t: "der November", g: "m", en: "November", pic: "🌧️", cat: "Monate" },
    { t: "der Dezember", g: "m", en: "December", pic: "🎄", cat: "Monate" },
    { t: "der Frühling", pl: "die Frühlinge", g: "m", en: "spring", pic: "🌸", cat: "Jahreszeiten" },
    { t: "der Sommer", pl: "die Sommer", g: "m", en: "summer", pic: "☀️", cat: "Jahreszeiten" },
    { t: "der Herbst", pl: "die Herbste", g: "m", en: "autumn", pic: "🍂", cat: "Jahreszeiten" },
    { t: "der Winter", pl: "die Winter", g: "m", en: "winter", pic: "⛄", cat: "Jahreszeiten" },
    { t: "das Jahr", pl: "die Jahre", g: "n", en: "the year", pic: "📆", cat: "Jahreszeiten", note: "[[letztes Jahr]] · [[nächstes Jahr]]" },
    { t: "das Fest", pl: "die Feste", g: "n", en: "the festival, party", pic: "🎪", cat: "Feste" },
    { t: "die Party", pl: "die Partys", g: "f", en: "the party", pic: "🥳", cat: "Feste" },
    { t: "der Geburtstag", pl: "die Geburtstage", g: "m", en: "the birthday", pic: "🎂", cat: "Feste" },
    { t: "der Karneval", g: "m", en: "carnival", pic: "🎭", cat: "Feste", note: "also [[Fasching]], [[Fastnacht]]" },
    { t: "Weihnachten", en: "Christmas", pic: "🎄", cat: "Feste", note: "[[Frohe Weihnachten!]]" },
    { t: "Silvester", en: "New Year's Eve", pic: "🎆", cat: "Feste", note: "[[an Silvester]]" },
    { t: "Ostern", en: "Easter", pic: "🐣", cat: "Feste" },
    { t: "das Feuerwerk", pl: "die Feuerwerke", g: "n", en: "the fireworks", pic: "🎇", cat: "Feste" },
    { t: "der Urlaub", pl: "die Urlaube", g: "m", en: "the holiday", pic: "🏝️", cat: "Feste", note: "[[im Urlaub sein]]" },
    { t: "feiern", en: "to celebrate", pic: "🎉", cat: "Verben", note: "Perfekt: [[hat gefeiert]]" },
    { t: "tanzen", en: "to dance", pic: "💃", cat: "Verben" },
    { t: "gehen", en: "to go, walk", pic: "🚶", cat: "Verben", note: "Perfekt: [[ist gegangen]]" },
    { t: "kommen", en: "to come", pic: "👋", cat: "Verben", note: "Perfekt: [[ist gekommen]]" },
    { t: "fahren", en: "to go (by vehicle)", pic: "🚗", cat: "Verben", note: "Perfekt: [[ist gefahren]]" },
    { t: "fliegen", en: "to fly", pic: "✈️", cat: "Verben", note: "Perfekt: [[ist geflogen]]" },
    { t: "laufen", en: "to walk, run", pic: "🏃", cat: "Verben", note: "Perfekt: [[ist gelaufen]]" },
    { t: "bleiben", en: "to stay", pic: "🛋️", cat: "Verben", note: "Perfekt: [[ist geblieben]]" },
    { t: "passieren", en: "to happen", pic: "💥", cat: "Verben", note: "Perfekt: [[ist passiert]]" },
    { t: "einschlafen", en: "to fall asleep", pic: "😴", cat: "Verben", note: "Perfekt: [[ist eingeschlafen]]" },
    { t: "besichtigen", en: "to visit (a sight)", pic: "🏰", cat: "Verben", note: "Perfekt: [[hat besichtigt]]" }
  ],

  grammar: [
    {
      id: "g-sein",
      title: "The Perfekt with [[sein]]: [[Wir sind nach Wien gefahren.]]",
      body: [
        "Some verbs build the Perfekt with [[sein]] instead of [[haben]]. Same bracket: [[sein]] in position 2, participle at the end: [[Ich <b>bin</b> nach Hause <b>gegangen</b>.]]",
        "Which verbs? <b>1. Movement from A to B</b>: [[gehen]], [[kommen]], [[fahren]], [[fliegen]], [[laufen]], [[rennen]], [[abfahren]], [[ankommen]]. <b>2. Change of state</b>: [[aufstehen]], [[einschlafen]], [[aufwachen]], [[werden]]. <b>3. Plus</b>: [[sein]] → [[ist gewesen]], [[bleiben]] → [[ist geblieben]], [[passieren]] → [[ist passiert]].",
        "Most of these participles are irregular (ge…en): [[gegangen]], [[gekommen]], [[gefahren]], [[geflogen]], [[geblieben]]. In the dictionary they're marked with <b>ist</b> or <b>(s)</b>."
      ],
      info: [
        { type: "seinhaus", title: "🏠 Das sein-Haus · verbs that live with sein · tap a verb", note: "Tip: imagine moving <b>from one place to another</b> or <b>changing</b> (awake → asleep). These verbs ‘live in the sein-house’." },
        { type: "conj", title: "🔁 sein + Partizip · tap a form · quiz me", verbs: [
          { inf: "fahren → gefahren", en: "to go, travel", forms: ["ich bin |gefahren", "du bist |gefahren", "er ist |gefahren", "wir sind |gefahren", "ihr seid |gefahren", "sie sind |gefahren"] },
          { inf: "bleiben → geblieben", en: "to stay", forms: ["ich bin |geblieben", "du bist |geblieben", "er ist |geblieben", "wir sind |geblieben", "ihr seid |geblieben", "sie sind |geblieben"] }
        ] },
        { type: "sk", title: "🧱 Same bracket, with sein", head: { p1: "Position 1", v: "sein · Pos. 2", mf: "Mittelfeld", end: "Partizip II" }, rows: [
          { parts: [["Im Sommer", "p1"], ["sind", "v"], ["wir nach Wien", "mf"], ["gefahren.", "end"]], en: "In summer we went to Vienna." },
          { parts: [["Malte", "p1"], ["ist", "v"], ["auf dem Sofa", "mf"], ["eingeschlafen.", "end"]], en: "Malte fell asleep on the sofa." },
          { parts: [["Wie lange", "p1"], ["seid", "v"], ["ihr", "mf"], ["geblieben?", "end"]], en: "How long did you stay?" },
          { parts: [["Was", "p1"], ["ist", "v"], ["passiert?", "end"]], en: "What happened?" }
        ] }
      ],
      widget: {
        type: "combo", label: "haben or sein? · pick a person and an action",
        rows: [{ k: "ich", label: "ich" }, { k: "lisa", label: "Lisa" }, { k: "wir", label: "wir" }],
        cols: [{ k: "fahren", label: "🚗 nach Wien fahren" }, { k: "essen", label: "🍰 Kuchen essen" }, { k: "bleiben", label: "🛋️ zu Hause bleiben" }, { k: "aufstehen", label: "⏰ früh aufstehen" }],
        out: {
          "ich|fahren": ["Ich bin nach Wien gefahren.", "I went to Vienna.", "movement A → B: <b>sein</b>"], "ich|essen": ["Ich habe Kuchen gegessen.", "I ate cake.", "no movement: <b>haben</b>"], "ich|bleiben": ["Ich bin zu Hause geblieben.", "I stayed at home.", "bleiben: always <b>sein</b>"], "ich|aufstehen": ["Ich bin früh aufgestanden.", "I got up early.", "change of state: <b>sein</b>"],
          "lisa|fahren": ["Lisa ist nach Wien gefahren.", "Lisa went to Vienna."], "lisa|essen": ["Lisa hat Kuchen gegessen.", "Lisa ate cake."], "lisa|bleiben": ["Lisa ist zu Hause geblieben.", "Lisa stayed at home."], "lisa|aufstehen": ["Lisa ist früh aufgestanden.", "Lisa got up early."],
          "wir|fahren": ["Wir sind nach Wien gefahren.", "We went to Vienna."], "wir|essen": ["Wir haben Kuchen gegessen.", "We ate cake."], "wir|bleiben": ["Wir sind zu Hause geblieben.", "We stayed at home."], "wir|aufstehen": ["Wir sind früh aufgestanden.", "We got up early."]
        }
      }
    },
    {
      id: "g-hs",
      title: "[[haben]] or [[sein]]? A quick test",
      body: [
        "Ask: does the person <b>move from A to B</b> or <b>change state</b>? → [[sein]]. Everything else (doing, eating, buying, playing…) → [[haben]].",
        "Careful with the same verb root: [[Ich bin nach Hause gefahren.]] (A → B) but [[Ich habe ein Buch gekauft.]] Movement without a destination still often uses sein in everyday speech: [[Ich bin viel gelaufen.]]",
        "[[sein]] has a short past form, [[war]], which Germans use much more than [[ist gewesen]]: [[Wie war der Urlaub?]] · [[Ich war in Wien.]] (more in Lektion 19)."
      ],
      info: [
        { type: "compare", title: "⚖️ haben or sein?", cols: [
          { head: "haben", en: "doing something", color: "#0f7b6c", pic: "🛠️", lines: [["Ich habe getanzt.", "I danced."], ["Wir haben gefeiert.", "We celebrated."], ["Er hat Brezeln gegessen.", "He ate pretzels."], ["Sie hat Wien besichtigt.", "She visited Vienna."]] },
          { head: "sein", en: "A → B or change", color: "#7b4fb5", pic: "🚶➡️🏠", lines: [["Ich bin gegangen.", "I left."], ["Wir sind geflogen.", "We flew."], ["Er ist eingeschlafen.", "He fell asleep."], ["Was ist passiert?", "What happened?"]] }
        ], note: "Movement verbs from Lektion 10 too: [[Der Zug ist abgefahren.]] · [[Ich bin um acht angekommen.]] · [[Wir sind in Halle umgestiegen.]]" }
      ],
      widget: {
        type: "sort", label: "haben or sein?",
        cols: [{ k: "h", label: "🛠️ haben", color: "#0f7b6c" }, { k: "s", label: "🚶 sein", color: "#7b4fb5" }],
        items: [{ t: "gekommen", k: "s" }, { t: "gefeiert", k: "h" }, { t: "geflogen", k: "s" }, { t: "getrunken", k: "h" }, { t: "geblieben", k: "s" }, { t: "gekauft", k: "h" }, { t: "aufgewacht", k: "s" }, { t: "gesungen", k: "h" }, { t: "gewesen", k: "s" }, { t: "besichtigt", k: "h" }]
      }
    },
    {
      id: "g-im",
      title: "Months and seasons: [[im Mai]] · [[im Sommer]]",
      body: [
        "All months and seasons are <b>masculine</b> ([[der Mai]], [[der Winter]]), so ‘in’ + month/season = [[im]] (in + dem): [[im Januar]], [[im Herbst]].",
        "Compare the time prepositions: [[um]] + clock time ([[um acht]]), [[am]] + day / part of day ([[am Montag]], [[am Abend]]), [[im]] + month / season ([[im Juli]]), and the year with <b>no</b> preposition: [[2024 war ich in Wien.]] (or [[im Jahr 2024]]).",
        "Useful: [[Anfang / Mitte / Ende Mai]] (beginning / middle / end of May) · [[letztes Jahr]] · [[nächsten Sommer]]."
      ],
      info: [
        { type: "calendar", title: "📅 Die Monate und Jahreszeiten · tap to hear", note: "In German-speaking countries winter is December–February, spring March–May, summer June–August, autumn September–November." },
        { type: "ladder", title: "🪜 um · am · im · from small to big", levels: [
          { name: "um", en: "clock time", color: "#2f6db5", ex: ["um acht Uhr", "um Mitternacht"] },
          { name: "am", en: "day · part of day · date", color: "#0f7b6c", ex: ["am Samstag", "am Abend", "am Wochenende"] },
          { name: "im", en: "month · season", color: "#e8a317", ex: ["im Mai", "im Winter"] },
          { name: "—", en: "year (no preposition)", color: "#d0263d", ex: ["2025", "im Jahr 2025"], note: "never ‘in 2025’!" }
        ] }
      ],
      widget: {
        type: "sort", label: "um, am or im?",
        cols: [{ k: "um", label: "um", color: "#2f6db5" }, { k: "am", label: "am", color: "#0f7b6c" }, { k: "im", label: "im", color: "#e8a317" }],
        items: [{ t: "… Dezember", k: "im" }, { t: "… halb neun", k: "um" }, { t: "… Sonntag", k: "am" }, { t: "… Herbst", k: "im" }, { t: "… Nachmittag", k: "am" }, { t: "… Mitternacht", k: "um" }, { t: "… Frühling", k: "im" }, { t: "… Wochenende", k: "am" }]
      }
    }
  ],

  expressions: [
    { fn: "Über Feste und Reisen sprechen", fnEn: "festivals and trips", icon: "🧳", items: [
      ["Wo bist du / sind Sie gewesen?", "Where have you been?", "std", true],
      ["Ich bin nach … gefahren / geflogen.", "I went / flew to …", "std", true],
      ["Wie lange bist du geblieben?", "How long did you stay?", "du", true],
      ["Warst du schon mal auf dem Oktoberfest?", "Have you ever been to the Oktoberfest?", "du"],
      ["Es war toll / lustig / wunderschön / langweilig.", "It was great / fun / beautiful / boring.", "std", true]
    ] },
    { fn: "Was ist passiert?", fnEn: "what happened", icon: "💥", items: [
      ["Was ist (denn) passiert?", "What (on earth) happened?", "std", true],
      ["Ich bin zu spät aufgestanden.", "I got up too late.", "std"],
      ["Der Bus ist (schon) abgefahren.", "The bus has (already) left.", "std"],
      ["Oh nein! / Oh je!", "Oh no! / Oh dear!", "std", true]
    ] },
    { fn: "Glückwünsche", fnEn: "seasonal wishes", icon: "🎊", items: [
      ["Frohe Weihnachten!", "Merry Christmas!", "std", true],
      ["Frohes neues Jahr! · Guten Rutsch!", "Happy New Year! · (before New Year) Have a good slide into the new year!", "std", true],
      ["Frohe Ostern!", "Happy Easter!", "std"],
      ["Danke, dir / Ihnen auch!", "Thanks, you too!", "std"]
    ] }
  ],

  sounds: {
    intro: "The months: [[JaNUar]], [[FEbruar]], [[MÄRZ]], [[aPRIL]], [[MAI]], [[JUni]], [[JUli]], [[auGUST]], [[sepTEMber]], [[okTOber]], [[noVEMber]], [[deZEMber]]. Final <b>-er</b> sounds like a short ‘a’: [[Oktober]], [[Winter]], [[Sommer]].",
    letters: [
      { l: "-er", name: "[ɐ] · Winter", tip: "Don't roll the r at the end: [[der Winter]] sounds like ‘Winta’. Same in [[Oktober]], [[Sommer]], [[Feuer]].", ex: ["der Winter", "der Sommer", "der Oktober", "das Feuerwerk"] },
      { l: "Juni / Juli", name: "n / l", tip: "Easy to confuse! On the phone people say [[Juno]] and [[Julei]] to be clear.", ex: ["im Juni", "im Juli", "Juno", "Julei"] },
      { l: "ei · ie", name: "[aɪ] · [iː]", tip: "<b>ei</b> (and <b>ai</b> in [[Mai]]) = ‘eye’; <b>ie</b> = long ‘ee’. Many participles switch: [[bleiben]] (ei) → [[geblieben]] (ie), [[schreiben]] → [[geschrieben]].", ex: ["bleiben", "geblieben", "schreiben", "geschrieben"] }
    ],
    pairs: [
      { a: ["im Juni", "in June"], b: ["im Juli", "in July"], note: "n / l" },
      { a: ["Ich habe gefeiert.", "I celebrated."], b: ["Ich bin gefahren.", "I went."], note: "haben / sein" },
      { a: ["bleiben", "to stay"], b: ["geblieben", "stayed"], note: "ei / ie" },
      { a: ["Er ist gegangen.", "He has gone."], b: ["Er hat gegessen.", "He has eaten."], note: "ist / hat" },
      { a: ["der Sommer", "summer"], b: ["der Winter", "winter"], note: "o / i" }
    ]
  },
  classify: {
    label: "👂 hat oder ist?", q: "Listen: does the sentence use haben or sein?",
    options: ["🛠️ haben", "🚶 sein"],
    items: [{ say: "Wir sind nach Berlin gefahren.", a: 1 }, { say: "Wir haben in Berlin gegessen.", a: 0 }, { say: "Er ist früh aufgestanden.", a: 1 }, { say: "Er hat lange geschlafen.", a: 0 }, { say: "Sie ist zu Hause geblieben.", a: 1 }, { say: "Sie hat ein Fest gefeiert.", a: 0 }, { say: "Was ist passiert?", a: 1 }, { say: "Was hast du gemacht?", a: 0 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Tomás ist bis drei Uhr geblieben.", ok: false, explain: "Er ist um elf nach Hause gefahren." },
    { type: "mcq", tag: "Dialog 1", q: "Wo ist Malte eingeschlafen?", options: ["auf dem Sofa", "im Bus", "im Kino"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Lisa ist mit dem Nachtzug nach Wien gefahren.", ok: true },
    { type: "mcq", tag: "Dialog 2", q: "Wie lange ist Lisa in Wien geblieben?", options: ["vier Tage", "eine Woche", "zwei Tage"], answer: 0 },
    { type: "tf", tag: "Dialog 3", s: "Das Oktoberfest beginnt im September.", ok: true },
    { type: "mcq", tag: "Dialog 4", q: "Wie ist Malte zum Kino gekommen?", options: ["mit dem Fahrrad", "mit dem Bus", "zu Fuß"], answer: 0 },
    { type: "tf", tag: "Dialog 5", s: "Yuki fliegt im Herbst nach Japan.", ok: false, explain: "« Im Frühling, im April. »" },
    { type: "fill", tag: "sein / haben", sentence: "Wir ___ nach München geflogen.", options: ["sind", "haben", "hat"], answer: 0 },
    { type: "fill", tag: "sein / haben", sentence: "Ich ___ viel getanzt.", options: ["habe", "bin", "ist"], answer: 0 },
    { type: "fill", tag: "sein / haben", sentence: "Was ___ passiert?", options: ["ist", "hat", "sind"], answer: 0 },
    { type: "fill", tag: "sein / haben", sentence: "___ ihr lange geblieben?", options: ["Seid", "Habt", "Sind"], answer: 0 },
    { type: "fill", tag: "sein / haben", sentence: "Malte ___ um sieben aufgestanden.", options: ["ist", "hat", "bin"], answer: 0 },
    { type: "fill", tag: "Partizip", sentence: "Sie ist nach Hause ___.", options: ["gegangen", "gegeht", "gegingen"], answer: 0 },
    { type: "fill", tag: "Partizip", sentence: "Wo bist du ___?", options: ["gewesen", "geseint", "gewest"], answer: 0 },
    { type: "fill", tag: "im / am / um", sentence: "Mein Geburtstag ist ___ März.", options: ["im", "am", "um"], answer: 0 },
    { type: "fill", tag: "im / am / um", sentence: "Wir fahren ___ Sommer ans Meer.", options: ["im", "am", "in"], answer: 0 },
    { type: "type", tag: "Perfekt", q: "Put in the Perfekt: Ich komme um acht.", answers: ["Ich bin um acht gekommen."] },
    { type: "type", tag: "Perfekt", q: "Put in the Perfekt: Wir fliegen nach Wien.", answers: ["Wir sind nach Wien geflogen."] },
    { type: "type", tag: "Monate", q: "The month after Mai?", answers: ["Juni", "der Juni"] },
    { type: "reply", tag: "Reagieren", prompt: "Der Bus ist schon abgefahren!", options: ["Oh nein!", "Frohe Weihnachten!", "Gute Reise!"], answer: 0 },
    { type: "reply", tag: "Wünsche", prompt: "Frohes neues Jahr!", options: ["Danke, dir auch!", "Gute Besserung!", "Guten Appetit!"], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "Last year we went to Zurich.", words: ["Letztes", "Jahr", "sind", "wir", "nach", "Zürich", "gefahren."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "How long did you stay?", words: ["Wie", "lange", "bist", "du", "geblieben?"] },
    { type: "mcq", tag: "Wortschatz", q: "Was passt nicht?", options: ["der Sommer", "der Mai", "der Juli", "der August"], answer: 0, explain: "der Sommer is a season; the others are months." },
    { type: "listen", tag: "Hören", q: "When did the person go to Vienna?", say: "Im Oktober bin ich mit meiner Schwester nach Wien gefahren.", options: ["in October", "in August", "in November"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What happened?", say: "Ich bin zu spät aufgestanden und der Zug ist ohne mich abgefahren.", options: ["The person missed the train.", "The train was late.", "The person fell asleep on the train."], answer: 0 }
  ],

  roleplays: [
    { title: "🏰 Wie war der Urlaub?", brief: "A colleague asks about your holiday. You went to Salzburg.", memo: ["Ich bin nach … gefahren.", "Ich bin … Tage geblieben.", "Ich habe … besichtigt / gegessen.", "Es war …"], partner: "m5", you: "f4",
      turns: [
        { them: "Du warst im Urlaub! Wo bist du gewesen?", themEn: "You were on holiday! Where have you been?", hint: "You went to Salzburg by train.", you: "Ich bin mit dem Zug nach Salzburg gefahren.", youEn: "I went to Salzburg by train." },
        { them: "Wie lange bist du geblieben?", themEn: "How long did you stay?", hint: "A week.", you: "Eine Woche.", youEn: "A week." },
        { them: "Was hast du gemacht?", themEn: "What did you do?", hint: "You visited the castle and ate a lot of cake.", you: "Ich habe die Burg besichtigt und viel Kuchen gegessen.", youEn: "I visited the castle and ate a lot of cake." },
        { them: "Und wie war es?", themEn: "And how was it?", hint: "It was beautiful.", you: "Es war wunderschön!", youEn: "It was beautiful!" }
      ] },
    { title: "⏰ Zu spät!", brief: "You're very late for a meeting with a friend. Explain what happened.", memo: ["Entschuldigung!", "Ich bin … aufgewacht.", "Der Bus ist … abgefahren."], partner: "f1", you: "m2",
      turns: [
        { them: "Da bist du ja endlich! Was ist passiert?", themEn: "There you are at last! What happened?", hint: "Apologise: you woke up too late.", you: "Entschuldigung! Ich bin zu spät aufgewacht.", youEn: "Sorry! I woke up too late." },
        { them: "Und dann?", themEn: "And then?", hint: "The bus left right in front of you.", you: "Dann ist der Bus direkt vor mir abgefahren.", youEn: "Then the bus left right in front of me." },
        { them: "Oh je! Wie bist du gekommen?", themEn: "Oh dear! How did you get here?", hint: "You walked.", you: "Ich bin zu Fuß gegangen.", youEn: "I walked." }
      ] }
  ],

  projekte: [
    { title: "Projekt · Feste in D-A-CH", intro: "Present a festival from Germany, Austria or Switzerland (or from your country) as a fact card.",
      steps: [["Vorbereitung", ["Choose a festival: Oktoberfest, Karneval, Basler Fasnacht, Wiener Opernball, a Weihnachtsmarkt…", "Find: where, when (month / season), what people do, what they eat."]], ["Durchführung", ["Make a fact card like the model.", "Write 3 sentences in the Perfekt as if you were there: [[Ich bin … gefahren. Ich habe … gegessen.]]"]], ["Präsentation", ["Present the festival: [[Das Fest ist im … in … Man …]]", "Vote: which festival would the class like to visit?"]]],
      phrases: ["Das Fest ist im … in …", "Man isst / trinkt …", "Ich bin … gefahren.", "Es war …"],
      model: { type: "card", style: "label", caption: "🎪 Fact card · tap a line", title: "DIE BASLER FASNACHT", sub: "Basel · Schweiz", rows: [["Wann?", "im Februar oder März", "Die Basler Fasnacht ist im Februar oder im März."], ["Wie lange?", "drei Tage, 72 Stunden", "Sie dauert genau drei Tage."], ["Beginn", "Montag, 4 Uhr morgens", "Sie beginnt am Montag um vier Uhr morgens: das ist der Morgestraich."], ["Was macht man?", "Masken, Trommeln, Piccolo", "Die Leute tragen Masken und spielen Trommel und Piccolo."], ["Essen", "Mehlsuppe, Käsekuchen", "Man isst Mehlsuppe und Zwiebelkuchen."]], foot: "Seit 2017 UNESCO-Kulturerbe 🥁" } }
  ],
  pruefung: {
    skill: "Sprechen, Teil 1", title: "Goethe A1 speaking part 1: introducing yourself",
    about: "In <b>Sprechen Teil 1</b> you introduce yourself to the group using key words on a card: <b>Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby</b>. Then the examiner asks you to <b>spell</b> a word or say a <b>number</b> (phone number, date…).",
    tips: ["Practise one sentence per key word until it's automatic.", "A date or a birthday often comes up: [[Mein Geburtstag ist im Mai, am zwölften Mai.]]", "If you don't understand: [[Können Sie das bitte wiederholen?]]"],
    docs: [{ type: "card", style: "label", caption: "🪪 The key words", title: "SICH VORSTELLEN", sub: "Goethe A1 · Sprechen Teil 1", rows: [["Name?", "Ich heiße …"], ["Alter?", "Ich bin … Jahre alt."], ["Land?", "Ich komme aus …"], ["Wohnort?", "Ich wohne in …"], ["Sprachen?", "Ich spreche …"], ["Beruf?", "Ich bin … von Beruf."], ["Hobby?", "Ich … gern."]] }],
    items: [
      { type: "mcq", q: "Examiner: « Wann haben Sie Geburtstag? »", options: ["Im Mai.", "Um Mai.", "Am Mai."], answer: 0 },
      { type: "mcq", q: "« Was haben Sie letztes Wochenende gemacht? »", options: ["Ich bin nach Hamburg gefahren.", "Ich habe nach Hamburg gefahren.", "Ich fahre gestern Hamburg."], answer: 0 },
      { type: "mcq", q: "« Wo wohnen Sie? »", options: ["Ich wohne in Leipzig.", "Ich bin Leipzig gewohnt.", "Ich wohne nach Leipzig."], answer: 0 },
      { type: "mcq", q: "You didn't understand the question:", options: ["Können Sie das bitte wiederholen?", "Was ist passiert?", "Gute Reise!"], answer: 0 }
    ]
  },
  spiel: {
    title: "Das sein-Haus · who lives in the house?",
    intro: "Which verb builds its Perfekt with sein?",
    items: [
      { type: "mcq", q: "Which one takes sein?", options: ["kommen", "kaufen", "kochen"], answer: 0 },
      { type: "mcq", q: "Which one takes sein?", options: ["einschlafen", "schlafen", "schreiben"], answer: 0 },
      { type: "mcq", q: "Which one takes sein?", options: ["bleiben", "besuchen", "bestellen"], answer: 0 },
      { type: "mcq", q: "Which one takes haben?", options: ["tanzen", "fliegen", "laufen"], answer: 0 },
      { type: "mcq", q: "Which one takes haben?", options: ["feiern", "passieren", "ankommen"], answer: 0 },
      { type: "mcq", q: "Which one takes sein?", options: ["aufstehen", "aufräumen", "anrufen"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "timeline", title: "🎉 A year of festivals in D-A-CH", ends: ["Januar", "", "Dezember"], items: [
      { x: 4, fr: "Silvester / Neujahr", en: "New Year", pic: "🎆" }, { x: 14, fr: "Karneval im Februar", en: "carnival", pic: "🎭" },
      { x: 28, fr: "Ostern im März oder April", en: "Easter", pic: "🐣" }, { x: 48, fr: "Sommerfeste im Juni und Juli", en: "summer festivals", pic: "🎪" },
      { x: 70, fr: "Oktoberfest im September", en: "Oktoberfest", pic: "🍺" }, { x: 94, fr: "Weihnachtsmärkte im Dezember", en: "Christmas markets", pic: "🎄" }
    ] }
  ],
  culture: [
    { icon: "🍺", kind: "Landeskunde", t: "Das Oktoberfest", d: "Munich's <b>Wiesn</b> is the world's biggest folk festival: about 16 days, from mid/late September to the first Sunday in October. Millions of visitors, beer tents, rides, <b>Brezeln</b> and roast chicken (<b>Hendl</b>). Many people wear <b>Dirndl</b> and <b>Lederhosen</b>." },
    { icon: "🎭", kind: "Landeskunde", t: "Karneval, Fasching, Fastnacht", d: "In February, the Rhineland (Cologne, Mainz, Düsseldorf) celebrates <b>Karneval</b> with parades and costumes: [[Kölle Alaaf!]] In Bavaria and Austria it's <b>Fasching</b>, in the south-west <b>Fastnacht</b>, and Basel has its famous <b>Fasnacht</b>." },
    { icon: "🎄", kind: "Landeskunde", t: "Weihnachtsmärkte", d: "From late November, almost every town has a Christmas market with <b>Glühwein</b>, gingerbread (<b>Lebkuchen</b>) and crafts. The most famous: Nuremberg, Dresden (<b>Striezelmarkt</b>, one of the oldest), Vienna." },
    { icon: "🇦🇹", kind: "D-A-CH", t: "Jänner und Feber", d: "In Austria January is <b>Jänner</b> and sometimes February is <b>Feber</b>. In Switzerland, the national day is the <b>1. August</b>, with bonfires and fireworks." },
    { icon: "🙃", kind: "Klischee?", t: "« The Oktoberfest is in October. »", d: "Mostly not! It starts in September (the weather is better) and ends in early October. And most Germans have never been: it's mainly a Munich and tourist event." }
  ],
  tips: [
    { icon: "🏠", t: "The sein-house", d: "Movement A → B and change → [[sein]]. Plus [[sein]], [[bleiben]], [[passieren]]. Everything else → [[haben]]." },
    { icon: "📒", t: "Learn with ist", d: "Learn: [[fahren – ist gefahren]], [[kommen – ist gekommen]], [[bleiben – ist geblieben]]." },
    { icon: "📅", t: "um · am · im", d: "[[um 8]] · [[am Montag]] · [[im Mai]] · year: no preposition." }
  ],
  mistakes: [
    ["Ich habe nach Wien gefahren.", "Ich bin nach Wien gefahren.", "movement → sein"],
    ["Er hat zu Hause geblieben.", "Er ist zu Hause geblieben.", "bleiben → sein"],
    ["Was hat passiert?", "Was ist passiert?", "passieren → sein"],
    ["Ich bin gegessen.", "Ich habe gegessen.", "no movement → haben"],
    ["Wir sind gegeht.", "Wir sind gegangen.", "gehen → gegangen"],
    ["in Mai", "im Mai", "im + month"],
    ["am Sommer", "im Sommer", "im + season"],
    ["in 2024 war ich in Wien", "2024 war ich in Wien.", "year: no preposition"]
  ]
});
