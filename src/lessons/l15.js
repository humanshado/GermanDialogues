// Lektion 15 · Mein Viertel gefällt mir! (Menschen A1, Modul 5, book pp. 83–86: In der Stadt)
// Topic: your neighbourhood · rating a place · asking about facilities · a blog about a district
// Grammar: verbs with the Dativ (gefallen, gehören, helfen, danken, schmecken, passen) · personal pronouns in the Dativ (mir, dir, ihm…)
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l15", rubrique: 5, num: 15,
  title: "I like my neighbourhood!",
  titleFr: "Mein Viertel gefällt mir!",
  pages: "Book pp. 83–86 · In der Stadt",
  opener: { fr: "Wie gefällt dir dein neues Viertel? — Es gefällt mir sehr gut! Hier ist immer etwas los.", en: "How do you like your new neighbourhood? — I like it a lot! There's always something going on here." },
  hero: { scene: "rue", people: { "Amaka": "f4", "Emre": "m3", "Yuki": "f2" } },
  situations: [
    ["🏘️", "Mein Viertel", "your area: [[das Viertel]], [[der Stadtteil]], [[das Zentrum]], [[am Stadtrand]], [[auf dem Land]]"],
    ["🏊", "Einrichtungen", "facilities: [[das Schwimmbad]], [[die Bibliothek]], [[der Spielplatz]], [[das Fitnessstudio]], [[der Markt]]"],
    ["👍", "Bewerten", "[[Das Viertel gefällt mir.]] · [[Hier ist immer etwas los.]] · [[Mir gefällt es hier nicht.]]"],
    ["❓", "Nach Einrichtungen fragen", "[[Gibt es hier ein Schwimmbad?]] · [[Wo kann man hier gut essen?]]"],
    ["🧩", "Dativ-Verben", "[[gefallen]], [[gehören]], [[helfen]], [[danken]], [[schmecken]], [[passen]] + [[mir]], [[dir]], [[ihm]], [[ihr]]…"]
  ],
  goals: [
    "Name facilities in town: [[die Bibliothek]], [[das Schwimmbad]], [[der Spielplatz]], [[das Theater]], [[die Kneipe]]…",
    "Ask what there is in an area: [[Gibt es hier in der Nähe einen Markt?]] · [[Was kann man hier machen?]]",
    "Say what you like and don't like about a place: [[Der Park gefällt mir.]] · [[Die Straßen gefallen mir nicht.]]",
    "Use verbs with the Dativ: [[Das gehört mir.]] · [[Kannst du mir helfen?]] · [[Das schmeckt ihm.]] · [[Passt dir Freitag?]]",
    "Use the Dativ pronouns [[mir]], [[dir]], [[ihm]], [[ihr]], [[uns]], [[euch]], [[ihnen]], [[Ihnen]]",
    "Read a short blog post about a district"
  ],
  glance: [
    ["🗣️", "Kommunikation", "rating a place · asking about facilities · talking about your neighbourhood"],
    ["🧩", "Grammatik", "Verben mit Dativ · Personalpronomen im Dativ"],
    ["🗂️", "Wortschatz", "facilities and places · city vs countryside · adjectives for places"],
    ["🔊", "Aussprache", "long vowels in mir, dir, ihr · ihm (m) vs ihn (n) · gefällt / gefallen"],
    ["⭐", "The phrase to learn first", "[[Wie gefällt dir dein Viertel? — Es gefällt mir sehr gut!]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "How do you like it here?", titleFr: "Auf dem Markt · Wie gefällt dir Plagwitz?",
      note: "Amaka has moved to a new district. She meets Emre at the market. Listen to [[gefällt dir]] / [[gefällt mir]]: the thing you like is the subject!",
      scene: "marche", people: { "Emre": "m3", "Amaka": "f4" },
      lines: [
        ["Emre", "Hallo Amaka! Du wohnst jetzt in Plagwitz, oder? Wie gefällt dir das Viertel?", "Hi Amaka! You live in Plagwitz now, don't you? How do you like the area?"],
        ["Amaka", "Es gefällt mir super! Hier ist immer etwas los: Cafés, Galerien, Konzerte …", "I love it! There's always something going on here: cafés, galleries, concerts …"],
        ["Emre", "Und der Kanal! Am Wasser ist es im Sommer wunderschön.", "And the canal! By the water it's beautiful in summer."],
        ["Amaka", "Ja, die Kanäle gefallen mir am besten. Und der Markt hier am Samstag.", "Yes, I like the canals best. And the market here on Saturdays."],
        ["Emre", "Gibt es auch etwas, was dir nicht gefällt?", "Is there anything you don't like?"],
        ["Amaka", "Hm, die Mieten! Sie sind in den letzten Jahren sehr teuer geworden.", "Hm, the rents! They've become very expensive in the last few years."]
      ],
      glossary: [["das Viertel", "the neighbourhood, district"], ["Wie gefällt dir …?", "How do you like …?"], ["Es gefällt mir.", "I like it."], ["Hier ist immer etwas los.", "There's always something going on here."], ["der Kanal", "the canal"]]
    },
    {
      id: "d2", n: 2, title: "Is there a swimming pool here?", titleFr: "Im Bürgerbüro · Gibt es hier ein Schwimmbad?",
      note: "Frau Kaya has just moved in with her daughter Selin. She asks about facilities. Listen to [[Gibt es hier …?]] and to [[Ihnen]] (formal Dativ).",
      scene: "bureau", staff: "Mitarbeiter", people: { "Mitarbeiter": "m6", "Frau Kaya": "f5", "Selin": "k2" },
      lines: [
        ["Frau Kaya", "Guten Tag! Wir sind neu in Leipzig. Können Sie uns ein paar Informationen geben?", "Hello! We're new in Leipzig. Can you give us some information?"],
        ["Mitarbeiter", "Gern. Hier ist eine Broschüre für Neubürger. Was suchen Sie denn?", "Of course. Here's a brochure for new residents. What are you looking for?"],
        ["Selin", "Gibt es hier ein Schwimmbad?", "Is there a swimming pool here?"],
        ["Mitarbeiter", "Ja, ganz in der Nähe, in der Schwimmhalle Nord. Und im Sommer gibt es auch Seen.", "Yes, very close by, the Nord swimming hall. And in summer there are lakes too."],
        ["Frau Kaya", "Und eine Bibliothek? Meine Tochter liest sehr gern.", "And a library? My daughter loves reading."],
        ["Mitarbeiter", "Die Stadtbibliothek ist im Zentrum. Der Ausweis für Kinder ist kostenlos. Hilft Ihnen das?", "The city library is in the centre. A card for children is free. Does that help you?"],
        ["Frau Kaya", "Ja, sehr! Vielen Dank.", "Yes, a lot! Thank you very much."],
        ["Mitarbeiter", "Gern geschehen. Ich wünsche Ihnen eine gute Zeit in Leipzig!", "You're welcome. I wish you a good time in Leipzig!"]
      ],
      glossary: [["Gibt es hier …?", "Is there … here?"], ["die Broschüre", "the brochure"], ["das Schwimmbad / die Schwimmhalle", "the swimming pool"], ["die Bibliothek", "the library"], ["der Ausweis", "the card, ID"], ["Hilft Ihnen das?", "Does that help you?"]]
    },
    {
      id: "d3", n: 3, title: "Whose is this?", titleFr: "Im Park · Gehört der Ball dir?",
      note: "A ball lands at Yuki's feet. Listen to [[gehören]] + Dativ: [[Gehört der Ball dir?]] · [[Er gehört ihm.]]",
      scene: "jardin", people: { "Yuki": "f2", "Selin": "k2", "Jonas": "m5" },
      lines: [
        ["Yuki", "Oh, ein Ball! Gehört der Ball dir?", "Oh, a ball! Is this ball yours?"],
        ["Selin", "Nein, er gehört mir nicht. Ich glaube, er gehört ihm, dem Mann da.", "No, it's not mine. I think it belongs to him, that man over there."],
        ["Jonas", "Ja, der gehört mir! Danke! Oh, hallo Yuki!", "Yes, it's mine! Thanks! Oh, hi Yuki!"],
        ["Yuki", "Jonas! Spielst du hier oft Fußball?", "Jonas! Do you often play football here?"],
        ["Jonas", "Jeden Sonntag mit Kollegen. Der Park gefällt uns sehr. Möchtest du mitspielen?", "Every Sunday with colleagues. We really like the park. Would you like to join in?"],
        ["Yuki", "Fußball? Nein danke, das ist nichts für mich. Aber ich schaue euch gern zu!", "Football? No thanks, that's not my thing. But I'm happy to watch you!"]
      ],
      glossary: [["gehören + Dativ", "to belong to"], ["Gehört das dir?", "Is that yours?"], ["ihm", "(to) him"], ["uns", "(to) us"], ["zuschauen", "to watch"]]
    },
    {
      id: "d4", n: 4, title: "City or countryside?", titleFr: "Im Café · Stadt oder Land?",
      note: "Lisa grew up in a village. She and Tomás compare city and country life. Listen to the pros and cons and to [[gefallen]] in the plural: [[gefallen]].",
      scene: "cafe", people: { "Lisa": "f1", "Tomás": "m1" },
      lines: [
        ["Tomás", "Lisa, du kommst doch vom Land, oder? Was ist besser: Stadt oder Land?", "Lisa, you're from the countryside, aren't you? What's better: city or country?"],
        ["Lisa", "Ich bin in einem Dorf mit dreihundert Einwohnern groß geworden. Die Natur dort gefällt mir sehr.", "I grew up in a village with three hundred inhabitants. I really like the nature there."],
        ["Tomás", "Und was gefällt dir nicht?", "And what don't you like?"],
        ["Lisa", "Es gibt keinen Supermarkt, kein Kino, und der Bus fährt nur zweimal am Tag!", "There's no supermarket, no cinema, and the bus only runs twice a day!"],
        ["Tomás", "Oh, das ist nichts für mich. Mir gefallen große Städte: die Museen, die Restaurants, die Leute …", "Oh, that's not for me. I like big cities: the museums, the restaurants, the people …"],
        ["Lisa", "Aber die Stadt ist laut und hektisch! Am Wochenende fahre ich gern zu meinen Eltern. Da ist es so ruhig.", "But the city is noisy and hectic! At weekends I like going to my parents'. It's so quiet there."]
      ],
      glossary: [["vom Land", "from the countryside"], ["das Dorf", "the village"], ["der Einwohner", "the inhabitant"], ["die Natur", "nature"], ["hektisch", "hectic"]]
    },
    {
      id: "d5", n: 5, title: "Can you help me?", titleFr: "Im Treppenhaus · Kannst du mir helfen?",
      note: "Malte brings Amaka a plant for her new flat. Listen to [[helfen]], [[danken]], [[passen]] and [[schenken]] with the Dativ.",
      scene: "maison", people: { "Malte": "m2", "Amaka": "f4" },
      lines: [
        ["Malte", "Amaka, kannst du mir mal helfen? Die Pflanze ist ganz schön schwer!", "Amaka, can you give me a hand? The plant's really heavy!"],
        ["Amaka", "Oh, eine Pflanze! Für mich?", "Oh, a plant! For me?"],
        ["Malte", "Ja, ich schenke dir eine Pflanze für deine neue Wohnung. Gefällt sie dir?", "Yes, I'm giving you a plant for your new flat. Do you like it?"],
        ["Amaka", "Sie gefällt mir sehr! Ich danke dir. Sie passt super auf den Balkon.", "I love it! Thank you. It'll fit perfectly on the balcony."],
        ["Malte", "Gern. Und wann ist die Einweihungsparty? Passt dir Samstag?", "You're welcome. And when's the housewarming party? Does Saturday suit you?"],
        ["Amaka", "Samstag passt mir gut! Ich schreibe euch allen eine Nachricht.", "Saturday suits me fine! I'll send you all a message."]
      ],
      glossary: [["Kannst du mir helfen?", "Can you help me?"], ["schwer", "heavy"], ["schenken", "to give (as a present)"], ["Ich danke dir.", "Thank you."], ["Passt dir Samstag?", "Does Saturday suit you?"], ["die Einweihungsparty", "the housewarming party"]]
    }
  ],

  vocab: [
    { t: "das Viertel", pl: "die Viertel", g: "n", en: "the neighbourhood, quarter", pic: "🏘️", cat: "Die Stadt" },
    { t: "der Stadtteil", pl: "die Stadtteile", g: "m", en: "the district", pic: "🗺️", cat: "Die Stadt" },
    { t: "das Zentrum", pl: "die Zentren", g: "n", en: "the centre", pic: "🎯", cat: "Die Stadt", note: "[[im Zentrum]]" },
    { t: "der Stadtrand", g: "m", en: "the outskirts", pic: "🏡", cat: "Die Stadt", note: "[[am Stadtrand]]" },
    { t: "das Dorf", pl: "die Dörfer", g: "n", en: "the village", pic: "🛖", cat: "Die Stadt" },
    { t: "das Land", g: "n", en: "the countryside", pic: "🌾", cat: "Die Stadt", note: "[[auf dem Land]] · also = country" },
    { t: "der Einwohner", pl: "die Einwohner", g: "m", en: "the inhabitant", pic: "🧑‍🤝‍🧑", cat: "Die Stadt", note: "[[die Einwohnerin]]" },
    { t: "die Bibliothek", pl: "die Bibliotheken", g: "f", en: "the library", pic: "📚", cat: "Einrichtungen" },
    { t: "das Schwimmbad", pl: "die Schwimmbäder", g: "n", en: "the swimming pool", pic: "🏊", cat: "Einrichtungen" },
    { t: "der Spielplatz", pl: "die Spielplätze", g: "m", en: "the playground", pic: "🛝", cat: "Einrichtungen" },
    { t: "das Fitnessstudio", pl: "die Fitnessstudios", g: "n", en: "the gym", pic: "🏋️", cat: "Einrichtungen" },
    { t: "der Markt", pl: "die Märkte", g: "m", en: "the market", pic: "🧺", cat: "Einrichtungen" },
    { t: "das Theater", pl: "die Theater", g: "n", en: "the theatre", pic: "🎭", cat: "Einrichtungen" },
    { t: "die Kneipe", pl: "die Kneipen", g: "f", en: "the pub, bar", pic: "🍻", cat: "Einrichtungen" },
    { t: "das Restaurant", pl: "die Restaurants", g: "n", en: "the restaurant", pic: "🍽️", cat: "Einrichtungen" },
    { t: "das Café", pl: "die Cafés", g: "n", en: "the café", pic: "☕", cat: "Einrichtungen" },
    { t: "die Galerie", pl: "die Galerien", g: "f", en: "the gallery", pic: "🖼️", cat: "Einrichtungen" },
    { t: "der Kindergarten", pl: "die Kindergärten", g: "m", en: "the nursery school", pic: "🧸", cat: "Einrichtungen", note: "also [[die Kita]]" },
    { t: "das Einkaufszentrum", pl: "die Einkaufszentren", g: "n", en: "the shopping centre", pic: "🛍️", cat: "Einrichtungen" },
    { t: "der See", pl: "die Seen", g: "m", en: "the lake", pic: "🏞️", cat: "Natur", note: "≠ [[die See]] (the sea)" },
    { t: "der Fluss", pl: "die Flüsse", g: "m", en: "the river", pic: "🌊", cat: "Natur" },
    { t: "der Wald", pl: "die Wälder", g: "m", en: "the forest", pic: "🌲", cat: "Natur" },
    { t: "die Natur", g: "f", en: "nature", pic: "🍃", cat: "Natur" },
    { t: "die Pflanze", pl: "die Pflanzen", g: "f", en: "the plant", pic: "🪴", cat: "Natur" },
    { t: "gefallen", en: "to please (= to like)", pic: "👍", cat: "Dativ-Verben", note: "[[Das gefällt mir.]] · [[es gefällt]] (a → ä)" },
    { t: "gehören", en: "to belong to", pic: "🏷️", cat: "Dativ-Verben", note: "[[Das gehört mir.]]" },
    { t: "helfen", en: "to help", pic: "🤝", cat: "Dativ-Verben", note: "[[Ich helfe dir.]] · [[du hilfst]]" },
    { t: "danken", en: "to thank", pic: "🙏", cat: "Dativ-Verben", note: "[[Ich danke Ihnen.]]" },
    { t: "passen", en: "to suit; to fit", pic: "🧩", cat: "Dativ-Verben", note: "[[Passt dir Montag?]]" },
    { t: "schmecken", en: "to taste (good)", pic: "😋", cat: "Dativ-Verben", note: "[[Schmeckt es dir?]]" },
    { t: "schenken", en: "to give (as a gift)", pic: "🎁", cat: "Dativ-Verben", note: "[[Ich schenke dir ein Buch.]]" },
    { t: "hektisch", en: "hectic", pic: "🌀", cat: "Adjektive" },
    { t: "schön", en: "beautiful, nice", pic: "🌺", cat: "Adjektive" },
    { t: "langweilig", en: "boring", pic: "🥱", cat: "Adjektive" },
    { t: "interessant", en: "interesting", pic: "🤩", cat: "Adjektive" },
    { t: "sicher", en: "safe", pic: "🛡️", cat: "Adjektive" }
  ],

  grammar: [
    {
      id: "g-gefallen",
      title: "[[gefallen]]: [[Das Viertel gefällt mir.]] = I like the neighbourhood",
      body: [
        "[[gefallen]] works ‘backwards’: the thing you like is the <b>subject</b> and the person is in the <b>Dativ</b>: [[Der Park gefällt mir.]] (lit. ‘The park pleases me.’)",
        "So the verb agrees with the <b>thing</b>: one thing → [[gefällt]] · several things → [[gefallen]]: [[Die Cafés gefallen mir.]] Question: [[Wie gefällt dir …?]] · [[Gefällt Ihnen Leipzig?]]",
        "[[gefallen]] is for things you see and experience (a town, a flat, clothes, a film). For food use [[schmecken]] ([[Der Kuchen schmeckt mir.]]); for things you like in general you can still say [[Ich mag …]]."
      ],
      info: [
        { type: "sk", title: "🔄 Who likes what? The thing is the subject", head: { p1: "Position 1", v: "Verb · Pos. 2", mf: "Dativ (person)", end: "…" }, rows: [
          { parts: [["Der Park", "p1"], ["gefällt", "v"], ["mir", "mf"]], en: "I like the park." },
          { parts: [["Die Cafés", "p1"], ["gefallen", "v"], ["uns", "mf"], ["sehr.", "end"]], en: "We like the cafés a lot." },
          { parts: [["Wie", "p1"], ["gefällt", "v"], ["dir", "mf"], ["Leipzig?", "end"]], en: "How do you like Leipzig?" },
          { parts: [["Mir", "p1"], ["gefällt", "v"], ["die Natur", "mf"], ["am besten.", "end"]], en: "I like nature best." }
        ], note: "Position 1 can also be the Dativ: [[Mir gefällt …]] (stressing ‘me’)." },
        { type: "scale", title: "👍 How much do you like it?", colors: ["#d0263d", "#1f8a4c"], items: [
          { v: 4, fr: "Das gefällt mir gar nicht.", en: "I don't like it at all.", pic: "😖" }, { v: 28, fr: "Das gefällt mir nicht so.", en: "I don't really like it.", pic: "😕" },
          { v: 55, fr: "Das gefällt mir.", en: "I like it.", pic: "🙂" }, { v: 78, fr: "Das gefällt mir sehr gut.", en: "I like it a lot.", pic: "😃" }, { v: 96, fr: "Das gefällt mir am besten!", en: "I like that best!", pic: "😍" }
        ], ends: ["👎", "❤️"] }
      ],
      widget: {
        type: "combo", label: "gefällt or gefallen? · pick a person and a thing",
        rows: [{ k: "ich", label: "ich → mir" }, { k: "du", label: "du → dir (Frage)" }, { k: "er", label: "Tomás → ihm" }, { k: "wir", label: "wir → uns" }],
        cols: [{ k: "park", label: "🌳 der Park" }, { k: "stadt", label: "🏙️ die Stadt" }, { k: "cafes", label: "☕ die Cafés (Pl.)" }],
        out: {
          "ich|park": ["Der Park gefällt mir.", "I like the park.", "one thing → <b>gefällt</b>"], "ich|stadt": ["Die Stadt gefällt mir.", "I like the city."], "ich|cafes": ["Die Cafés gefallen mir.", "I like the cafés.", "plural → <b>gefallen</b>"],
          "du|park": ["Gefällt dir der Park?", "Do you like the park?"], "du|stadt": ["Wie gefällt dir die Stadt?", "How do you like the city?"], "du|cafes": ["Gefallen dir die Cafés?", "Do you like the cafés?"],
          "er|park": ["Der Park gefällt ihm.", "He likes the park.", "er → <b>ihm</b>"], "er|stadt": ["Die Stadt gefällt ihm sehr.", "He likes the city a lot."], "er|cafes": ["Die Cafés gefallen ihm.", "He likes the cafés."],
          "wir|park": ["Der Park gefällt uns.", "We like the park."], "wir|stadt": ["Die Stadt gefällt uns nicht so.", "We don't really like the city."], "wir|cafes": ["Die Cafés gefallen uns sehr gut.", "We like the cafés a lot."]
        }
      }
    },
    {
      id: "g-dativpron",
      title: "Dativ pronouns: [[mir]], [[dir]], [[ihm]], [[ihr]], [[uns]], [[euch]], [[ihnen]], [[Ihnen]]",
      body: [
        "Some verbs always take a <b>Dativ</b> person: [[gefallen]], [[gehören]], [[helfen]], [[danken]], [[passen]], [[schmecken]], [[gratulieren]]: [[Ich helfe dir.]] · [[Das Buch gehört ihr.]] · [[Ich danke Ihnen!]]",
        "Others have a Dativ person <b>and</b> an Akkusativ thing: [[schenken]], [[geben]], [[zeigen]], [[schreiben]]: [[Ich schenke dir eine Pflanze.]] (to you · a plant).",
        "Compare with the Akkusativ (Lektion 20): [[mich]] / [[mir]], [[dich]] / [[dir]], [[ihn]] / [[ihm]]. Only the 1st / 2nd singular and er-forms differ much; [[uns]] and [[euch]] are the same in both cases."
      ],
      info: [
        { type: "compare", title: "📋 Personal pronouns: Nominativ → Dativ", cols: [
          { head: "Singular", color: "#2f6db5", pic: "🧍", lines: [["ich → mir", "me / to me"], ["du → dir", "you / to you"], ["er → ihm", "him"], ["sie → ihr", "her"], ["es → ihm", "it"]] },
          { head: "Plural", color: "#7b4fb5", pic: "👨‍👩‍👧", lines: [["wir → uns", "us"], ["ihr → euch", "you (all)"], ["sie → ihnen", "them"], ["Sie → Ihnen", "you (formal)"]] }
        ], note: "Careful: [[ihr]] can be ‘you all’ (Nominativ) or ‘to her’ (Dativ). [[Ihnen]] with a capital = formal ‘you’." },
        { type: "pattern", title: "🧩 Dativ verbs · tap to hear", rows: [
          [{ opts: ["Kannst du mir", "Können Sie mir"] }, "helfen?"],
          ["Das Fahrrad", { opts: ["gehört mir.", "gehört ihm.", "gehört uns."] }],
          [{ opts: ["Schmeckt es dir?", "Schmeckt es Ihnen?"] }],
          [{ opts: ["Passt dir", "Passt Ihnen"] }, "Montag?"],
          ["Ich", { opts: ["danke dir!", "danke Ihnen!"] }]
        ] }
      ],
      widget: {
        type: "combo", label: "Dativ verb + pronoun · pick a verb and a person",
        rows: [{ k: "helfen", label: "🤝 helfen" }, { k: "gehoeren", label: "🏷️ gehören" }, { k: "danken", label: "🙏 danken" }, { k: "schmecken", label: "😋 schmecken" }],
        cols: [{ k: "mir", label: "ich → mir" }, { k: "ihr", label: "Lisa → ihr" }, { k: "ihnen", label: "Sie → Ihnen" }],
        out: {
          "helfen|mir": ["Kannst du mir helfen?", "Can you help me?"], "helfen|ihr": ["Ich helfe ihr.", "I'm helping her."], "helfen|ihnen": ["Kann ich Ihnen helfen?", "Can I help you?", "formal: <b>Ihnen</b>"],
          "gehoeren|mir": ["Das Fahrrad gehört mir.", "The bike is mine."], "gehoeren|ihr": ["Der Ball gehört ihr.", "The ball is hers."], "gehoeren|ihnen": ["Gehört die Tasche Ihnen?", "Is this bag yours?"],
          "danken|mir": ["Du dankst mir? Gern geschehen!", "You're thanking me? You're welcome!"], "danken|ihr": ["Ich danke ihr für die Pflanze.", "I thank her for the plant."], "danken|ihnen": ["Ich danke Ihnen!", "Thank you!", "very polite"],
          "schmecken|mir": ["Die Suppe schmeckt mir.", "I like the soup."], "schmecken|ihr": ["Schmeckt es ihr?", "Does she like it?"], "schmecken|ihnen": ["Schmeckt es Ihnen?", "Are you enjoying your meal?", "what waiters ask!"]
        }
      }
    },
    {
      id: "g-viertel",
      title: "Talking about a place: [[Gibt es hier …?]] · [[Hier kann man …]] · [[Hier ist viel los.]]",
      body: [
        "Ask about facilities with [[es gibt]] + Akkusativ: [[Gibt es hier einen Markt / eine Bibliothek / ein Kino?]] Answer: [[Ja, es gibt …]] / [[Nein, es gibt keinen / keine / kein …]]",
        "Say what's possible with [[man kann]] + infinitive at the end: [[Hier kann man gut essen.]] · [[Am See kann man schwimmen.]]",
        "Useful phrases: [[Hier ist immer etwas / viel los.]] (lively) · [[Hier ist nichts los.]] (dead) · [[Das ist nichts für mich.]] (not my thing)."
      ],
      info: [
        { type: "compare", title: "🏙️ Stadt oder 🌾 Land? Pros and cons", cols: [
          { head: "in der Stadt", en: "in the city", color: "#3a6fd8", pic: "🏙️", lines: [["+ Hier ist immer etwas los.", "There's always something going on."], ["+ Es gibt Kinos, Museen und Theater.", "There are cinemas, museums and theatres."], ["– Es ist laut und hektisch.", "It's noisy and hectic."], ["– Die Mieten sind teuer.", "The rents are expensive."]] },
          { head: "auf dem Land", en: "in the countryside", color: "#5aa84a", pic: "🌾", lines: [["+ Die Natur ist schön.", "Nature is beautiful."], ["+ Es ist ruhig.", "It's quiet."], ["– Es gibt keinen Supermarkt.", "There's no supermarket."], ["– Der Bus fährt selten.", "The bus rarely runs."]] }
        ] },
        { type: "bars", title: "📊 What's most important in a neighbourhood? (class survey, example)", unit: "", items: [
          { fr: "Supermarkt in der Nähe", en: "supermarket nearby", v: 14, pic: "🛒" }, { fr: "Park oder Natur", en: "park / nature", v: 11, pic: "🌳" }, { fr: "gute Busse und Bahnen", en: "good public transport", v: 10, pic: "🚋" },
          { fr: "ruhig und sicher", en: "quiet and safe", v: 8, pic: "🛡️" }, { fr: "Cafés und Kneipen", en: "cafés and bars", v: 5, pic: "☕" }
        ], source: "Invented class survey, 16 students, several answers possible.", note: "Do your own: [[Für mich ist … am wichtigsten.]]" }
      ],
      widget: {
        type: "artikel", label: "Gibt es hier …? · pick a facility", kinds: ["ein", "kein"], cases: ["akk"], frames: { akk: "Gibt es hier {x}?" },
        nouns: [{ t: "Markt", g: "m", pl: "Märkte", pic: "🧺", en: "market" }, { t: "Bibliothek", g: "f", pl: "Bibliotheken", pic: "📚", en: "library" }, { t: "Schwimmbad", g: "n", pl: "Schwimmbäder", pic: "🏊", en: "swimming pool" }, { t: "Spielplatz", g: "m", pl: "Spielplätze", pic: "🛝", en: "playground" }, { t: "Kneipe", g: "f", pl: "Kneipen", pic: "🍻", en: "pub" }, { t: "Kino", g: "n", pl: "Kinos", pic: "🎬", en: "cinema" }]
      }
    }
  ],

  expressions: [
    { fn: "Einen Ort bewerten", fnEn: "rating a place", icon: "👍", items: [
      ["Wie gefällt dir / Ihnen …?", "How do you like …?", "std", true],
      ["Das Viertel gefällt mir (sehr gut).", "I like the area (a lot).", "std", true],
      ["Die Straßen gefallen mir nicht.", "I don't like the streets.", "std"],
      ["Hier ist immer etwas los.", "There's always something going on here.", "std", true],
      ["Hier ist nichts los. Das ist nichts für mich.", "Nothing happens here. It's not my thing.", "std"]
    ] },
    { fn: "Nach Einrichtungen fragen", fnEn: "asking about facilities", icon: "❓", items: [
      ["Gibt es hier (in der Nähe) einen / eine / ein …?", "Is there a … (nearby)?", "std", true],
      ["Wo kann man hier gut essen / einkaufen?", "Where can you eat / shop well here?", "std", true],
      ["Was kann man hier machen?", "What can you do here?", "std"]
    ] },
    { fn: "Bitten und danken", fnEn: "asking for help, thanking", icon: "🤝", items: [
      ["Kannst du mir (mal) helfen?", "Can you give me a hand?", "du", true],
      ["Kann ich Ihnen helfen?", "Can I help you?", "sie", true],
      ["Ich danke dir / Ihnen!", "Thank you!", "std"],
      ["Gehört das dir / Ihnen?", "Is that yours?", "std"]
    ] }
  ],

  sounds: {
    intro: "The Dativ pronouns have long vowels: [[mir]], [[dir]] (long ee), [[ihm]], [[ihr]], [[ihnen]]. Don't confuse [[ihm]] (Dativ, lips close: <b>m</b>) and [[ihn]] (Akkusativ: <b>n</b>).",
    letters: [
      { l: "mir · dir", name: "[iːɐ]", tip: "Long ‘ee’, the r is almost an ‘a’: [[mir]], [[dir]], [[ihr]], [[hier]].", ex: ["mir", "dir", "ihr", "hier"] },
      { l: "ihm · ihn", name: "m / n", tip: "[[ihm]] ends with closed lips; [[ihn]] with the tongue up: [[Ich helfe ihm.]] vs [[Ich sehe ihn.]]", ex: ["ihm", "ihn", "Ich helfe ihm.", "Ich sehe ihn."] },
      { l: "ä in gefällt", name: "[ɛ] · gefällt", tip: "Short open e: [[gefällt]], [[es gefällt mir]]; plural back to a: [[gefallen]].", ex: ["gefällt", "gefallen", "Es gefällt mir.", "Sie gefallen mir."] }
    ],
    pairs: [
      { a: ["Ich helfe ihm.", "I help him."], b: ["Ich sehe ihn.", "I see him."], note: "ihm / ihn" },
      { a: ["Es gefällt mir.", "I like it."], b: ["Sie gefallen mir.", "I like them."], note: "ä / a" },
      { a: ["mir", "to me"], b: ["mich", "me"], note: "Dat / Akk" },
      { a: ["der See", "the lake"], b: ["die See", "the sea"], note: "der / die" },
      { a: ["das Dorf", "the village"], b: ["die Dörfer", "the villages"], note: "o / ö" }
    ]
  },
  classify: {
    label: "👂 Positiv oder negativ?", q: "Listen: does the person like the place or not?",
    options: ["👍 positiv", "👎 negativ"],
    items: [{ say: "Das Viertel gefällt mir sehr gut.", a: 0 }, { say: "Hier ist leider nichts los.", a: 1 }, { say: "Die Cafés gefallen mir.", a: 0 }, { say: "Es ist sehr laut und hektisch.", a: 1 }, { say: "Hier ist immer etwas los!", a: 0 }, { say: "Das ist nichts für mich.", a: 1 }, { say: "Die Natur ist wunderschön.", a: 0 }, { say: "Die Straßen gefallen mir gar nicht.", a: 1 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Amaka gefällt ihr neues Viertel.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Was gefällt Amaka nicht?", options: ["die Mieten", "der Markt", "die Kanäle"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Die Stadtbibliothek ist in der Nähe von Frau Kayas Wohnung.", ok: false, explain: "Sie ist im Zentrum." },
    { type: "mcq", tag: "Dialog 2", q: "Was kostet der Bibliotheksausweis für Kinder?", options: ["nichts", "zehn Euro", "fünf Euro"], answer: 0 },
    { type: "tf", tag: "Dialog 3", s: "Der Ball gehört Selin.", ok: false, explain: "Er gehört Jonas." },
    { type: "mcq", tag: "Dialog 4", q: "Wie oft fährt der Bus in Lisas Dorf?", options: ["zweimal am Tag", "jede Stunde", "nie"], answer: 0 },
    { type: "tf", tag: "Dialog 5", s: "Malte schenkt Amaka eine Pflanze.", ok: true },
    { type: "fill", tag: "gefallen", sentence: "Der Park ___ mir.", options: ["gefällt", "gefallen", "gefalle"], answer: 0 },
    { type: "fill", tag: "gefallen", sentence: "Die Cafés ___ uns sehr.", options: ["gefallen", "gefällt", "gefallt"], answer: 0 },
    { type: "fill", tag: "gefallen", sentence: "Wie gefällt ___ Leipzig, Frau Kaya?", options: ["Ihnen", "Sie", "dich"], answer: 0 },
    { type: "fill", tag: "Dativ", sentence: "Kannst du ___ helfen? (ich)", options: ["mir", "mich", "ich"], answer: 0 },
    { type: "fill", tag: "Dativ", sentence: "Das Fahrrad gehört ___. (er)", options: ["ihm", "ihn", "er"], answer: 0 },
    { type: "fill", tag: "Dativ", sentence: "Ich schenke ___ eine Pflanze. (sie, Lisa)", options: ["ihr", "sie", "ihm"], answer: 0 },
    { type: "fill", tag: "Dativ", sentence: "Passt ___ Freitag? (ihr)", options: ["euch", "ihr", "ihnen"], answer: 0 },
    { type: "fill", tag: "es gibt", sentence: "Gibt es hier ___ Bibliothek?", options: ["eine", "ein", "einen"], answer: 0 },
    { type: "fill", tag: "es gibt", sentence: "Im Dorf gibt es ___ Supermarkt.", options: ["keinen", "kein", "keine"], answer: 0 },
    { type: "type", tag: "gefallen", q: "Translate: I like the city. (gefallen)", answers: ["Die Stadt gefällt mir.", "Mir gefällt die Stadt."] },
    { type: "type", tag: "Dativ", q: "Translate (formal): Can I help you?", answers: ["Kann ich Ihnen helfen?"] },
    { type: "reply", tag: "Bewerten", prompt: "Wie gefällt dir dein Viertel?", options: ["Es gefällt mir sehr gut!", "Ich gefalle es.", "Es gefällt dich."], answer: 0 },
    { type: "reply", tag: "Höflich", prompt: "Kann ich Ihnen helfen?", options: ["Ja, gern. Wo ist die Bibliothek?", "Ja, ich helfe Ihnen.", "Gern geschehen!"], answer: 0 },
    { type: "reply", tag: "Termin", prompt: "Passt dir Samstag?", options: ["Ja, Samstag passt mir gut.", "Ja, Samstag passe ich.", "Ja, du passt."], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "The cafés here please me a lot.", words: ["Die", "Cafés", "hier", "gefallen", "mir", "sehr."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "Is there a playground nearby?", words: ["Gibt", "es", "hier", "in", "der", "Nähe", "einen", "Spielplatz?"] },
    { type: "mcq", tag: "Wortschatz", q: "Wo leiht man Bücher aus?", options: ["in der Bibliothek", "in der Kneipe", "im Schwimmbad"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "der See or die See: « lake » is …", options: ["der See", "die See", "das See"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What does the person like best?", say: "Mein Viertel ist laut, aber der Park gefällt mir am besten. Da gehe ich jeden Tag spazieren.", options: ["the park", "the noise", "the shops"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What is missing in the village?", say: "In unserem Dorf gibt es eine Bäckerei und eine Kneipe, aber leider keinen Arzt.", options: ["a doctor", "a bakery", "a pub"], answer: 0 }
  ],

  roleplays: [
    { title: "🏘️ Neu im Viertel", brief: "A neighbour asks how you like your new area. Talk about what you like and ask about facilities.", memo: ["… gefällt mir.", "Hier ist …", "Gibt es hier …?"], partner: "f5", you: "m1",
      turns: [
        { them: "Sie sind neu hier, oder? Wie gefällt Ihnen das Viertel?", themEn: "You're new here, aren't you? How do you like the area?", hint: "You like it very much; the cafés and the park.", you: "Es gefällt mir sehr gut! Die Cafés und der Park gefallen mir.", youEn: "I like it a lot! I like the cafés and the park." },
        { them: "Ja, hier ist immer etwas los.", themEn: "Yes, there's always something going on here.", hint: "Ask if there's a gym nearby.", you: "Gibt es hier in der Nähe ein Fitnessstudio?", youEn: "Is there a gym nearby?" },
        { them: "Ja, in der Bahnhofstraße.", themEn: "Yes, in Bahnhofstraße.", hint: "Thank her (formal).", you: "Super, ich danke Ihnen!", youEn: "Great, thank you!" }
      ] },
    { title: "🤝 Umzugshilfe", brief: "You're moving house. Ask a friend for help and arrange a day.", memo: ["Kannst du mir helfen?", "Passt dir …?", "Ich danke dir!"], partner: "m2", you: "f4",
      turns: [
        { them: "Na, wie geht's mit dem Umzug?", themEn: "So, how's the move going?", hint: "Ask if he can help you.", you: "Stressig! Kannst du mir helfen?", youEn: "Stressful! Can you help me?" },
        { them: "Klar! Wann denn?", themEn: "Sure! When?", hint: "Ask if Saturday suits him.", you: "Passt dir Samstag?", youEn: "Does Saturday suit you?" },
        { them: "Samstag passt mir gut.", themEn: "Saturday suits me fine.", hint: "Thank him warmly.", you: "Super, ich danke dir!", youEn: "Great, thank you!" }
      ] }
  ],

  projekte: [
    { title: "Projekt · Ein Blog über mein Viertel", intro: "Write a short blog post introducing your neighbourhood (or a district of a German-speaking city) to new arrivals.",
      steps: [["Vorbereitung", ["Collect: name of the area, where it is, 5 facilities, what you can do there.", "Note 2 things you like and 1 you don't."]], ["Durchführung", ["Write 8–10 sentences with [[es gibt]], [[man kann]], [[gefällt mir]].", "Add a photo or drawing for each paragraph."]], ["Präsentation", ["Read your blog aloud. The others ask: [[Gibt es auch …? Was gefällt dir nicht?]]", "Vote: which neighbourhood would you like to live in?"]]],
      phrases: ["Mein Viertel heißt …", "Hier gibt es …", "Man kann …", "Mir gefällt / gefallen …", "Nicht so gut gefällt mir …"],
      model: { type: "sms", title: "💻 Amaka's blog post · tap a line", with: "Blog: Neu in Plagwitz", msgs: [
        { t: "Seit zwei Monaten wohne ich in Plagwitz, im Westen von Leipzig.", en: "I've been living in Plagwitz, in the west of Leipzig, for two months." },
        { t: "Früher war hier viel Industrie. Heute gibt es in den alten Fabriken Galerien, Cafés und Ateliers.", en: "There used to be a lot of industry here. Today the old factories house galleries, cafés and studios." },
        { t: "Am Kanal kann man spazieren gehen oder Kanu fahren. Das gefällt mir am besten!", en: "You can walk or go canoeing along the canal. That's what I like best!" },
        { t: "Samstags ist Markt. Das Obst schmeckt mir sehr.", en: "There's a market on Saturdays. I love the fruit." },
        { t: "Nicht so gut gefallen mir die Mieten: Sie sind teuer geworden. Aber ich bleibe hier! 😊", en: "I don't like the rents so much: they've got expensive. But I'm staying here! 😊" }
      ] } }
  ],
  pruefung: {
    skill: "Hören, Teil 2", title: "Goethe A1 listening part 2: announcements, richtig oder falsch",
    about: "In <b>Hören Teil 2</b> you hear short <b>announcements</b> (in a shop, a swimming pool, a library, a museum) and decide <b>richtig</b> or <b>falsch</b>. You hear each text only <b>once</b>.",
    tips: ["Read the statement before you listen: what exactly do you need to check?", "Typical details: opening times, floors, prices, what's new or closed today.", "Don't panic if you miss a word: listen for the key information."],
    docs: [{ type: "card", style: "board", caption: "📢 Read the transcripts (in the exam you only hear them)", title: "DURCHSAGEN", sub: "im Schwimmbad, in der Bibliothek, im Einkaufszentrum", rows: [["1", "Liebe Badegäste, das Schwimmbad schließt heute schon um 18 Uhr."], ["2", "Die Stadtbibliothek ist ab Montag auch samstags von 10 bis 14 Uhr geöffnet."], ["3", "Im Erdgeschoss gibt es heute Obst und Gemüse zum halben Preis."], ["4", "Der Spielplatz im Park ist wegen Reparatur bis Freitag geschlossen."]] }],
    items: [
      { type: "tf", s: "Das Schwimmbad ist heute bis 20 Uhr offen.", ok: false, explain: "schließt um 18 Uhr" },
      { type: "tf", s: "Die Bibliothek hat jetzt auch am Samstag geöffnet.", ok: true },
      { type: "tf", s: "Obst und Gemüse kosten heute weniger.", ok: true, explain: "zum halben Preis" },
      { type: "tf", s: "Die Kinder können heute auf dem Spielplatz spielen.", ok: false, explain: "bis Freitag geschlossen" }
    ]
  },
  spiel: {
    title: "Dativ-Detektiv · mir, dir, ihm …?",
    intro: "Choose the right Dativ pronoun.",
    items: [
      { type: "mcq", q: "Jonas has a ball. → Der Ball gehört ___.", options: ["ihm", "ihn", "ihr"], answer: 0 },
      { type: "mcq", q: "You (formal) look lost. → Kann ich ___ helfen?", options: ["Ihnen", "Sie", "ihnen"], answer: 0 },
      { type: "mcq", q: "We love the market. → Der Markt gefällt ___.", options: ["uns", "wir", "unser"], answer: 0 },
      { type: "mcq", q: "Yuki likes the soup. → Die Suppe schmeckt ___.", options: ["ihr", "sie", "ihm"], answer: 0 },
      { type: "mcq", q: "To your friends: Passt ___ Sonntag?", options: ["euch", "ihr", "dich"], answer: 0 },
      { type: "mcq", q: "Thanks, (to) you! → Ich danke ___!", options: ["dir", "dich", "du"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "bars", title: "📊 The biggest cities in D-A-CH (inhabitants, approx.)", unit: " Mio.", items: [
      { fr: "Berlin", en: "", v: 3.7, pic: "🇩🇪" }, { fr: "Hamburg", en: "", v: 1.9, pic: "🇩🇪" }, { fr: "Wien", en: "Vienna", v: 2.0, pic: "🇦🇹" },
      { fr: "München", en: "Munich", v: 1.5, pic: "🇩🇪" }, { fr: "Köln", en: "Cologne", v: 1.1, pic: "🇩🇪" }, { fr: "Leipzig", en: "", v: 0.6, pic: "🇩🇪" }, { fr: "Zürich", en: "Zurich", v: 0.4, pic: "🇨🇭" }
    ], source: "Rounded to one decimal; figures for the city itself, not the metro area.", note: "Read it: [[Wien hat ungefähr zwei Millionen Einwohner.]]" }
  ],
  culture: [
    { icon: "🏭", kind: "Landeskunde", t: "Leipzig-Plagwitz", d: "Once an industrial district with factories along canals, Plagwitz is now known for galleries, studios and cafés in old factory buildings (like the <b>Baumwollspinnerei</b>, a former cotton mill full of artists). Many German cities have such ‘reborn’ districts." },
    { icon: "🏘️", kind: "Landeskunde", t: "Der Kiez", d: "In Berlin, your neighbourhood is your <b>Kiez</b>; in Munich and Vienna people speak of their <b>Grätzl</b> (Vienna) or <b>Viertel</b>. Each has its own character, bakery, <b>Kneipe</b> and <b>Späti</b> (late-night shop, Berlin)." },
    { icon: "📚", kind: "Übrigens", t: "Bibliotheken", d: "City libraries (<b>Stadtbibliotheken</b>) are cheap or free, and often lend not only books but films, games, music and even tools. A great place to practise German: many offer <b>Sprachcafés</b> for learners." },
    { icon: "🇨🇭", kind: "D-A-CH", t: "Zürich, Wien: lebenswert", d: "Vienna and Zurich regularly appear near the top of international ‘most liveable city’ rankings, thanks to public transport, green spaces, lakes and rivers you can swim in, and safety." },
    { icon: "🙃", kind: "Klischee?", t: "« Germans all live in big cities. »", d: "Actually, most people in Germany live in small and medium-sized towns. Germany has only four cities with more than a million inhabitants (Berlin, Hamburg, Munich, Cologne)." }
  ],
  tips: [
    { icon: "🔄", t: "gefallen = reversed", d: "The thing is the subject: [[Der Park gefällt mir.]] · [[Die Cafés gefallen mir.]]" },
    { icon: "📋", t: "Dativ verbs list", d: "Learn them as a group: [[gefallen]], [[gehören]], [[helfen]], [[danken]], [[passen]], [[schmecken]] + mir / dir / ihm…" },
    { icon: "🏊", t: "der See / die See", d: "[[der See]] = lake · [[die See]] = sea (= [[das Meer]])." }
  ],
  mistakes: [
    ["Ich gefalle den Park.", "Der Park gefällt mir.", "thing = subject"],
    ["Die Cafés gefällt mir.", "Die Cafés gefallen mir.", "plural → gefallen"],
    ["Kannst du mich helfen?", "Kannst du mir helfen?", "helfen + Dativ"],
    ["Das gehört mich.", "Das gehört mir.", "gehören + Dativ"],
    ["Ich danke dich.", "Ich danke dir.", "danken + Dativ"],
    ["Wie gefällt Sie Leipzig?", "Wie gefällt Ihnen Leipzig?", "formal Dativ: Ihnen"],
    ["Gibt es hier ein Markt?", "Gibt es hier einen Markt?", "es gibt + Akkusativ"],
    ["Die Suppe gefällt mir. (eating)", "Die Suppe schmeckt mir.", "food → schmecken"]
  ]
});
