// Lektion 7 · Was kannst du gut? (Menschen A1, Modul 3, book pp. 43–46: Freizeit, Komplimente)
// Topic: free-time activities · hobbies and abilities · paying compliments · asking for something and thanking
// Grammar: the modal verb können · the verb bracket (Satzklammer)
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l07", rubrique: 3, num: 7,
  title: "What are you good at?",
  titleFr: "Was kannst du gut?",
  pages: "Book pp. 43–46 · Freizeit, Komplimente",
  opener: { fr: "Wow, du kannst wirklich toll tanzen!", en: "Wow, you can really dance brilliantly!" },
  hero: { scene: "spectacle", people: { "Yuki": "f2", "Tomás": "m1", "Amaka": "f4" } },
  situations: [
    ["⚽", "Hobbys", "free time: [[Ich spiele Fußball.]] · [[Ich fotografiere gern.]] · [[Mein Hobby ist Kochen.]]"],
    ["💪", "Ich kann …", "abilities: [[Ich kann gut schwimmen.]] · [[Kannst du Gitarre spielen?]]"],
    ["🌟", "Komplimente", "compliments: [[Du kannst wirklich toll singen!]] · [[Das ist super!]] — [[Danke, das ist nett.]]"],
    ["🙏", "Bitten", "ask for something: [[Kannst du mir bitte helfen?]] · [[Können Sie bitte langsam sprechen?]]"],
    ["🧱", "Die Satzklammer", "the verb bracket: [[Ich kann sehr gut kochen.]]"]
  ],
  goals: [
    "Talk about your hobbies: [[Ich spiele gern Fußball.]] · [[Ich lese gern.]] · [[Mein Hobby ist Fotografieren.]]",
    "Say what you can and can't do with [[können]]: [[Ich kann schwimmen.]] · [[Er kann nicht kochen.]]",
    "Build the verb bracket: [[können]] in position 2, the infinitive at the <b>end</b>: [[Ich kann sehr gut Gitarre spielen.]]",
    "Say how well: [[sehr gut]], [[gut]], [[ein bisschen]], [[nicht so gut]], [[gar nicht]]",
    "Pay compliments and react: [[Du kannst toll singen!]] — [[Danke! Das ist aber nett.]]",
    "Ask for something politely: [[Kannst du mir bitte helfen?]] · [[Können Sie das bitte noch einmal sagen?]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "hobbies · abilities · compliments · asking and thanking"],
    ["🧩", "Grammatik", "können · Satzklammer (verb bracket) · gern"],
    ["🗂️", "Wortschatz", "free-time activities · sports · music"],
    ["🔊", "Aussprache", "long and short ö and ü: können, Gitarre spielen…"],
    ["⭐", "The phrase to learn first", "[[Ich kann gut kochen, aber ich kann nicht tanzen.]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "What do you do in your free time?", titleFr: "In der Pause · Was machst du in deiner Freizeit?",
      note: "The students talk about hobbies. Listen to [[gern]] (like doing) and to [[können]] with the infinitive at the end.",
      scene: "cafe", people: { "Tomás": "m1", "Yuki": "f2" },
      lines: [
        ["Tomás", "Yuki, was machst du in deiner Freizeit?", "Yuki, what do you do in your free time?"],
        ["Yuki", "Ich tanze sehr gern. Ich mache Salsa, zweimal pro Woche.", "I love dancing. I do salsa, twice a week."],
        ["Tomás", "Salsa? Super! Kannst du gut tanzen?", "Salsa? Great! Can you dance well?"],
        ["Yuki", "Na ja, ganz gut. Und du? Was ist dein Hobby?", "Well, quite well. And you? What's your hobby?"],
        ["Tomás", "Ich spiele Gitarre und ich koche gern.", "I play the guitar and I like cooking."],
        ["Yuki", "Kannst du auch Paella kochen?", "Can you cook paella too?"],
        ["Tomás", "Natürlich! Ich bin aus Valencia. Ich kann sehr gut Paella kochen!", "Of course! I'm from Valencia. I can cook paella very well!"]
      ],
      glossary: [["in der Freizeit", "in your free time"], ["Ich tanze gern.", "I like dancing."], ["zweimal pro Woche", "twice a week"], ["Kannst du gut …?", "Can you … well?"]]
    },
    {
      id: "d2", n: 2, title: "You dance brilliantly!", titleFr: "Im Tanzkurs · Du kannst wirklich toll tanzen!",
      note: "Amaka watches Yuki at her salsa class. Listen to the compliments and how Yuki reacts.",
      scene: "spectacle", people: { "Amaka": "f4", "Yuki": "f2" },
      lines: [
        ["Amaka", "Yuki, das war fantastisch! Du kannst wirklich toll tanzen!", "Yuki, that was fantastic! You really can dance brilliantly!"],
        ["Yuki", "Oh, danke! Das ist aber nett.", "Oh, thanks! That's really kind."],
        ["Amaka", "Und dein Kleid ist auch sehr schön!", "And your dress is very pretty too!"],
        ["Yuki", "Danke! Kannst du auch tanzen?", "Thanks! Can you dance too?"],
        ["Amaka", "Nein, leider gar nicht. Aber ich kann gut singen!", "No, unfortunately not at all. But I can sing well!"],
        ["Yuki", "Wirklich? Dann komm doch mal in unseren Chor!", "Really? Then come to our choir some time!"]
      ],
      glossary: [["Das war fantastisch!", "That was fantastic!"], ["Das ist aber nett.", "That's really kind."], ["gar nicht", "not at all"], ["der Chor", "the choir"]]
    },
    {
      id: "d3", n: 3, title: "Can you help me?", titleFr: "Beim Umzug · Kannst du mir helfen?",
      note: "Emre asks his friends for help. Listen to polite requests with [[können]] and to the answers.",
      scene: "appartement", people: { "Emre": "m3", "Jonas": "m5", "Amaka": "f4" },
      lines: [
        ["Emre", "Jonas, kannst du mir bitte helfen? Das Regal ist so schwer!", "Jonas, can you help me, please? The shelf is so heavy!"],
        ["Jonas", "Klar, kein Problem!", "Sure, no problem!"],
        ["Emre", "Amaka, kannst du bitte die Lampe nehmen?", "Amaka, can you take the lamp, please?"],
        ["Amaka", "Ja, gern. Wo soll sie hin?", "Yes, sure. Where should it go?"],
        ["Emre", "Ins Schlafzimmer, bitte. Ihr seid toll, vielen Dank!", "Into the bedroom, please. You're great, thanks a lot!"],
        ["Jonas", "Gern geschehen. Aber dann kochst du für uns, ja?", "You're welcome. But then you cook for us, OK?"],
        ["Emre", "Hm, ich kann nicht so gut kochen … Aber ich kann Pizza bestellen!", "Hm, I can't cook that well … But I can order pizza!"]
      ],
      glossary: [["Kannst du mir bitte helfen?", "Can you help me, please?"], ["schwer", "heavy"], ["Ja, gern.", "Yes, sure / gladly."], ["bestellen", "to order"]]
    },
    {
      id: "d4", n: 4, title: "A club for everyone", titleFr: "Im Sportverein · Können Sie schwimmen?",
      note: "Herr Becker signs up at the sports club. Listen to [[Können Sie…?]] and the Satzklammer.",
      scene: "bureau", staff: "Frau Roth", people: { "Frau Roth": "f5", "Herr Becker": "m4" },
      lines: [
        ["Frau Roth", "Guten Tag! Was möchten Sie gern machen?", "Hello! What would you like to do?"],
        ["Herr Becker", "Ich möchte Sport machen. Ich bin jetzt Rentner und habe viel Zeit.", "I'd like to do some sport. I'm retired now and I have lots of time."],
        ["Frau Roth", "Können Sie schwimmen? Wir haben einen Kurs am Dienstag.", "Can you swim? We have a class on Tuesday."],
        ["Herr Becker", "Ja, ich kann gut schwimmen. Aber ich kann leider nicht gut laufen. Mein Knie …", "Yes, I can swim well. But unfortunately I can't run well. My knee …"],
        ["Frau Roth", "Kein Problem. Schwimmen ist super für die Knie. Und Tischtennis? Das spielen viele Senioren.", "No problem. Swimming is great for knees. And table tennis? Lots of seniors play it."],
        ["Herr Becker", "Tischtennis kann ich nicht. Aber ich kann es ja lernen!", "I can't play table tennis. But I can learn it!"]
      ],
      glossary: [["der Sportverein", "the sports club"], ["der Rentner", "the retired man, pensioner"], ["laufen", "to run, walk"], ["lernen", "to learn"]]
    },
    {
      id: "d5", n: 5, title: "Hobbies online", titleFr: "Im Internet · Hobbypartner gesucht",
      note: "Lisa reads hobby ads online to Malte. Listen to [[gern]], [[nicht gern]] and [[können]].",
      scene: "appartement", people: { "Lisa": "f1", "Malte": "m2" },
      lines: [
        ["Lisa", "Hör mal: ‘Wer kann Schach spielen? Ich suche einen Partner für Sonntag.’", "Listen: ‘Who can play chess? I'm looking for a partner for Sunday.’"],
        ["Malte", "Schach? Das kann ich nicht. Ich spiele nicht gern Brettspiele.", "Chess? I can't do that. I don't like board games."],
        ["Lisa", "Und das hier: ‘Wir wandern gern und suchen Leute für Touren im Harz.’", "And this one: ‘We like hiking and are looking for people for tours in the Harz.’"],
        ["Malte", "Oh ja! Ich wandere sehr gern. Und du kannst gut Karten lesen!", "Oh yes! I love hiking. And you can read maps well!"],
        ["Lisa", "Stimmt. Dann schreiben wir eine Nachricht!", "True. Then let's write a message!"]
      ],
      glossary: [["Schach spielen", "to play chess"], ["das Brettspiel", "the board game"], ["wandern", "to hike"], ["Stimmt.", "That's right."]]
    }
  ],

  vocab: [
    { t: "die Freizeit", g: "f", en: "free time", pic: "🏖️", cat: "Freizeit" },
    { t: "das Hobby", pl: "die Hobbys", g: "n", en: "the hobby", pic: "🎯", cat: "Freizeit" },
    { t: "Fußball spielen", en: "to play football", pic: "⚽", cat: "Freizeit" },
    { t: "Tennis spielen", en: "to play tennis", pic: "🎾", cat: "Freizeit" },
    { t: "Tischtennis spielen", en: "to play table tennis", pic: "🏓", cat: "Freizeit" },
    { t: "Gitarre spielen", en: "to play the guitar", pic: "🎸", cat: "Freizeit" },
    { t: "Klavier spielen", en: "to play the piano", pic: "🎹", cat: "Freizeit" },
    { t: "Schach spielen", en: "to play chess", pic: "♟️", cat: "Freizeit" },
    { t: "Karten spielen", en: "to play cards", pic: "🃏", cat: "Freizeit" },
    { t: "schwimmen", en: "to swim", pic: "🏊", cat: "Freizeit" },
    { t: "tanzen", en: "to dance", pic: "💃", cat: "Freizeit" },
    { t: "singen", en: "to sing", pic: "🎤", cat: "Freizeit" },
    { t: "kochen", en: "to cook", pic: "🍳", cat: "Freizeit" },
    { t: "backen", en: "to bake", pic: "🧁", cat: "Freizeit" },
    { t: "lesen", en: "to read", pic: "📚", cat: "Freizeit" },
    { t: "fotografieren", en: "to take photos", pic: "📸", cat: "Freizeit" },
    { t: "malen", en: "to paint", pic: "🎨", cat: "Freizeit" },
    { t: "wandern", en: "to hike", pic: "🥾", cat: "Freizeit" },
    { t: "Rad fahren", en: "to cycle", pic: "🚴", cat: "Freizeit", note: "[[ich fahre Rad]], [[du fährst Rad]]" },
    { t: "Ski fahren", en: "to ski", pic: "⛷️", cat: "Freizeit" },
    { t: "joggen", en: "to jog", pic: "🏃", cat: "Freizeit" },
    { t: "Musik hören", en: "to listen to music", pic: "🎧", cat: "Freizeit" },
    { t: "Freunde treffen", en: "to meet friends", pic: "🧑‍🤝‍🧑", cat: "Freizeit" },
    { t: "faulenzen", en: "to laze around", pic: "🛋️", cat: "Freizeit" },
    { t: "der Sport", g: "m", en: "sport", pic: "🏅", cat: "Sport & Musik", note: "[[Sport machen]]" },
    { t: "der Verein", pl: "die Vereine", g: "m", en: "the club", pic: "🏟️", cat: "Sport & Musik" },
    { t: "die Mannschaft", pl: "die Mannschaften", g: "f", en: "the team", pic: "👥", cat: "Sport & Musik" },
    { t: "die Musik", g: "f", en: "music", pic: "🎶", cat: "Sport & Musik" },
    { t: "das Instrument", pl: "die Instrumente", g: "n", en: "the instrument", pic: "🎻", cat: "Sport & Musik" },
    { t: "der Chor", pl: "die Chöre", g: "m", en: "the choir", pic: "🎼", cat: "Sport & Musik" },
    { t: "können", en: "can, to be able to", pic: "💪", cat: "Verben", note: "[[ich kann]], [[du kannst]], [[er kann]]" },
    { t: "gern", en: "gladly; (like doing)", pic: "❤️", cat: "Wörter", note: "[[Ich schwimme gern.]] = I like swimming" },
    { t: "gar nicht", en: "not at all", pic: "🙅", cat: "Wörter" },
    { t: "wirklich", en: "really", pic: "‼️", cat: "Wörter" },
    { t: "Toll!", en: "Great!", pic: "🤩", cat: "Komplimente" },
    { t: "Super!", en: "Super!", pic: "👍", cat: "Komplimente" },
    { t: "Fantastisch!", en: "Fantastic!", pic: "🌟", cat: "Komplimente" },
    { t: "Wie schön!", en: "How lovely!", pic: "😍", cat: "Komplimente" },
    { t: "Das ist aber nett!", en: "That's really kind!", pic: "🥰", cat: "Komplimente" }
  ],

  grammar: [
    {
      id: "g-koennen",
      title: "The modal verb [[können]]: [[ich kann]], [[du kannst]], [[er kann]]",
      body: [
        "[[können]] means <b>can</b> (ability, possibility, polite request). It's irregular in the singular: [[ich kann]], [[du kannst]], [[er / sie / es kann]] — no ending for ich and er!",
        "Plural is regular: [[wir können]], [[ihr könnt]], [[sie / Sie können]].",
        "[[können]] usually goes with a second verb in the <b>infinitive</b>: [[Ich kann schwimmen.]] Sometimes alone: [[Kannst du Deutsch?]] — [[Ja, ein bisschen.]]"
      ],
      info: { type: "conj", title: "💪 können · tap a form · quiz me", verbs: [{ inf: "können", en: "can", forms: ["ich |kann", "du |kannst", "er |kann", "wir |können", "ihr |könnt", "sie |können"] }], note: "ich kann = er kann (no -t!). Same pattern for all modal verbs: müssen, wollen, dürfen… (Lektionen 17, 21)." },
      widget: {
        type: "combo", label: "Who can do what? · pick a person and an activity",
        rows: [{ k: "ich", label: "ich" }, { k: "du", label: "du (Frage)" }, { k: "yuki", label: "Yuki" }, { k: "wir", label: "wir" }, { k: "ihr", label: "ihr (Frage)" }],
        cols: [{ k: "tanzen", label: "💃 gut tanzen" }, { k: "gitarre", label: "🎸 Gitarre spielen" }, { k: "schwimmen", label: "🏊 schwimmen" }],
        out: {
          "ich|tanzen": ["Ich kann gut tanzen.", "I can dance well."], "ich|gitarre": ["Ich kann Gitarre spielen.", "I can play the guitar."], "ich|schwimmen": ["Ich kann schwimmen.", "I can swim."],
          "du|tanzen": ["Kannst du gut tanzen?", "Can you dance well?", "question: können first"], "du|gitarre": ["Kannst du Gitarre spielen?", "Can you play the guitar?"], "du|schwimmen": ["Kannst du schwimmen?", "Can you swim?"],
          "yuki|tanzen": ["Yuki kann sehr gut tanzen.", "Yuki can dance very well.", "er/sie kann: no -t"], "yuki|gitarre": ["Yuki kann nicht Gitarre spielen.", "Yuki can't play the guitar."], "yuki|schwimmen": ["Yuki kann gut schwimmen.", "Yuki can swim well."],
          "wir|tanzen": ["Wir können gut tanzen.", "We can dance well."], "wir|gitarre": ["Wir können Gitarre spielen.", "We can play the guitar."], "wir|schwimmen": ["Wir können schwimmen.", "We can swim."],
          "ihr|tanzen": ["Könnt ihr gut tanzen?", "Can you (all) dance well?"], "ihr|gitarre": ["Könnt ihr Gitarre spielen?", "Can you (all) play the guitar?"], "ihr|schwimmen": ["Könnt ihr schwimmen?", "Can you (all) swim?"]
        }
      }
    },
    {
      id: "g-klammer",
      title: "The verb bracket (Satzklammer): [[kann]] in position 2 … infinitive at the end",
      body: [
        "With [[können]], the sentence has <b>two verbs</b>. The conjugated modal verb stays in <b>position 2</b>, the infinitive goes to the very <b>end</b>. Everything else goes in between, like inside a bracket: [[Ich <b>kann</b> sehr gut Gitarre <b>spielen</b>.]]",
        "Questions: yes/no → modal first: [[<b>Kannst</b> du Gitarre <b>spielen</b>?]] · W-question → W-word, modal, …, infinitive: [[Was <b>kannst</b> du gut <b>machen</b>?]]",
        "[[nicht]] usually goes just before the infinitive: [[Ich kann nicht kochen.]] · [[Er kann heute nicht kommen.]]"
      ],
      info: [
        { type: "sk", title: "🧱 Die Satzklammer · tap a sentence", rows: [
          { parts: [["Ich", "p1"], ["kann", "v"], ["sehr gut Gitarre", "mf"], ["spielen.", "end"]], en: "I can play the guitar very well." },
          { parts: [["Yuki", "p1"], ["kann", "v"], ["zweimal pro Woche Salsa", "mf"], ["tanzen.", "end"]], en: "Yuki can dance salsa twice a week." },
          { parts: [["Heute", "p1"], ["kann", "v"], ["ich leider nicht", "mf"], ["kommen.", "end"]], en: "Unfortunately I can't come today." },
          { parts: [["Was", "p1"], ["kannst", "v"], ["du gut", "mf"], ["machen?", "end"]], en: "What can you do well?" },
          { parts: [["—", "p1"], ["Kannst", "v"], ["du mir bitte", "mf"], ["helfen?", "end"]], en: "Can you help me, please?" }
        ], note: "The two red boxes form the bracket: <b>kann … spielen</b>. In English the verbs stay together (‘can play’); in German they split!" }
      ],
      widget: {
        type: "sort", label: "Where does it go? Sort the parts of ‘Ich kann am Wochenende Klavier spielen.’",
        cols: [{ k: "p1", label: "Position 1", color: "#555" }, { k: "v", label: "Verb (Pos. 2)", color: "#d0263d" }, { k: "mf", label: "Mittelfeld", color: "#2f6db5" }, { k: "end", label: "Satzende", color: "#d0263d" }],
        items: [{ t: "Ich", k: "p1" }, { t: "kann", k: "v" }, { t: "am Wochenende", k: "mf" }, { t: "Klavier", k: "mf" }, { t: "spielen", k: "end" }]
      }
    },
    {
      id: "g-gern",
      title: "[[gern]] (like doing) and how well: [[sehr gut]] … [[gar nicht]]",
      body: [
        "German says ‘like doing’ with a verb + [[gern]]: [[Ich schwimme gern.]] = I like swimming. Stronger: [[sehr gern]]. Negative: [[nicht gern]]. Favourite: [[am liebsten]].",
        "With können: [[Ich kann gut schwimmen.]] (ability) ≠ [[Ich schwimme gern.]] (preference). You can like something you can't do well!",
        "[[spielen]] for games, sports with balls and instruments: [[Fußball / Schach / Klavier spielen]]. [[machen]] for many other sports: [[Yoga / Sport / Judo machen]]. [[fahren]] for wheels and snow: [[Rad / Ski fahren]]."
      ],
      info: [
        { type: "scale", title: "💪 How well can you do it?", colors: ["#d0263d", "#1f8a4c"], items: [
          { v: 4, fr: "Ich kann gar nicht schwimmen.", en: "not at all", pic: "🙅" }, { v: 26, fr: "Ich kann nicht so gut schwimmen.", en: "not so well", pic: "😕" }, { v: 50, fr: "Ich kann ein bisschen schwimmen.", en: "a little", pic: "🤏" },
          { v: 74, fr: "Ich kann gut schwimmen.", en: "well", pic: "🙂" }, { v: 96, fr: "Ich kann sehr gut schwimmen!", en: "very well", pic: "🏆" }
        ], ends: ["−", "+ + +"] },
        { type: "compare", title: "⚽ spielen, machen or fahren?", cols: [
          { head: "spielen", color: "#2f6db5", pic: "⚽", lines: [["Fußball spielen", "football"], ["Klavier spielen", "piano"], ["Schach spielen", "chess"], ["Karten spielen", "cards"]] },
          { head: "machen", color: "#1f8a4c", pic: "🧘", lines: [["Sport machen", "sport"], ["Yoga machen", "yoga"], ["Fotos machen", "photos"], ["Musik machen", "music"]] },
          { head: "fahren", color: "#b8651b", pic: "🚴", lines: [["Rad fahren", "cycling"], ["Ski fahren", "skiing"], ["Skateboard fahren", "skateboarding"], ["Auto fahren", "driving"]] }
        ] }
      ],
      widget: {
        type: "combo", label: "Like it? Can do it? · pick an activity and an answer",
        rows: [{ k: "gern", label: "❤️ like it" }, { k: "ngern", label: "👎 don't like it" }, { k: "kann", label: "💪 can do it well" }, { k: "nkann", label: "🙅 can't do it" }],
        cols: [{ k: "koch", label: "🍳 kochen" }, { k: "ski", label: "⛷️ Ski fahren" }, { k: "klavier", label: "🎹 Klavier spielen" }],
        out: {
          "gern|koch": ["Ich koche gern.", "I like cooking."], "gern|ski": ["Ich fahre gern Ski.", "I like skiing.", "fahren is in position 2, Ski at the end"], "gern|klavier": ["Ich spiele gern Klavier.", "I like playing the piano."],
          "ngern|koch": ["Ich koche nicht gern.", "I don't like cooking."], "ngern|ski": ["Ich fahre nicht gern Ski.", "I don't like skiing."], "ngern|klavier": ["Ich spiele nicht gern Klavier.", "I don't like playing the piano."],
          "kann|koch": ["Ich kann gut kochen.", "I can cook well."], "kann|ski": ["Ich kann gut Ski fahren.", "I can ski well.", "Satzklammer: kann … fahren"], "kann|klavier": ["Ich kann gut Klavier spielen.", "I can play the piano well."],
          "nkann|koch": ["Ich kann nicht kochen.", "I can't cook."], "nkann|ski": ["Ich kann nicht Ski fahren.", "I can't ski."], "nkann|klavier": ["Ich kann nicht Klavier spielen.", "I can't play the piano."]
        }
      }
    },
    {
      id: "g-kompliment",
      title: "Compliments, requests and thanks",
      body: [
        "Compliments: [[Du kannst wirklich toll tanzen!]] · [[Das ist super / fantastisch / wunderschön!]] · [[Dein Kleid ist sehr schön!]] · [[Wow!]]",
        "React: [[Danke!]] · [[Das ist (aber) nett!]] · [[Findest du?]] (modest) · [[Oh, danke schön!]]",
        "Polite requests with können: [[Kannst du mir bitte helfen?]] · [[Können Sie das Fenster bitte aufmachen?]] — [[Ja, gern.]] · [[Klar!]] · [[Natürlich.]] · [[Tut mir leid, das geht nicht.]]"
      ],
      info: { type: "flow", title: "🗺️ Conversation map · compliment and request", lanes: ["Amaka", "Yuki"], av: ["f4", "f2"], steps: [
        { s: 0, fr: "Du kannst wirklich toll tanzen!", en: "You can really dance brilliantly!" },
        { s: 1, fr: "Danke! Das ist aber nett.", en: "Thanks! That's really kind.", alt: ["Findest du?", "Oh, danke schön!"] },
        { s: 0, fr: "Kannst du mir mal ein paar Schritte zeigen?", en: "Can you show me a few steps some time?" },
        { s: 1, fr: "Ja, gern! Am Samstag?", en: "Yes, sure! On Saturday?", alt: ["Klar!", "Tut mir leid, ich habe keine Zeit."] },
        { s: 0, fr: "Super, vielen Dank!", en: "Great, thanks a lot!" }
      ] },
      widget: {
        type: "sort", label: "Compliment, request or reaction? Sort the sentences",
        cols: [{ k: "k", label: "🌟 Kompliment", color: "#e8a317" }, { k: "b", label: "🙏 Bitte", color: "#2f6db5" }, { k: "r", label: "💬 Reaktion", color: "#1f8a4c" }],
        items: [{ t: "Du singst wunderschön!", k: "k" }, { t: "Kannst du mir bitte helfen?", k: "b" }, { t: "Danke, das ist nett!", k: "r" }, { t: "Dein Foto ist fantastisch!", k: "k" }, { t: "Können Sie bitte langsam sprechen?", k: "b" }, { t: "Ja, gern!", k: "r" }, { t: "Findest du?", k: "r" }]
      }
    }
  ],

  expressions: [
    { fn: "Über Hobbys sprechen", fnEn: "hobbies", icon: "⚽", items: [
      ["Was machst du in deiner Freizeit?", "What do you do in your free time?", "du", true],
      ["Was ist Ihr Hobby?", "What's your hobby?", "sie"],
      ["Ich spiele gern Fußball. · Ich lese gern.", "I like playing football. · I like reading.", "std", true],
      ["Mein Hobby ist Fotografieren.", "My hobby is photography.", "std"],
      ["Am liebsten tanze ich.", "Most of all I like dancing.", "std"]
    ] },
    { fn: "Über Fähigkeiten sprechen", fnEn: "abilities", icon: "💪", items: [
      ["Kannst du schwimmen?", "Can you swim?", "du", true],
      ["Ich kann (sehr) gut kochen.", "I can cook (very) well.", "std", true],
      ["Ich kann ein bisschen Gitarre spielen.", "I can play the guitar a little.", "std"],
      ["Das kann ich gar nicht.", "I can't do that at all.", "std", true]
    ] },
    { fn: "Komplimente machen", fnEn: "compliments", icon: "🌟", items: [
      ["Du kannst wirklich toll tanzen!", "You can really dance brilliantly!", "du", true],
      ["Das ist super / fantastisch / wunderschön!", "That's great / fantastic / beautiful!", "std", true],
      ["Danke! Das ist aber nett!", "Thanks! That's really kind!", "std", true],
      ["Findest du?", "Do you think so?", "du"]
    ] },
    { fn: "Um etwas bitten", fnEn: "requests", icon: "🙏", items: [
      ["Kannst du mir bitte helfen?", "Can you help me, please?", "du", true],
      ["Können Sie bitte …?", "Could you … please?", "sie", true],
      ["Ja, gern. · Klar! · Natürlich.", "Yes, sure. · Of course!", "std", true],
      ["Tut mir leid, das geht nicht.", "Sorry, that's not possible.", "std"]
    ] }
  ],

  sounds: {
    intro: "Long and short <b>ö</b> and <b>ü</b>. For ö, say ‘e’ (as in ‘bed’ or long ‘ay’) and round your lips; for ü, say ‘i’ (‘ee’) and round your lips. Short before double consonants: [[können]], [[Glück]]. Long before one consonant or h: [[schön]], [[Bücher]], [[früh]].",
    letters: [
      { l: "ö", name: "[øː] schön · [œ] können", tip: "Long: [[schön]], [[hören]], [[Österreich]]. Short: [[können]], [[Köln]], [[zwölf]].", ex: ["schön", "hören", "können", "zwölf"] },
      { l: "ü", name: "[yː] Bücher · [ʏ] fünf", tip: "Long: [[Bücher]], [[üben]], [[früh]], [[grün]]. Short: [[fünf]], [[Glück]], [[München]].", ex: ["grün", "üben", "fünf", "München"] }
    ],
    pairs: [
      { a: ["kann", "can (ich/er)"], b: ["können", "can (wir/sie)"], note: "a / ö" },
      { a: ["schon", "already"], b: ["schön", "beautiful"], note: "o / ö" },
      { a: ["die Mutter", "the mother"], b: ["die Mütter", "the mothers"], note: "u / ü" },
      { a: ["vier", "four"], b: ["für", "for"], note: "i / ü" },
      { a: ["Ich schwimme gern.", "I like swimming."], b: ["Ich kann schwimmen.", "I can swim."], note: "gern / können" },
      { a: ["kennen", "to know (a person)"], b: ["können", "can"], note: "e / ö" }
    ]
  },
  classify: {
    label: "👂 Langes oder kurzes ü?", q: "Listen: is the ü/ö long or short?",
    options: ["lang", "kurz"],
    items: [{ say: "grün", a: 0 }, { say: "fünf", a: 1 }, { say: "schön", a: 0 }, { say: "können", a: 1 }, { say: "üben", a: 0 }, { say: "Glück", a: 1 }, { say: "hören", a: 0 }, { say: "zwölf", a: 1 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Yuki macht Salsa.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Was kann Tomás sehr gut?", options: ["Paella kochen", "Salsa tanzen", "Klavier spielen"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Amaka kann gut tanzen.", ok: false, explain: "« Nein, leider gar nicht. Aber ich kann gut singen! »" },
    { type: "tf", tag: "Dialog 3", s: "Emre kann sehr gut kochen.", ok: false, explain: "« Ich kann nicht so gut kochen. »" },
    { type: "mcq", tag: "Dialog 4", q: "Was kann Herr Becker nicht gut?", options: ["laufen", "schwimmen", "lernen"], answer: 0 },
    { type: "tf", tag: "Dialog 5", s: "Malte wandert sehr gern.", ok: true },
    { type: "fill", tag: "können", sentence: "Ich ___ gut schwimmen.", options: ["kann", "kannt", "könne"], answer: 0 },
    { type: "fill", tag: "können", sentence: "___ du Gitarre spielen?", options: ["Kannst", "Kann", "Könnst"], answer: 0 },
    { type: "fill", tag: "können", sentence: "Yuki ___ toll tanzen.", options: ["kann", "kannt", "können"], answer: 0 },
    { type: "fill", tag: "können", sentence: "___ ihr Schach spielen?", options: ["Könnt", "Kannt", "Können"], answer: 0 },
    { type: "type", tag: "können", q: "du-form of können: du …", answers: ["kannst", "du kannst"] },
    { type: "order", tag: "Satzklammer", en: "I can play the guitar very well.", words: ["Ich", "kann", "sehr", "gut", "Gitarre", "spielen."] },
    { type: "order", tag: "Satzklammer", en: "Can you help me, please?", words: ["Kannst", "du", "mir", "bitte", "helfen?"] },
    { type: "order", tag: "Satzklammer", en: "Unfortunately I can't come today.", words: ["Heute", "kann", "ich", "leider", "nicht", "kommen."] },
    { type: "fill", tag: "Satzklammer", sentence: "Er kann sehr gut Ski ___.", options: ["fahren", "fährt", "fahrt"], answer: 0, explain: "Infinitive at the end." },
    { type: "fill", tag: "gern", sentence: "Ich lese ___ Krimis.", options: ["gern", "gut", "kann"], answer: 0 },
    { type: "fill", tag: "spielen / machen / fahren", sentence: "Ich ___ gern Yoga.", options: ["mache", "spiele", "fahre"], answer: 0 },
    { type: "fill", tag: "spielen / machen / fahren", sentence: "Wir ___ am Wochenende Rad.", options: ["fahren", "spielen", "machen"], answer: 0 },
    { type: "fill", tag: "spielen / machen / fahren", sentence: "Malte ___ Tischtennis.", options: ["spielt", "macht", "fährt"], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Du kannst wirklich toll singen!", options: ["Danke, das ist aber nett!", "Gern geschehen!", "Nein, ich kann."], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Kannst du mir bitte helfen?", options: ["Klar, kein Problem!", "Ich tanze gern.", "Das ist aber nett!"], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Was machst du in deiner Freizeit?", options: ["Ich fotografiere gern.", "Ich kann.", "Am Montag."], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "Was passt nicht?", options: ["das Klavier", "schwimmen", "wandern", "joggen"], answer: 0, explain: "das Klavier is an instrument; the others are activities." },
    { type: "mcq", tag: "Wortschatz", q: "Someone who does nothing and relaxes on the sofa …", options: ["faulenzt", "wandert", "joggt"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What can the person NOT do?", say: "Ich kann gut kochen und backen, aber ich kann gar nicht singen.", options: ["sing", "cook", "bake"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What does the person like doing?", say: "In meiner Freizeit male ich gern. Und ich höre gern Jazz.", options: ["painting and jazz", "hiking and rock", "cooking and pop"], answer: 0 }
  ],

  roleplays: [
    { title: "🎉 Neue Leute · Hobbys", brief: "At a language café, you talk about hobbies with someone new.", memo: ["Ich … gern.", "Ich kann gut / nicht…", "Und du?", "Kannst du…?"], partner: "m1", you: "f4",
      turns: [
        { them: "Was machst du gern in deiner Freizeit?", themEn: "What do you like doing in your free time?", hint: "You like singing and reading.", you: "Ich singe gern und ich lese gern.", youEn: "I like singing and I like reading." },
        { them: "Kannst du gut singen?", themEn: "Can you sing well?", hint: "Yes, quite well; you sing in a choir.", you: "Ja, ganz gut. Ich singe in einem Chor.", youEn: "Yes, quite well. I sing in a choir." },
        { them: "Toll! Ich kann gar nicht singen.", themEn: "Great! I can't sing at all.", hint: "Ask what he can do well.", you: "Und was kannst du gut machen?", youEn: "And what can you do well?" },
        { them: "Ich kann gut kochen. Paella!", themEn: "I can cook well. Paella!", hint: "Compliment him / react enthusiastically.", you: "Super! Kannst du mal für uns kochen?", youEn: "Great! Can you cook for us some time?" }
      ] },
    { title: "🌟 Komplimente machen", brief: "Your friend just played the piano at a concert. Pay compliments; react modestly when she compliments you.", memo: ["Du kannst wirklich toll…", "Das war fantastisch!", "Danke, das ist nett!"], partner: "f2", you: "m3",
      turns: [
        { them: "Na, wie war das Konzert?", themEn: "So, how was the concert?", hint: "Fantastic! She can really play the piano brilliantly.", you: "Fantastisch! Du kannst wirklich toll Klavier spielen!", youEn: "Fantastic! You can really play the piano brilliantly!" },
        { them: "Danke! Und deine Fotos vom Konzert sind super!", themEn: "Thanks! And your photos of the concert are great!", hint: "Thank her; ask modestly ‘Do you think so?’", you: "Danke! Findest du?", youEn: "Thanks! Do you think so?" },
        { them: "Ja! Kannst du mir die Fotos schicken?", themEn: "Yes! Can you send me the photos?", hint: "Of course, gladly.", you: "Ja, natürlich, gern!", youEn: "Yes, of course, gladly!" }
      ] }
  ],

  projekte: [
    { title: "Projekt · Unsere Talent-Börse", intro: "Create a class ‘talent exchange’: everyone offers something they can do and looks for something they want to learn.",
      steps: [["Vorbereitung", ["Think: What can you do well? What would you like to learn?", "Collect words for your talents (dictionary)."]], ["Durchführung", ["Write a card: [[Ich kann gut… Ich suche jemanden: Wer kann…?]]", "Use the Satzklammer correctly (infinitive at the end)."]], ["Präsentation", ["Pin the cards on a board. Find a partner: [[Du kannst gut kochen? Ich kann gut Gitarre spielen. Tauschen wir?]]"]]],
      phrases: ["Ich kann gut …", "Wer kann …?", "Ich möchte … lernen.", "Tauschen wir?"],
      model: { type: "card", style: "board", caption: "📌 Talent cards · tap a line", title: "TALENT-BÖRSE · KURS A1", sub: "Ich kann … · Ich suche …", rows: [["Tomás", "kann gut kochen 🥘 · sucht: Klavier 🎹", "Ich kann gut kochen. Wer kann Klavier spielen?"], ["Yuki", "kann Salsa tanzen 💃 · sucht: Gitarre 🎸", "Ich kann Salsa tanzen. Wer kann Gitarre spielen?"], ["Amaka", "kann singen 🎤 · sucht: Schwimmen 🏊", "Ich kann gut singen. Wer kann mir Schwimmen zeigen?"], ["Emre", "kann Fußball spielen ⚽ · sucht: Kochen 🍳", "Ich kann Fußball spielen. Wer kann gut kochen?"]], foot: "Tauschen wir? 🤝" } }
  ],
  pruefung: {
    skill: "Sprechen, Teil 3", title: "Goethe A1 speaking part 3: asking for something and reacting",
    about: "In <b>Sprechen Teil 3</b> you get cards with a <b>picture</b> (e.g. a window, a pen, a guitar). You make a <b>request</b> to your partner using the picture, and your partner reacts. Requests with [[Können Sie / Kannst du … bitte …?]] are perfect.",
    tips: ["Look at the picture and think of one verb: 🪟 → [[das Fenster aufmachen]], 🖊️ → [[einen Kuli geben]].", "Build the bracket: [[Kannst du bitte das Fenster aufmachen?]]", "Reactions: [[Ja, gern.]] · [[Natürlich.]] · [[Hier, bitte.]] · [[Tut mir leid, …]]", "Don't forget [[bitte]] and [[danke]]!"],
    items: [
      { type: "mcq", q: "Picture: 🖊️. Your request:", options: ["Kannst du mir bitte einen Kuli geben?", "Du Kuli bitte.", "Kuli kannst du?"], answer: 0 },
      { type: "mcq", q: "Picture: 🎵 (music too loud). Your request:", options: ["Können Sie die Musik bitte leiser machen?", "Können Sie bitte Musik?", "Musik ist laut, bitte."], answer: 0 },
      { type: "mcq", q: "Your partner asks: « Kannst du mir helfen? » You react:", options: ["Ja, gern!", "Ich kann gern.", "Helfen."], answer: 0 },
      { type: "mcq", q: "Picture: 🪟. Which request is correct?", options: ["Kannst du bitte das Fenster aufmachen?", "Kannst du bitte aufmachen das Fenster?", "Du kannst das Fenster bitte?"], answer: 0 },
      { type: "listen", q: "What does the person want?", say: "Entschuldigung, können Sie bitte langsam sprechen? Ich verstehe nicht so gut Deutsch.", options: ["the other person to speak slowly", "a pen", "help with a bag"], answer: 0 }
    ]
  },
  spiel: {
    title: "Pantomime · guess the hobby",
    intro: "Imagine someone acting out a hobby. Which German sentence fits?",
    items: [
      { type: "mcq", q: "🏊 Arms moving, holding breath…", options: ["Er schwimmt.", "Er wandert.", "Er singt."], answer: 0 },
      { type: "mcq", q: "📸 One eye closed, clicking…", options: ["Sie fotografiert.", "Sie malt.", "Sie liest."], answer: 0 },
      { type: "mcq", q: "🎸 Strumming in the air…", options: ["Er spielt Gitarre.", "Er macht Gitarre.", "Er fährt Gitarre."], answer: 0 },
      { type: "mcq", q: "🛋️ Lying down, yawning…", options: ["Sie faulenzt.", "Sie joggt.", "Sie tanzt."], answer: 0 },
      { type: "mcq", q: "⛷️ Knees bent, poles in hands…", options: ["Er fährt Ski.", "Er spielt Ski.", "Er macht Ski."], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "bars", title: "⚽ Popular club sports in Germany (members, rough order)", items: [
      { fr: "Fußball", en: "football", v: 100, pic: "⚽" }, { fr: "Turnen", en: "gymnastics", v: 70, pic: "🤸" }, { fr: "Tennis", en: "tennis", v: 20, pic: "🎾" }, { fr: "Schießsport", en: "shooting", v: 18, pic: "🎯" }, { fr: "Alpinismus · Wandern", en: "mountaineering, hiking", v: 18, pic: "⛰️" }, { fr: "Leichtathletik", en: "athletics", v: 11, pic: "🏃" }
    ], source: "Approximate shares based on the German Olympic Sports Confederation's membership statistics.", note: "Football clubs have by far the most members: several million." }
  ],
  culture: [
    { icon: "🏟️", kind: "Landeskunde", t: "Der Verein", d: "Germans love clubs (<b>Vereine</b>): sports clubs, choirs, chess clubs, allotment clubs, carnival clubs… There are about 600,000 registered clubs in Germany. Membership is cheap, and a club is a great way to meet people and practise German." },
    { icon: "🎶", kind: "D-A-CH", t: "Music", d: "Austria and Germany are famous for classical music (Mozart, Beethoven, Bach), and many children learn an instrument at a <b>Musikschule</b>. Choirs are popular everywhere, from churches to companies." },
    { icon: "🥾", kind: "Landeskunde", t: "Wandern", d: "Hiking is a national hobby: forests, the Alps, the Harz, the Black Forest… Many routes are marked, and huts (<b>Hütten</b>) serve food. Sunday walks (<b>Spaziergang</b>) are a family tradition." },
    { icon: "💬", kind: "Sprache", t: "Hobbies with -ieren", d: "Many hobby verbs end in <b>-ieren</b> and come from French or English: [[fotografieren]], [[trainieren]], [[campieren]], [[telefonieren]]. They're stressed on -IE-: fotograFIEren." },
    { icon: "🙃", kind: "Klischee?", t: "« Germans don't pay compliments. »", d: "Germans may be more reserved than some cultures, and compliments are often quite direct: [[Das hast du super gemacht!]] A typical German reaction to a compliment is modest: [[Findest du?]] or [[Ach, das war doch nichts.]]" }
  ],
  tips: [
    { icon: "🧱", t: "The bracket", d: "Modal verb in position 2, infinitive at the end: ich <b>kann</b> … <b>schwimmen</b>." },
    { icon: "❤️", t: "gern = like + -ing", d: "[[Ich tanze gern]] = I like dancing. No ‘like’ verb needed!" },
    { icon: "🎯", t: "ich kann = er kann", d: "Modal verbs have no ending in ich and er/sie/es." }
  ],
  mistakes: [
    ["Ich kann spielen Gitarre.", "Ich kann Gitarre spielen.", "infinitive at the end"],
    ["Er kannt schwimmen.", "Er kann schwimmen.", "er kann (no -t)"],
    ["Ich kann zu schwimmen.", "Ich kann schwimmen.", "no zu with können"],
    ["Ich mag tanzen. (= I like dancing)", "Ich tanze gern.", "verb + gern"],
    ["Ich spiele Yoga.", "Ich mache Yoga.", "Yoga machen"],
    ["Ich mache Rad.", "Ich fahre Rad.", "Rad fahren"],
    ["Kannst du helfen mir?", "Kannst du mir helfen?", "infinitive at the end"],
    ["Könnt du kommen?", "Kannst du kommen?", "du kannst"]
  ]
});
