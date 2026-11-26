// Lektion 17 · Was willst du werden? (Menschen A1, Modul 6, book pp. 95–98: Pläne und Wünsche)
// Topic: wishes, dreams and plans · talking about the future · a newspaper text · creative writing
// Grammar: the modal verb wollen · the prepositions mit (+ Dativ) and ohne (+ Akkusativ)
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l17", rubrique: 6, num: 17,
  title: "What do you want to be?",
  titleFr: "Was willst du werden?",
  pages: "Book pp. 95–98 · Pläne und Wünsche",
  opener: { fr: "Was willst du später machen? — Ich will mit meiner Band eine Weltreise machen, ohne Stress und ohne Termine!", en: "What do you want to do later? — I want to go on a world trip with my band, without stress and without appointments!" },
  hero: { scene: "spectacle", people: { "Malte": "m2", "Amaka": "f4", "Selin": "k2" } },
  situations: [
    ["🌟", "Wünsche", "wishes: [[Ich will …]] · [[Ich möchte gern …]] · [[Mein Traum ist …]]"],
    ["🗺️", "Pläne", "plans: [[Nächstes Jahr will ich …]] · [[In fünf Jahren …]] · [[Ich habe vor, …]]"],
    ["👩‍🚀", "Traumberufe", "dream jobs: [[Popstar]], [[Pilotin]], [[Tierarzt]], [[Fußballspieler]], [[Astronautin]]…"],
    ["🤝", "mit / ohne", "[[mit meiner Familie]] · [[mit dem Fahrrad]] · [[ohne meinen Freund]] · [[ohne Handy]]"],
    ["🌳", "Der Wunschbaum", "writing your wishes on a wish tree"]
  ],
  goals: [
    "Talk about wishes and dreams: [[Ich will einmal nach Australien reisen.]] · [[Mein Traum ist ein Haus am Meer.]]",
    "Talk about plans for the future: [[Nächstes Jahr will ich den Führerschein machen.]]",
    "Conjugate [[wollen]]: [[ich will]], [[du willst]], [[er will]] and use it in the Satzklammer",
    "Compare [[wollen]] (strong will, plan) and [[möchte]] (polite wish)",
    "Use [[mit]] + Dativ and [[ohne]] + Akkusativ: [[mit meinem Bruder]], [[ohne meinen Bruder]]",
    "Read a short newspaper text about people's dreams and write your own"
  ],
  glance: [
    ["🗣️", "Kommunikation", "wishes · plans · dreams · dream jobs"],
    ["🧩", "Grammatik", "Modalverb wollen · wollen vs möchte · mit + Dativ · ohne + Akkusativ"],
    ["🗂️", "Wortschatz", "life goals · dream jobs · future time expressions"],
    ["🔊", "Aussprache", "w = [v]: wollen, will, Wunsch · the short i in will, willst"],
    ["⭐", "The phrase to learn first", "[[Was willst du später werden? — Ich will Tierärztin werden!]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "What do you want to be?", titleFr: "Im Park · Was willst du werden?",
      note: "Yuki babysits Selin (Frau Kaya's daughter). Listen to [[wollen]] + infinitive at the end: [[Ich will … werden]].",
      scene: "jardin", people: { "Yuki": "f2", "Selin": "k2" },
      lines: [
        ["Yuki", "Selin, was willst du später einmal werden?", "Selin, what do you want to be when you grow up?"],
        ["Selin", "Ich will Tierärztin werden! Ich liebe Tiere. Und du?", "I want to be a vet! I love animals. And you?"],
        ["Yuki", "Ich will Architektin werden. Ich will schöne und grüne Häuser bauen.", "I want to be an architect. I want to build beautiful, green houses."],
        ["Selin", "Willst du in Deutschland bleiben oder nach Japan zurückgehen?", "Do you want to stay in Germany or go back to Japan?"],
        ["Yuki", "Das weiß ich noch nicht. Vielleicht will ich zuerst ein paar Jahre hier arbeiten.", "I don't know yet. Maybe I'll want to work here for a few years first."],
        ["Selin", "Dann bau mir bitte ein Haus mit einem großen Garten. Für meine Tiere!", "Then please build me a house with a big garden. For my animals!"]
      ],
      glossary: [["später einmal", "later on, one day"], ["werden", "to become"], ["die Tierärztin / der Tierarzt", "the vet"], ["bauen", "to build"], ["zurückgehen", "to go back"], ["Das weiß ich noch nicht.", "I don't know yet."]]
    },
    {
      id: "d2", n: 2, title: "Plans for next year", titleFr: "Silvester · Gute Vorsätze",
      note: "On New Year's Eve the friends talk about their New Year's resolutions. Listen to [[wollen]] in all persons and to future time expressions.",
      scene: "fete", people: { "Tomás": "m1", "Lisa": "f1", "Jonas": "m5" },
      lines: [
        ["Tomás", "Und? Was sind eure guten Vorsätze für das neue Jahr?", "So? What are your New Year's resolutions?"],
        ["Lisa", "Ich will mehr Sport machen und weniger Schokolade essen. Wie jedes Jahr!", "I want to do more sport and eat less chocolate. Like every year!"],
        ["Jonas", "Ich will den Führerschein machen. Ich bin achtundzwanzig und kann noch nicht Auto fahren!", "I want to get my driving licence. I'm twenty-eight and still can't drive!"],
        ["Tomás", "Wir wollen alle zusammen im Sommer an die Ostsee fahren, oder?", "We all want to go to the Baltic Sea together in summer, right?"],
        ["Lisa", "Ja! Und du, Tomás? Was willst du?", "Yes! And you, Tomás? What do you want?"],
        ["Tomás", "Ich will die B1-Prüfung schaffen und ein eigenes Restaurant eröffnen. Mit spanischen Tapas!", "I want to pass the B1 exam and open my own restaurant. With Spanish tapas!"]
      ],
      glossary: [["der gute Vorsatz", "the (New Year's) resolution"], ["mehr ↔ weniger", "more ↔ less"], ["den Führerschein machen", "to take one's driving test"], ["die Ostsee", "the Baltic Sea"], ["schaffen", "to manage, pass"], ["eröffnen", "to open (a business)"]]
    },
    {
      id: "d3", n: 3, title: "With or without?", titleFr: "Im Reisebüro · Mit oder ohne Frühstück?",
      note: "Emre plans a surprise trip for his parents' anniversary. Listen to [[mit]] + Dativ and [[ohne]] + Akkusativ.",
      scene: "bureau", staff: "Reiseberaterin", people: { "Reiseberaterin": "f3", "Emre": "m3" },
      lines: [
        ["Emre", "Guten Tag! Meine Eltern haben Hochzeitstag. Ich will ihnen eine Reise schenken.", "Hello! It's my parents' wedding anniversary. I want to give them a trip."],
        ["Reiseberaterin", "Wie schön! Wohin wollen sie denn fahren?", "How lovely! Where do they want to go?"],
        ["Emre", "Ans Meer. Meine Mutter will schon lange nach Rügen. Mit dem Zug, nicht mit dem Auto.", "To the sea. My mother has wanted to go to Rügen for ages. By train, not by car."],
        ["Reiseberaterin", "Gut. Und das Hotel: mit oder ohne Frühstück?", "Good. And the hotel: with or without breakfast?"],
        ["Emre", "Mit Frühstück, bitte. Und mit Blick aufs Meer! Ohne Meerblick ist es nicht romantisch.", "With breakfast, please. And with a sea view! Without a sea view it's not romantic."],
        ["Reiseberaterin", "Und fahren Sie mit?", "And are you going with them?"],
        ["Emre", "Nein, nein! Meine Eltern fahren ohne mich. Sie wollen endlich mal Ruhe haben!", "No, no! My parents are going without me. They finally want some peace and quiet!"]
      ],
      glossary: [["der Hochzeitstag", "the wedding anniversary"], ["schenken", "to give as a present"], ["mit dem Zug", "by train"], ["ohne Frühstück", "without breakfast"], ["der Meerblick", "the sea view"], ["ohne mich", "without me"]]
    },
    {
      id: "d4", n: 4, title: "A dream from the newspaper", titleFr: "Im Café · Hast du das gelesen?",
      note: "Amaka reads Malte a newspaper story about a woman who made her dream come true. Listen to [[wollen]] in the past ([[wollte]]) and the Perfekt.",
      scene: "cafe", people: { "Amaka": "f4", "Malte": "m2" },
      lines: [
        ["Amaka", "Hör mal: Eine Frau aus Dresden ist mit siebzig Jahren mit dem Fahrrad nach Rom gefahren!", "Listen: a woman from Dresden cycled to Rome at the age of seventy!"],
        ["Malte", "Mit siebzig? Wow! Warum?", "At seventy? Wow! Why?"],
        ["Amaka", "Sie wollte das schon immer machen. Aber sie hatte nie Zeit: Arbeit, Kinder, Haus …", "She'd always wanted to do it. But she never had time: work, children, house …"],
        ["Malte", "Und ist sie allein gefahren?", "And did she go alone?"],
        ["Amaka", "Ja, ohne ihren Mann. Er fährt nicht gern Fahrrad. Er ist mit dem Flugzeug nach Rom gekommen, und sie haben dort zusammen gefeiert.", "Yes, without her husband. He doesn't like cycling. He flew to Rome, and they celebrated there together."],
        ["Malte", "Toll! Das zeigt: Man ist nie zu alt für seine Träume.", "Great! It shows you're never too old for your dreams."]
      ],
      glossary: [["Hör mal!", "Listen!"], ["mit siebzig Jahren", "at (the age of) seventy"], ["Sie wollte …", "She wanted …"], ["schon immer", "always (all along)"], ["allein", "alone"], ["der Traum", "the dream"]]
    },
    {
      id: "d5", n: 5, title: "My big dream", titleFr: "Im Proberaum · Ich will auf die Bühne!",
      note: "Malte plays guitar in a band. He talks to Amaka about their plans. Listen to the contrast between [[wollen]] and [[möchte]].",
      scene: "spectacle", people: { "Malte": "m2", "Amaka": "f4" },
      lines: [
        ["Amaka", "Eure Band ist richtig gut! Was wollt ihr erreichen?", "Your band is really good! What do you want to achieve?"],
        ["Malte", "Wir wollen nächstes Jahr ein Album aufnehmen. Und wir wollen auf großen Festivals spielen.", "We want to record an album next year. And we want to play at big festivals."],
        ["Amaka", "Wollt ihr Popstars werden?", "Do you want to become pop stars?"],
        ["Malte", "Nein, berühmt sein ist nicht so wichtig. Aber ich will von der Musik leben, ohne Büro und ohne Chef!", "No, being famous isn't that important. But I want to live from music, without an office and without a boss!"],
        ["Amaka", "Und jetzt? Was möchtest du jetzt?", "And now? What would you like now?"],
        ["Malte", "Jetzt möchte ich ein Bier. Und dann spielen wir noch ein Lied für dich!", "Now I'd like a beer. And then we'll play one more song for you!"]
      ],
      glossary: [["erreichen", "to achieve"], ["ein Album aufnehmen", "to record an album"], ["berühmt", "famous"], ["wichtig", "important"], ["von der Musik leben", "to live from music"], ["das Lied", "the song"]]
    }
  ],

  vocab: [
    { t: "der Wunsch", pl: "die Wünsche", g: "m", en: "the wish", pic: "🌠", cat: "Wünsche und Pläne" },
    { t: "der Traum", pl: "die Träume", g: "m", en: "the dream", pic: "💭", cat: "Wünsche und Pläne" },
    { t: "der Plan", pl: "die Pläne", g: "m", en: "the plan", pic: "🗺️", cat: "Wünsche und Pläne" },
    { t: "das Ziel", pl: "die Ziele", g: "n", en: "the goal", pic: "🎯", cat: "Wünsche und Pläne" },
    { t: "der Vorsatz", pl: "die Vorsätze", g: "m", en: "the resolution", pic: "📝", cat: "Wünsche und Pläne", note: "[[gute Vorsätze]] (for New Year)" },
    { t: "die Zukunft", g: "f", en: "the future", pic: "🔮", cat: "Wünsche und Pläne", note: "[[in der Zukunft]]" },
    { t: "die Weltreise", pl: "die Weltreisen", g: "f", en: "the world trip", pic: "🌍", cat: "Wünsche und Pläne" },
    { t: "der Führerschein", pl: "die Führerscheine", g: "m", en: "the driving licence", pic: "🪪", cat: "Wünsche und Pläne" },
    { t: "die Prüfung", pl: "die Prüfungen", g: "f", en: "the exam", pic: "📝", cat: "Wünsche und Pläne", note: "[[eine Prüfung machen / schaffen]]" },
    { t: "der Beruf", pl: "die Berufe", g: "m", en: "the job, profession", pic: "💼", cat: "Traumberufe", note: "[[der Traumberuf]]" },
    { t: "der Tierarzt", pl: "die Tierärzte", g: "m", en: "the vet", pic: "🐶", cat: "Traumberufe", note: "[[die Tierärztin]]" },
    { t: "der Architekt", pl: "die Architekten", g: "m", en: "the architect", pic: "📐", cat: "Traumberufe", note: "[[die Architektin]]" },
    { t: "der Pilot", pl: "die Piloten", g: "m", en: "the pilot", pic: "👨‍✈️", cat: "Traumberufe", note: "[[die Pilotin]]" },
    { t: "der Sänger", pl: "die Sänger", g: "m", en: "the singer", pic: "🎤", cat: "Traumberufe", note: "[[die Sängerin]]" },
    { t: "der Fußballspieler", pl: "die Fußballspieler", g: "m", en: "the footballer", pic: "⚽", cat: "Traumberufe" },
    { t: "der Astronaut", pl: "die Astronauten", g: "m", en: "the astronaut", pic: "👩‍🚀", cat: "Traumberufe", note: "[[die Astronautin]]" },
    { t: "die Band", pl: "die Bands", g: "f", en: "the band", pic: "🎸", cat: "Traumberufe" },
    { t: "das Lied", pl: "die Lieder", g: "n", en: "the song", pic: "🎶", cat: "Traumberufe" },
    { t: "die Bühne", pl: "die Bühnen", g: "f", en: "the stage", pic: "🎭", cat: "Traumberufe" },
    { t: "wollen", en: "to want (to)", pic: "💪", cat: "Verben", note: "[[ich will]], [[du willst]], [[er will]]" },
    { t: "werden", en: "to become", pic: "🦋", cat: "Verben", note: "[[du wirst]], [[er wird]]" },
    { t: "reisen", en: "to travel", pic: "🧳", cat: "Verben" },
    { t: "bauen", en: "to build", pic: "🏗️", cat: "Verben" },
    { t: "lernen", en: "to learn", pic: "📚", cat: "Verben" },
    { t: "schaffen", en: "to manage, achieve", pic: "🏆", cat: "Verben", note: "[[Du schaffst das!]]" },
    { t: "gewinnen", en: "to win", pic: "🥇", cat: "Verben" },
    { t: "berühmt", en: "famous", pic: "🌟", cat: "Adjektive" },
    { t: "reich", en: "rich", pic: "💰", cat: "Adjektive" },
    { t: "glücklich", en: "happy", pic: "😊", cat: "Adjektive" },
    { t: "wichtig", en: "important", pic: "❗", cat: "Adjektive" },
    { t: "gesund", en: "healthy", pic: "🍏", cat: "Adjektive" },
    { t: "nächstes Jahr", en: "next year", pic: "➡️", cat: "Zukunft" },
    { t: "später", en: "later", pic: "⏩", cat: "Zukunft" },
    { t: "einmal", en: "once, one day", pic: "1️⃣", cat: "Zukunft", note: "[[Ich will einmal nach Japan.]]" },
    { t: "mit", en: "with (+ Dativ)", pic: "🤝", cat: "Präpositionen" },
    { t: "ohne", en: "without (+ Akkusativ)", pic: "🚫", cat: "Präpositionen" }
  ],

  grammar: [
    {
      id: "g-wollen",
      title: "The modal verb [[wollen]]: [[Ich will Tierärztin werden.]]",
      body: [
        "[[wollen]] = to want (to), to plan to. Like all modal verbs: no ending in [[ich]] and [[er]] ([[ich will]], [[er will]]), and the vowel changes in the singular ([[i]]) but not the plural ([[o]]).",
        "Satzklammer: [[wollen]] in position 2, infinitive at the end: [[Ich <b>will</b> nächstes Jahr den Führerschein <b>machen</b>.]] · [[<b>Willst</b> du nach Japan <b>zurückgehen</b>?]]",
        "With a noun alone it's possible too, but more direct: [[Ich will ein Eis!]] (a child). Careful: German [[will]] ≠ English ‘will’! [[Ich will reisen.]] = I <b>want</b> to travel."
      ],
      info: [
        { type: "conj", title: "💪 wollen · tap a form · quiz me", verbs: [
          { inf: "wollen", en: "to want (to)", forms: ["ich |will", "du |willst", "er |will", "wir |wollen", "ihr |wollt", "sie |wollen"] },
          { inf: "werden", en: "to become", forms: ["ich |werde", "du |wirst", "er |wird", "wir |werden", "ihr |werdet", "sie |werden"] }
        ], note: "Modal verbs you know: [[können]] (L7), [[möchte]] (L9), [[wollen]] (L17). Next: [[sollen]] (L18), [[müssen]], [[dürfen]] (L21)." },
        { type: "sk", title: "🧱 wollen + infinitive at the end", rows: [
          { parts: [["Ich", "p1"], ["will", "v"], ["Tierärztin", "mf"], ["werden.", "end"]], en: "I want to be a vet." },
          { parts: [["Nächstes Jahr", "p1"], ["will", "v"], ["Jonas den Führerschein", "mf"], ["machen.", "end"]], en: "Next year Jonas wants to take his driving test." },
          { parts: [["Was", "p1"], ["willst", "v"], ["du später", "mf"], ["werden?", "end"]], en: "What do you want to be later?" },
          { parts: [["Wollt", "v"], ["ihr ein Album", "mf"], ["aufnehmen?", "end"]], en: "Do you want to record an album?" }
        ], note: "Separable verbs stay in one piece at the end: [[aufnehmen]], [[zurückgehen]]." }
      ],
      widget: {
        type: "combo", label: "Who wants what? · pick a person and a dream",
        rows: [{ k: "ich", label: "ich" }, { k: "du", label: "du (Frage)" }, { k: "selin", label: "Selin" }, { k: "wir", label: "wir" }],
        cols: [{ k: "reise", label: "🌍 eine Weltreise machen" }, { k: "beruf", label: "🐶 Tierärztin werden" }, { k: "fs", label: "🪪 den Führerschein machen" }],
        out: {
          "ich|reise": ["Ich will eine Weltreise machen.", "I want to go on a world trip.", "ich <b>will</b> (no ending)"], "ich|beruf": ["Ich will Tierärztin werden.", "I want to become a vet."], "ich|fs": ["Ich will den Führerschein machen.", "I want to take my driving test."],
          "du|reise": ["Willst du eine Weltreise machen?", "Do you want to travel round the world?", "du <b>willst</b>"], "du|beruf": ["Willst du Tierärztin werden?", "Do you want to be a vet?"], "du|fs": ["Willst du den Führerschein machen?", "Do you want to get your licence?"],
          "selin|reise": ["Selin will eine Weltreise machen.", "Selin wants to travel the world."], "selin|beruf": ["Selin will Tierärztin werden.", "Selin wants to be a vet.", "er / sie <b>will</b> (= ich)"], "selin|fs": ["Selin will den Führerschein machen.", "Selin wants to get her licence."],
          "wir|reise": ["Wir wollen eine Weltreise machen.", "We want to go round the world.", "plural: <b>wollen</b>"], "wir|beruf": ["Wir wollen Tierärzte werden.", "We want to be vets."], "wir|fs": ["Wir wollen den Führerschein machen.", "We want to take our driving test."]
        }
      }
    },
    {
      id: "g-wollen-moechte",
      title: "[[wollen]] or [[möchte]]? · will and plan vs polite wish",
      body: [
        "[[wollen]] expresses a strong wish, a decision or a plan: [[Ich will Popstar werden.]] · [[Wir wollen im Sommer an die Ostsee.]]",
        "[[möchte]] is a softer, polite wish, especially when you ask for something: [[Ich möchte einen Kaffee, bitte.]] In a shop or café, [[Ich will …]] sounds rude!",
        "Past: [[wollen]] → [[wollte]]: [[Sie wollte das schon immer machen.]] (more in Lektion 19)."
      ],
      info: [
        { type: "compare", title: "💪 wollen or 🙏 möchte?", cols: [
          { head: "wollen", en: "will, plan, decision", color: "#d0263d", pic: "💪", lines: [["Ich will Ärztin werden.", "I want to be a doctor."], ["Wir wollen nächstes Jahr heiraten.", "We want to get married next year."], ["Ich will das nicht!", "I don't want that!"]] },
          { head: "möchte", en: "polite wish, request", color: "#0f7b6c", pic: "🙏", lines: [["Ich möchte einen Tee, bitte.", "I'd like a tea, please."], ["Möchten Sie noch etwas?", "Would you like anything else?"], ["Ich möchte gern Ärztin werden.", "I'd like to be a doctor."]] }
        ], note: "In the café: [[Ich möchte …]], never [[Ich will …]]." },
        { type: "timeline", title: "🔮 Talking about the future", ends: ["jetzt", "bald", "später"], items: [
          { x: 8, fr: "heute Abend", en: "this evening", pic: "🌆" }, { x: 26, fr: "nächste Woche", en: "next week", pic: "📅" }, { x: 44, fr: "nächsten Monat", en: "next month", pic: "🗓️" },
          { x: 62, fr: "nächstes Jahr", en: "next year", pic: "🎆" }, { x: 80, fr: "in fünf Jahren", en: "in five years", pic: "🖐️" }, { x: 96, fr: "später einmal", en: "one day", pic: "🌠" }
        ], note: "German usually talks about the future with the <b>present tense</b> + a time word: [[Nächstes Jahr mache ich den Führerschein.]]" }
      ],
      widget: {
        type: "sort", label: "Which fits better: wollen or möchte?",
        cols: [{ k: "w", label: "💪 wollen (plan / will)", color: "#d0263d" }, { k: "m", label: "🙏 möchte (polite)", color: "#0f7b6c" }],
        items: [{ t: "Ich ___ einen Kaffee, bitte.", k: "m" }, { t: "Nächstes Jahr ___ ich heiraten.", k: "w" }, { t: "___ Sie noch Wasser?", k: "m" }, { t: "Ich ___ Popstar werden!", k: "w" }, { t: "Ich ___ ein Doppelzimmer, bitte.", k: "m" }, { t: "Wir ___ ein Album aufnehmen.", k: "w" }]
      }
    },
    {
      id: "g-mit-ohne",
      title: "[[mit]] + Dativ · [[ohne]] + Akkusativ",
      body: [
        "[[mit]] always takes the <b>Dativ</b>: [[mit meinem Bruder]] (der), [[mit meiner Schwester]] (die), [[mit dem Kind]] (das), [[mit meinen Freunden]] (Pl. + -n). Also for transport (L10): [[mit dem Zug]], [[mit der U-Bahn]].",
        "[[ohne]] always takes the <b>Akkusativ</b>: [[ohne meinen Bruder]] (der → <b>-en</b>!), [[ohne meine Schwester]], [[ohne das Kind]], [[ohne meine Freunde]].",
        "Often without an article: [[mit Milch]], [[ohne Zucker]], [[mit Frühstück]], [[ohne Stress]]. Pronouns: [[mit mir]], [[mit dir]] (Dativ) · [[ohne mich]], [[ohne dich]] (Akkusativ)."
      ],
      info: [
        { type: "compare", title: "🤝 mit (Dativ) · 🚫 ohne (Akkusativ)", cols: [
          { head: "mit + Dativ", color: "#2f6db5", pic: "🤝", lines: [["mit meinem Freund", "with my boyfriend (der)"], ["mit meiner Mutter", "with my mother (die)"], ["mit dem Baby", "with the baby (das)"], ["mit meinen Eltern", "with my parents (Pl.)"], ["mit mir", "with me"]] },
          { head: "ohne + Akkusativ", color: "#d0263d", pic: "🚫", lines: [["ohne meinen Freund", "without my boyfriend (der)"], ["ohne meine Mutter", "without my mother (die)"], ["ohne das Baby", "without the baby (das)"], ["ohne meine Eltern", "without my parents (Pl.)"], ["ohne mich", "without me"]] }
        ], note: "Easiest way to remember: learn two chunks by heart, [[mit dem Zug]] (Dativ) and [[ohne mich]] (Akkusativ)." }
      ],
      widget: {
        type: "combo", label: "mit or ohne? · pick a preposition and a person",
        rows: [{ k: "mit", label: "🤝 mit (+ Dativ)" }, { k: "ohne", label: "🚫 ohne (+ Akk.)" }],
        cols: [{ k: "bruder", label: "👦 mein Bruder (der)" }, { k: "schwester", label: "👧 meine Schwester (die)" }, { k: "kind", label: "👶 das Kind" }, { k: "eltern", label: "👫 meine Eltern (Pl.)" }, { k: "ich", label: "🙋 ich" }],
        out: {
          "mit|bruder": ["Ich fahre mit meinem Bruder.", "I'm going with my brother.", "der → mein<b>em</b> (Dativ)"], "mit|schwester": ["Ich fahre mit meiner Schwester.", "I'm going with my sister.", "die → mein<b>er</b>"], "mit|kind": ["Ich fahre mit dem Kind.", "I'm going with the child.", "das → d<b>em</b>"], "mit|eltern": ["Ich fahre mit meinen Eltern.", "I'm going with my parents.", "Pl. → mein<b>en</b> + -n"], "mit|ich": ["Kommst du mit mir?", "Are you coming with me?", "ich → <b>mir</b>"],
          "ohne|bruder": ["Ich fahre ohne meinen Bruder.", "I'm going without my brother.", "der → mein<b>en</b> (Akkusativ)"], "ohne|schwester": ["Ich fahre ohne meine Schwester.", "I'm going without my sister.", "die → mein<b>e</b>"], "ohne|kind": ["Ich fahre ohne das Kind.", "I'm going without the child."], "ohne|eltern": ["Ich fahre ohne meine Eltern.", "I'm going without my parents."], "ohne|ich": ["Fahrt ihr ohne mich?", "Are you going without me?", "ich → <b>mich</b>"]
        }
      }
    }
  ],

  expressions: [
    { fn: "Wünsche äußern", fnEn: "expressing wishes", icon: "🌠", items: [
      ["Ich will (später einmal) … werden.", "I want to be … (one day).", "std", true],
      ["Mein Traum ist …", "My dream is …", "std", true],
      ["Ich möchte gern …", "I'd like to …", "std", true],
      ["Das wollte ich schon immer machen.", "I've always wanted to do that.", "std"]
    ] },
    { fn: "Über Pläne sprechen", fnEn: "talking about plans", icon: "🗺️", items: [
      ["Was willst du nächstes Jahr machen?", "What do you want to do next year?", "du", true],
      ["Was sind Ihre Pläne für die Zukunft?", "What are your plans for the future?", "sie"],
      ["Nächstes Jahr will ich …", "Next year I want to …", "std", true],
      ["Das weiß ich noch nicht.", "I don't know yet.", "std", true],
      ["Vielleicht …", "Maybe …", "std"]
    ] },
    { fn: "Reagieren", fnEn: "reacting", icon: "👏", items: [
      ["Toll! Viel Glück!", "Great! Good luck!", "std", true],
      ["Du schaffst das!", "You can do it!", "du", true],
      ["Wirklich? Warum?", "Really? Why?", "std"]
    ] }
  ],

  sounds: {
    intro: "German <b>w</b> is always [v]: [[wollen]], [[will]], [[der Wunsch]], [[werden]]. And the <b>i</b> in [[will]], [[willst]] is short; the <b>o</b> in [[wollen]] is short too.",
    letters: [
      { l: "w", name: "[v] · wollen", tip: "Top teeth on the lower lip, like English v: [[wollen]], [[wichtig]], [[die Weltreise]], [[der Wunsch]].", ex: ["wollen", "wichtig", "die Weltreise", "der Wunsch"] },
      { l: "i (short)", name: "[ɪ] · will", tip: "Short and relaxed, like ‘bit’: [[will]], [[willst]], [[mit]], [[wichtig]].", ex: ["ich will", "du willst", "mit", "wichtig"] },
      { l: "ü / ü", name: "Wunsch → Wünsche", tip: "Plurals with Umlaut: [[der Wunsch]] → [[die Wünsche]], [[der Traum]] → [[die Träume]], [[der Plan]] → [[die Pläne]].", ex: ["die Wünsche", "die Träume", "die Pläne", "die Vorsätze"] }
    ],
    pairs: [
      { a: ["Ich will.", "I want to."], b: ["Ich will nicht.", "I don't want to."], note: "" },
      { a: ["mit mir", "with me"], b: ["ohne mich", "without me"], note: "Dat / Akk" },
      { a: ["der Traum", "the dream"], b: ["die Träume", "the dreams"], note: "au / äu" },
      { a: ["er will", "he wants"], b: ["er wird", "he becomes"], note: "will / wird" },
      { a: ["mit meinem Bruder", "with my brother"], b: ["ohne meinen Bruder", "without my brother"], note: "-em / -en" }
    ]
  },
  classify: {
    label: "👂 mit oder ohne?", q: "Listen: is it with (mit) or without (ohne)?",
    options: ["🤝 mit", "🚫 ohne"],
    items: [{ say: "Ich trinke Kaffee ohne Zucker.", a: 1 }, { say: "Ein Zimmer mit Frühstück, bitte.", a: 0 }, { say: "Sie fährt ohne ihren Mann.", a: 1 }, { say: "Ich komme mit meiner Schwester.", a: 0 }, { say: "Wir fahren mit dem Zug.", a: 0 }, { say: "Ohne dich ist es langweilig.", a: 1 }, { say: "Er lebt ohne Handy.", a: 1 }, { say: "Kommst du mit mir?", a: 0 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Selin will Tierärztin werden.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Was will Yuki werden?", options: ["Architektin", "Tierärztin", "Lehrerin"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Jonas kann schon Auto fahren.", ok: false, explain: "Er will den Führerschein machen." },
    { type: "mcq", tag: "Dialog 2", q: "Was will Tomás eröffnen?", options: ["ein Restaurant", "eine Bar", "eine Sprachschule"], answer: 0 },
    { type: "tf", tag: "Dialog 3", s: "Emre fährt mit seinen Eltern nach Rügen.", ok: false, explain: "« Meine Eltern fahren ohne mich. »" },
    { type: "mcq", tag: "Dialog 4", q: "Wie ist die Frau aus Dresden nach Rom gekommen?", options: ["mit dem Fahrrad", "mit dem Flugzeug", "mit dem Zug"], answer: 0 },
    { type: "tf", tag: "Dialog 5", s: "Malte will berühmt werden.", ok: false, explain: "« Berühmt sein ist nicht so wichtig. »" },
    { type: "fill", tag: "wollen", sentence: "Ich ___ nach Australien reisen.", options: ["will", "wolle", "willst"], answer: 0 },
    { type: "fill", tag: "wollen", sentence: "Was ___ du später werden?", options: ["willst", "wollst", "will"], answer: 0 },
    { type: "fill", tag: "wollen", sentence: "Malte ___ von der Musik leben.", options: ["will", "willt", "wollt"], answer: 0 },
    { type: "fill", tag: "wollen", sentence: "___ ihr im Sommer an die Ostsee fahren?", options: ["Wollt", "Wollen", "Willt"], answer: 0 },
    { type: "fill", tag: "wollen / möchte", sentence: "Im Café: Ich ___ einen Tee, bitte.", options: ["möchte", "will", "wolle"], answer: 0 },
    { type: "fill", tag: "mit", sentence: "Ich fahre mit ___ Freundin nach Wien.", options: ["meiner", "meine", "meinem"], answer: 0 },
    { type: "fill", tag: "mit", sentence: "Wir wohnen mit ___ Hund zusammen.", options: ["unserem", "unseren", "unser"], answer: 0 },
    { type: "fill", tag: "ohne", sentence: "Er fährt ohne ___ Bruder.", options: ["seinen", "seinem", "sein"], answer: 0 },
    { type: "fill", tag: "ohne", sentence: "Fahrt ihr ohne ___?", options: ["mich", "mir", "ich"], answer: 0 },
    { type: "type", tag: "wollen", q: "Make a sentence: Lisa / wollen / mehr Sport machen", answers: ["Lisa will mehr Sport machen."] },
    { type: "type", tag: "mit", q: "with my parents = mit ___", answers: ["meinen Eltern", "mit meinen Eltern"] },
    { type: "reply", tag: "Pläne", prompt: "Was willst du nächstes Jahr machen?", options: ["Ich will den Führerschein machen.", "Ich habe den Führerschein gemacht.", "Ich will nächstes Jahr."], answer: 0 },
    { type: "reply", tag: "Reagieren", prompt: "Ich will die B1-Prüfung schaffen!", options: ["Du schaffst das! Viel Glück!", "Gute Besserung!", "Guten Appetit!"], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "I want to become a pilot.", words: ["Ich", "will", "Pilotin", "werden."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "Next year we want to travel round the world.", words: ["Nächstes", "Jahr", "wollen", "wir", "eine", "Weltreise", "machen."] },
    { type: "mcq", tag: "Wortschatz", q: "Plural: der Traum → die …", options: ["Träume", "Traume", "Träumen"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "« Ich will » in English is …", options: ["I want (to)", "I will", "I would"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What does the man want?", say: "Ich will endlich mal Urlaub machen, zwei Wochen ohne Handy und ohne Computer.", options: ["a holiday without phone and computer", "a new phone", "a new job"], answer: 0 },
    { type: "listen", tag: "Hören", q: "Who is the woman going with?", say: "Im August fahre ich mit meiner Schwester nach Italien. Mein Mann bleibt zu Hause.", options: ["her sister", "her husband", "her mother"], answer: 0 }
  ],

  roleplays: [
    { title: "🌠 Träume und Pläne", brief: "A new classmate asks about your plans and dreams.", memo: ["Ich will … werden / machen.", "Nächstes Jahr …", "Mein Traum ist …", "mit / ohne …"], partner: "f2", you: "m3",
      turns: [
        { them: "Was willst du nächstes Jahr machen?", themEn: "What do you want to do next year?", hint: "You want to do the A2 exam.", you: "Nächstes Jahr will ich die A2-Prüfung machen.", youEn: "Next year I want to do the A2 exam." },
        { them: "Super! Und was ist dein großer Traum?", themEn: "Great! And what's your big dream?", hint: "Your dream is a trip round the world.", you: "Mein Traum ist eine Weltreise.", youEn: "My dream is a trip round the world." },
        { them: "Allein oder mit deiner Familie?", themEn: "Alone or with your family?", hint: "With your wife, without the children!", you: "Mit meiner Frau, ohne die Kinder!", youEn: "With my wife, without the children!" }
      ] },
    { title: "🧳 Im Reisebüro", brief: "Book a short trip as a present for a friend.", memo: ["Ich will … schenken.", "mit Frühstück / ohne …", "mit dem Zug"], partner: "f3", you: "f4",
      turns: [
        { them: "Guten Tag! Wie kann ich Ihnen helfen?", themEn: "Hello! How can I help you?", hint: "You want to give your friend a trip to Vienna.", you: "Ich will meiner Freundin eine Reise nach Wien schenken.", youEn: "I want to give my friend a trip to Vienna." },
        { them: "Wie schön! Mit dem Zug oder mit dem Flugzeug?", themEn: "How lovely! By train or by plane?", hint: "By train.", you: "Mit dem Zug, bitte.", youEn: "By train, please." },
        { them: "Und das Hotel mit oder ohne Frühstück?", themEn: "And the hotel with or without breakfast?", hint: "With breakfast.", you: "Mit Frühstück, bitte.", youEn: "With breakfast, please." }
      ] }
  ],

  projekte: [
    { title: "Projekt · Unser Wunschbaum", intro: "Make a class wish tree: everyone writes wishes on paper leaves and hangs them on a drawn or real tree.",
      steps: [["Vorbereitung", ["Draw a big tree or bring a branch.", "Cut out paper leaves."]], ["Durchführung", ["Write 3 wishes: one for you, one for your family, one for the world: [[Ich will …]] · [[Ich möchte …]] · [[Mein Wunsch für die Welt: …]]", "Use mit / ohne at least once: [[ein Leben ohne Stress]]."]], ["Präsentation", ["Read the leaves aloud (anonymously). The class guesses who wrote them.", "Which wishes are the same for many people?"]]],
      phrases: ["Ich will …", "Ich möchte gern …", "Mein Wunsch ist …", "… mit … / ohne …"],
      model: { type: "card", style: "label", caption: "🌳 Leaves from the class wish tree · tap a leaf", title: "UNSER WUNSCHBAUM", sub: "Kurs A1.2 · Leipzig", rows: [["🍃", "Ich will gut Deutsch sprechen.", "Ich will gut Deutsch sprechen."], ["🍃", "Ich möchte meine Familie in Lagos besuchen.", "Ich möchte meine Familie in Lagos besuchen."], ["🍃", "Ich will ein Restaurant eröffnen.", "Ich will ein Restaurant eröffnen."], ["🍃", "Ein Leben ohne Stress und mit viel Musik!", "Ein Leben ohne Stress und mit viel Musik!"], ["🍃", "Frieden für alle Menschen.", "Frieden für alle Menschen."]], foot: "🌍 Wünsche für die Welt" } }
  ],
  pruefung: {
    skill: "Sprechen, Teil 2", title: "Goethe A1 speaking part 2: asking and answering on a topic",
    about: "In <b>Sprechen Teil 2</b> you get a card with a <b>topic</b> (e.g. <i>Wochenende</i>, <i>Urlaub</i>, <i>Pläne</i>) and a <b>key word</b>. You ask another candidate a question with that word; they answer. Then it's your turn to answer.",
    tips: ["Make a full question with a W-word or a yes/no question: [[Was willst du am Wochenende machen?]]", "Answer in one or two full sentences.", "If the key word is a noun, use it in the question: <i>Reise?</i> → [[Wohin willst du reisen?]]"],
    docs: [{ type: "card", style: "label", caption: "🃏 Example cards · Thema: Pläne", title: "THEMA: PLÄNE", sub: "Ask a question with the word", rows: [["Karte 1", "Sommer?"], ["Karte 2", "Beruf?"], ["Karte 3", "Reise?"], ["Karte 4", "Sprachen?"]] }],
    items: [
      { type: "mcq", q: "Card « Sommer? » — a good question:", options: ["Was willst du im Sommer machen?", "Sommer, was?", "Wann ist Sommer machen?"], answer: 0 },
      { type: "mcq", q: "Card « Beruf? » — a good question:", options: ["Was willst du später von Beruf werden?", "Beruf du willst?", "Was ist Beruf?"], answer: 0 },
      { type: "mcq", q: "Card « Reise? » — a good answer to « Wohin willst du reisen? »:", options: ["Ich will nach Kanada reisen.", "Ja, Reise.", "Ich bin gereist Kanada."], answer: 0 },
      { type: "mcq", q: "Card « Sprachen? » — a good question:", options: ["Welche Sprachen willst du noch lernen?", "Sprachen willst?", "Was Sprachen du?"], answer: 0 }
    ]
  },
  spiel: {
    title: "Traumberufe · who wants to be what?",
    intro: "Read the clue: which dream job is it?",
    items: [
      { type: "mcq", q: "Ich will Tiere gesund machen.", options: ["Tierärztin", "Pilotin", "Sängerin"], answer: 0 },
      { type: "mcq", q: "Ich will Häuser planen und bauen.", options: ["Architekt", "Koch", "Lehrer"], answer: 0 },
      { type: "mcq", q: "Ich will ins All fliegen.", options: ["Astronautin", "Fußballspielerin", "Friseurin"], answer: 0 },
      { type: "mcq", q: "Ich will auf der Bühne singen.", options: ["Sänger", "Pilot", "Tierarzt"], answer: 0 },
      { type: "mcq", q: "Ich will ein Flugzeug fliegen.", options: ["Pilotin", "Astronautin", "Architektin"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "bars", title: "📊 Dream jobs of children in Germany (example survey)", unit: " %", items: [
      { fr: "Tierärztin / Tierarzt", en: "vet", v: 14, pic: "🐶" }, { fr: "Fußballspieler/in", en: "footballer", v: 12, pic: "⚽" }, { fr: "Lehrer/in", en: "teacher", v: 10, pic: "👩‍🏫" },
      { fr: "Polizist/in", en: "police officer", v: 9, pic: "👮" }, { fr: "Ärztin / Arzt", en: "doctor", v: 8, pic: "🩺" }, { fr: "YouTuber/in", en: "YouTuber", v: 6, pic: "📹" }
    ], source: "Illustrative figures inspired by typical children's surveys; results differ from survey to survey.", note: "Ask your class: [[Was wolltest du als Kind werden?]]" }
  ],
  culture: [
    { icon: "🎆", kind: "Landeskunde", t: "Gute Vorsätze", d: "At New Year many Germans make <b>gute Vorsätze</b>: more sport, healthier food, less stress, less screen time. Surveys every year show that ‘less stress’ is a top resolution: and that many people have given up by February!" },
    { icon: "🎓", kind: "Landeskunde", t: "Ausbildung oder Studium?", d: "After school, about half of young Germans do an <b>Ausbildung</b> (vocational training: part school, part company) instead of going to university. Nurses, mechanics, bank clerks and cooks all train this way: the ‘dual system’ is a model for many countries." },
    { icon: "🌳", kind: "Übrigens", t: "Wunschbäume", d: "Wish trees, where people hang their wishes on ribbons or paper, are found at festivals, churches and in parks. In Japan they're part of <b>Tanabata</b>: Yuki knows them well!" },
    { icon: "🇦🇹", kind: "D-A-CH", t: "Matura und Matur", d: "The final school exam is the <b>Abitur</b> (Abi) in Germany, the <b>Matura</b> in Austria and the <b>Matur / Maturität</b> in Switzerland." },
    { icon: "🙃", kind: "Klischee?", t: "« Germans plan everything for years. »", d: "Many do like plans and long-term goals (savings, career). But spontaneous dreams are just as common: think of the many Germans who take a <b>Sabbatical</b> or a world trip after school (<b>Work and Travel</b>)." }
  ],
  tips: [
    { icon: "⚠️", t: "will ≠ will", d: "German [[ich will]] = I <b>want</b>. For the future, use the present: [[Morgen fahre ich.]]" },
    { icon: "🤝", t: "mit → Dativ", d: "[[mit dem Zug]], [[mit meiner Mutter]], [[mit mir]]." },
    { icon: "🚫", t: "ohne → Akkusativ", d: "[[ohne meinen Bruder]], [[ohne mich]], [[ohne Zucker]]." }
  ],
  mistakes: [
    ["Ich wille reisen.", "Ich will reisen.", "ich will (no ending)"],
    ["Er willt Arzt werden.", "Er will Arzt werden.", "er will"],
    ["Ich will werden Pilot.", "Ich will Pilot werden.", "infinitive at the end"],
    ["Ich will einen Kaffee. (ordering)", "Ich möchte einen Kaffee, bitte.", "polite: möchte"],
    ["Ich will morgen kommen. (= I will)", "Ich komme morgen.", "future: present tense"],
    ["mit meine Mutter", "mit meiner Mutter", "mit + Dativ"],
    ["ohne meinem Bruder", "ohne meinen Bruder", "ohne + Akkusativ"],
    ["Kommst du mit mich?", "Kommst du mit mir?", "mit + Dativ: mir"]
  ]
});
