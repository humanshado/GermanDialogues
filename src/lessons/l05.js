// Lektion 5 · Wie heißt das auf Deutsch? (Menschen A1, Modul 2, book pp. 31–34: Gegenstände, Produkte)
// Topic: asking for words · asking someone to repeat · describing things (colour, shape, material) · thanking · filling in a form
// Grammar: indefinite article ein, eine · negative article kein, keine
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l05", rubrique: 2, num: 5,
  title: "What's that in German?",
  titleFr: "Wie heißt das auf Deutsch?",
  pages: "Book pp. 31–34 · Gegenstände, Produkte",
  opener: { fr: "Was ist das? — Das ist ein Schlüssel. Aber das ist kein Schlüssel von mir!", en: "What's that? — It's a key. But it's not my key!" },
  hero: { scene: "objets", staff: "Herr Kühn", people: { "Herr Kühn": "m6", "Yuki": "f2" } },
  situations: [
    ["❓", "Was ist das?", "ask about things: [[Was ist das?]] — [[Das ist ein Kuli.]]"],
    ["🗣️", "Wie heißt das auf Deutsch?", "ask for words and repetition: [[Wie bitte?]] · [[Können Sie das bitte wiederholen?]]"],
    ["🎨", "Wie ist es?", "describe: colour, shape, material: [[Die Tasche ist rot, rund und aus Leder.]]"],
    ["🚫", "Kein …", "say what something isn't: [[Das ist kein Handy, das ist eine Kamera.]]"],
    ["📝", "Das Formular", "fill in a lost-property form · say thank you: [[Vielen Dank!]] — [[Gern geschehen!]]"]
  ],
  goals: [
    "Ask what something is and name it with [[ein]] / [[eine]]: [[Was ist das? — Das ist eine Brille.]]",
    "Ask for a word in German: [[Wie heißt das auf Deutsch?]] · [[Was heißt ‘key’ auf Deutsch?]] · [[Wie schreibt man das?]]",
    "Ask someone to repeat or speak slowly: [[Wie bitte?]] · [[Noch einmal, bitte.]] · [[Langsam, bitte!]]",
    "Say what something is not with [[kein]] / [[keine]]: [[Das ist kein Kuli, das ist ein Bleistift.]]",
    "Describe objects: colours ([[rot]], [[blau]]…), shapes ([[rund]], [[eckig]]) and materials ([[aus Holz]], [[aus Metall]])",
    "Thank someone and react: [[Danke schön!]] — [[Bitte schön!]] · [[Gern geschehen!]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "asking for words · asking to repeat · describing things · thanking · a form"],
    ["🧩", "Grammatik", "ein / eine · kein / keine · der → ein, das → ein, die → eine"],
    ["🗂️", "Wortschatz", "everyday objects · colours · shapes · materials"],
    ["🔊", "Aussprache", "the German ch: ich-sound and ach-sound"],
    ["⭐", "The phrase to learn first", "[[Wie heißt das auf Deutsch?]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "What's that in German?", titleFr: "Im Kurs · Wie heißt das auf Deutsch?",
      note: "Tomás doesn't know a word. Listen to how he asks for it, and to [[ein]] / [[eine]].",
      scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Tomás": "m1" },
      lines: [
        ["Tomás", "Frau Lorenz, wie heißt das auf Deutsch?", "Mrs Lorenz, what's that in German?"],
        ["Frau Lorenz", "Das ist ein Radiergummi.", "That's a rubber (eraser)."],
        ["Tomás", "Wie bitte? Noch einmal, bitte. Langsam!", "Sorry? Once more, please. Slowly!"],
        ["Frau Lorenz", "Ein Ra-dier-gum-mi. Der Radiergummi.", "A ru-bber. The rubber."],
        ["Tomás", "Und wie schreibt man das?", "And how do you spell that?"],
        ["Frau Lorenz", "R – A – D – I – E – R – G – U – Doppel-M – I.", "R – A – D – I – E – R – G – U – double M – I."],
        ["Tomás", "Danke! Und was heißt ‘pencil case’ auf Deutsch?", "Thanks! And what's ‘pencil case’ in German?"],
        ["Frau Lorenz", "Das ist ein Mäppchen. Oder auch: ein Federmäppchen.", "That's a ‘Mäppchen’. Or also: a ‘Federmäppchen’."]
      ],
      glossary: [["Wie heißt das auf Deutsch?", "What's that called in German?"], ["Was heißt … auf Deutsch?", "What's … in German?"], ["Noch einmal, bitte.", "Once more, please."], ["Langsam, bitte!", "Slowly, please!"]]
    },
    {
      id: "d2", n: 2, title: "At the lost property office", titleFr: "Im Fundbüro · Meine Tasche ist weg!",
      note: "Yuki has lost her bag. Listen to how she describes it: colour, shape, material. And to [[kein]] / [[keine]].",
      scene: "objets", staff: "Herr Kühn", people: { "Herr Kühn": "m6", "Yuki": "f2" },
      lines: [
        ["Yuki", "Guten Tag! Meine Tasche ist weg. Ich glaube, im Bus.", "Hello! My bag is gone. I think it was on the bus."],
        ["Herr Kühn", "Wie ist die Tasche? Welche Farbe hat sie?", "What's the bag like? What colour is it?"],
        ["Yuki", "Sie ist rot. Und klein und rund.", "It's red. And small and round."],
        ["Herr Kühn", "Ist sie aus Leder?", "Is it made of leather?"],
        ["Yuki", "Nein, sie ist aus Stoff.", "No, it's made of fabric."],
        ["Herr Kühn", "Hier ist eine Tasche. Ist das Ihre Tasche?", "Here's a bag. Is that your bag?"],
        ["Yuki", "Nein, das ist keine Tasche, das ist ein Rucksack! Und er ist blau.", "No, that's not a bag, that's a rucksack! And it's blue."],
        ["Herr Kühn", "Ah, Moment … Und die hier? Rot, rund, aus Stoff.", "Ah, one moment … And this one? Red, round, fabric."],
        ["Yuki", "Ja! Das ist meine Tasche! Vielen Dank!", "Yes! That's my bag! Thank you very much!"],
        ["Herr Kühn", "Gern geschehen!", "You're welcome!"]
      ],
      glossary: [["Meine Tasche ist weg.", "My bag is gone."], ["Welche Farbe hat sie?", "What colour is it?"], ["aus Leder / aus Stoff", "made of leather / fabric"], ["Gern geschehen!", "You're welcome!"]]
    },
    {
      id: "d3", n: 3, title: "What's in your bag?", titleFr: "In der Pause · Was ist in deiner Tasche?",
      note: "Emre and Amaka look in their bags. Listen to [[ein]], [[eine]] and to [[kein]] / [[keine]].",
      scene: "cafe", people: { "Emre": "m3", "Amaka": "f4" },
      lines: [
        ["Emre", "Amaka, hast du einen Kuli? Mein Kuli ist leer.", "Amaka, have you got a pen? My pen has run out."],
        ["Amaka", "Moment … Hier: ein Kalender, ein Schlüssel, eine Brille, ein Handy …", "One moment … Here: a diary, a key, glasses, a phone …"],
        ["Emre", "Und ein Kuli?", "And a pen?"],
        ["Amaka", "Nein, kein Kuli. Aber hier ist ein Bleistift!", "No, no pen. But here's a pencil!"],
        ["Emre", "Super, danke. Hast du auch ein Taschentuch?", "Great, thanks. Have you also got a tissue?"],
        ["Amaka", "Nein, leider kein Taschentuch. Aber eine Packung Kaugummis!", "No, sorry, no tissue. But a pack of chewing gum!"],
        ["Emre", "Haha, deine Tasche ist ein Supermarkt!", "Haha, your bag is a supermarket!"]
      ],
      glossary: [["der Kuli", "the (ballpoint) pen"], ["leer", "empty; run out"], ["die Brille", "the glasses"], ["das Taschentuch", "the tissue, handkerchief"]]
    },
    {
      id: "d4", n: 4, title: "A product online", titleFr: "Im Internet · Ein Produkt beschreiben",
      note: "Jonas and Lisa look at products online. Listen to the descriptions: colour, shape, material and price.",
      scene: "bureau", people: { "Jonas": "m5", "Lisa": "f1" },
      lines: [
        ["Lisa", "Schau mal, eine Lampe für dein Büro! Sie ist aus Holz.", "Look, a lamp for your office! It's made of wood."],
        ["Jonas", "Hm, welche Farbe hat sie?", "Hm, what colour is it?"],
        ["Lisa", "Sie ist weiß und grün. Und sie ist rund.", "It's white and green. And it's round."],
        ["Jonas", "Ist das eine Lampe oder ein Lautsprecher?", "Is that a lamp or a speaker?"],
        ["Lisa", "Beides! Eine Lampe mit Lautsprecher. Sie kostet neunundfünfzig Euro.", "Both! A lamp with a speaker. It costs fifty-nine euros."],
        ["Jonas", "Lustig! Aber ich brauche keine Lampe. Ich brauche eine Maus.", "Funny! But I don't need a lamp. I need a mouse."]
      ],
      glossary: [["aus Holz", "made of wood"], ["Welche Farbe hat …?", "What colour is …?"], ["beides", "both"], ["der Lautsprecher", "the loudspeaker"]]
    },
    {
      id: "d5", n: 5, title: "The form", titleFr: "Im Fundbüro · Das Formular",
      note: "Herr Kühn helps a man fill in a lost-property form. Listen to the spelling and the questions.",
      scene: "objets", staff: "Herr Kühn", people: { "Herr Kühn": "m6", "Herr Vogt": "m4" },
      lines: [
        ["Herr Kühn", "Was haben Sie verloren?", "What have you lost?"],
        ["Herr Vogt", "Einen Regenschirm. Er ist schwarz und lang.", "An umbrella. It's black and long."],
        ["Herr Kühn", "Hier haben wir leider keinen schwarzen Regenschirm. Bitte füllen Sie das Formular aus. Ihr Name?", "Unfortunately we don't have a black umbrella here. Please fill in the form. Your name?"],
        ["Herr Vogt", "Vogt, mit V und mit T am Ende.", "Vogt, with V and T at the end."],
        ["Herr Kühn", "Und Ihre Telefonnummer?", "And your phone number?"],
        ["Herr Vogt", "Null drei vier eins, zweiundfünfzig, achtzehn, null sieben.", "0341 52 18 07."],
        ["Herr Kühn", "Danke. Wir rufen Sie an.", "Thank you. We'll call you."]
      ],
      glossary: [["verloren", "lost"], ["der Regenschirm", "the umbrella"], ["das Formular ausfüllen", "to fill in the form"], ["Wir rufen Sie an.", "We'll call you."]]
    }
  ],

  vocab: [
    { t: "der Kuli", pl: "die Kulis", g: "m", en: "the ballpoint pen", pic: "🖊️", cat: "Gegenstände" },
    { t: "der Bleistift", pl: "die Bleistifte", g: "m", en: "the pencil", pic: "✏️", cat: "Gegenstände" },
    { t: "der Radiergummi", pl: "die Radiergummis", g: "m", en: "the rubber, eraser", pic: "🧽", cat: "Gegenstände" },
    { t: "der Schlüssel", pl: "die Schlüssel", g: "m", en: "the key", pic: "🔑", cat: "Gegenstände" },
    { t: "der Kalender", pl: "die Kalender", g: "m", en: "the diary, calendar", pic: "📅", cat: "Gegenstände" },
    { t: "der Rucksack", pl: "die Rucksäcke", g: "m", en: "the rucksack", pic: "🎒", cat: "Gegenstände" },
    { t: "der Regenschirm", pl: "die Regenschirme", g: "m", en: "the umbrella", pic: "☂️", cat: "Gegenstände" },
    { t: "der Geldbeutel", pl: "die Geldbeutel", g: "m", en: "the purse, wallet", pic: "👛", cat: "Gegenstände", note: "also [[das Portemonnaie]]" },
    { t: "die Tasche", pl: "die Taschen", g: "f", en: "the bag", pic: "👜", cat: "Gegenstände" },
    { t: "die Brille", pl: "die Brillen", g: "f", en: "the glasses", pic: "👓", cat: "Gegenstände", note: "singular in German: [[eine Brille]]" },
    { t: "die Uhr", pl: "die Uhren", g: "f", en: "the watch, clock", pic: "⌚", cat: "Gegenstände" },
    { t: "die Kamera", pl: "die Kameras", g: "f", en: "the camera", pic: "📷", cat: "Gegenstände" },
    { t: "die Flasche", pl: "die Flaschen", g: "f", en: "the bottle", pic: "🍾", cat: "Gegenstände" },
    { t: "die Zeitung", pl: "die Zeitungen", g: "f", en: "the newspaper", pic: "📰", cat: "Gegenstände" },
    { t: "das Handy", pl: "die Handys", g: "n", en: "the mobile phone", pic: "📱", cat: "Gegenstände" },
    { t: "das Buch", pl: "die Bücher", g: "n", en: "the book", pic: "📕", cat: "Gegenstände" },
    { t: "das Heft", pl: "die Hefte", g: "n", en: "the exercise book", pic: "📓", cat: "Gegenstände" },
    { t: "das Mäppchen", pl: "die Mäppchen", g: "n", en: "the pencil case", pic: "🖍️", cat: "Gegenstände" },
    { t: "das Taschentuch", pl: "die Taschentücher", g: "n", en: "the tissue, handkerchief", pic: "🤧", cat: "Gegenstände" },
    { t: "das Feuerzeug", pl: "die Feuerzeuge", g: "n", en: "the lighter", pic: "🔥", cat: "Gegenstände" },
    { t: "das Formular", pl: "die Formulare", g: "n", en: "the form", pic: "📝", cat: "Gegenstände" },
    { t: "rot", en: "red", pic: "🔴", cat: "Farben" },
    { t: "blau", en: "blue", pic: "🔵", cat: "Farben" },
    { t: "gelb", en: "yellow", pic: "🟡", cat: "Farben" },
    { t: "grün", en: "green", pic: "🟢", cat: "Farben" },
    { t: "schwarz", en: "black", pic: "⚫", cat: "Farben" },
    { t: "weiß", en: "white", pic: "⚪", cat: "Farben" },
    { t: "grau", en: "grey", pic: "🩶", cat: "Farben" },
    { t: "braun", en: "brown", pic: "🟤", cat: "Farben" },
    { t: "orange", en: "orange", pic: "🟠", cat: "Farben" },
    { t: "lila", en: "purple", pic: "🟣", cat: "Farben" },
    { t: "rosa", en: "pink", pic: "🩷", cat: "Farben" },
    { t: "bunt", en: "colourful", pic: "🌈", cat: "Farben" },
    { t: "rund", en: "round", pic: "⭕", cat: "Formen" },
    { t: "eckig", en: "angular, square", pic: "⬛", cat: "Formen" },
    { t: "lang", en: "long", pic: "📏", cat: "Formen" },
    { t: "kurz", en: "short", pic: "🤏", cat: "Formen" },
    { t: "leicht", en: "light; easy", pic: "🪶", cat: "Formen" },
    { t: "schwer", en: "heavy; difficult", pic: "🏋️", cat: "Formen" },
    { t: "aus Holz", en: "made of wood", pic: "🪵", cat: "Materialien" },
    { t: "aus Metall", en: "made of metal", pic: "🔩", cat: "Materialien" },
    { t: "aus Glas", en: "made of glass", pic: "🥛", cat: "Materialien" },
    { t: "aus Plastik", en: "made of plastic", pic: "🧴", cat: "Materialien" },
    { t: "aus Papier", en: "made of paper", pic: "📄", cat: "Materialien" },
    { t: "aus Leder", en: "made of leather", pic: "👞", cat: "Materialien" },
    { t: "aus Stoff", en: "made of fabric", pic: "🧵", cat: "Materialien" },
    { t: "wiederholen", en: "to repeat", pic: "🔁", cat: "Im Kurs" },
    { t: "buchstabieren", en: "to spell", pic: "🔤", cat: "Im Kurs" }
  ],

  grammar: [
    {
      id: "g-ein",
      title: "The indefinite article: [[ein]] / [[eine]] (a, an)",
      body: [
        "der and das words → [[ein]]: [[ein Kuli]], [[ein Handy]]. die words → [[eine]]: [[eine Tasche]], [[eine Brille]].",
        "There is <b>no plural</b> of ein: [[ein Buch]] → [[Bücher]] (just the plural noun) or [[zwei Bücher]].",
        "Use <b>ein</b> to introduce something new, then <b>der / die / das</b> when it's known: [[Das ist eine Tasche. Die Tasche ist rot.]]"
      ],
      info: [
        { type: "compare", title: "🔀 der / das → ein · die → eine", cols: [
          { head: "der → ein", color: "#2f6db5", pic: "🔑", lines: [["ein Schlüssel", "a key"], ["ein Kuli", "a pen"], ["ein Rucksack", "a rucksack"]] },
          { head: "das → ein", color: "#1f8a4c", pic: "📱", lines: [["ein Handy", "a phone"], ["ein Buch", "a book"], ["ein Heft", "an exercise book"]] },
          { head: "die → eine", color: "#d0263d", pic: "👜", lines: [["eine Tasche", "a bag"], ["eine Brille", "(a pair of) glasses"], ["eine Uhr", "a watch"]] },
          { head: "Plural → –", color: "#b8651b", pic: "📚", lines: [["Bücher", "books"], ["Schlüssel", "keys"], ["zwei Taschen", "two bags"]] }
        ] },
        { type: "pics", title: "🎒 Was ist in der Tasche? · tap", items: [
          { t: "ein Schlüssel", pic: "🔑", g: "m" }, { t: "ein Kuli", pic: "🖊️", g: "m" }, { t: "ein Kalender", pic: "📅", g: "m" }, { t: "eine Brille", pic: "👓", g: "f" },
          { t: "eine Uhr", pic: "⌚", g: "f" }, { t: "eine Flasche", pic: "🍾", g: "f" }, { t: "ein Handy", pic: "📱", g: "n" }, { t: "ein Taschentuch", pic: "🤧", g: "n" }
        ] }
      ],
      widget: {
        type: "artikel", label: "der → ein → kein · pick a noun and an article", kinds: ["def", "ein", "kein"], cases: ["nom"], frames: { nom: "Das ist {x}." },
        nouns: [{ t: "Schlüssel", g: "m", pl: "Schlüssel", pic: "🔑", en: "key" }, { t: "Tasche", g: "f", pl: "Taschen", pic: "👜", en: "bag" }, { t: "Handy", g: "n", pl: "Handys", pic: "📱", en: "mobile phone" }, { t: "Brille", g: "f", pl: "Brillen", pic: "👓", en: "glasses" }, { t: "Buch", g: "n", pl: "Bücher", pic: "📕", en: "book" }, { t: "Regenschirm", g: "m", pl: "Regenschirme", pic: "☂️", en: "umbrella" }]
      }
    },
    {
      id: "g-kein",
      title: "The negative article: [[kein]] / [[keine]] (not a, no)",
      body: [
        "To negate a noun with ein (or no article), use [[kein]]: [[Das ist kein Kuli.]] (= not a pen) · [[Das ist keine Tasche.]] · plural: [[Das sind keine Bücher.]]",
        "kein = k + ein: der / das → [[kein]], die → [[keine]], plural → [[keine]] (kein <i>has</i> a plural!).",
        "[[nicht]] or [[kein]]? <b>kein</b> negates a noun with ein / no article; <b>nicht</b> negates a verb, an adjective, or a noun with der / die / das / mein: [[Das ist kein Handy.]] but [[Das ist nicht mein Handy.]] · [[Die Tasche ist nicht rot.]]"
      ],
      info: [
        { type: "merge", title: "➖ k + ein = kein", rows: [
          { a: "k", b: "ein Kuli", r: "kein Kuli", g: "m", ex: "Das ist kein Kuli.", en: "That's not a pen." },
          { a: "k", b: "ein Handy", r: "kein Handy", g: "n", ex: "Das ist kein Handy.", en: "That's not a phone." },
          { a: "k", b: "eine Tasche", r: "keine Tasche", g: "f", ex: "Das ist keine Tasche.", en: "That's not a bag." },
          { a: "k", b: "Bücher", r: "keine Bücher", g: "pl", ex: "Das sind keine Bücher.", en: "Those aren't books." }
        ] },
        { type: "compare", title: "🚫 kein or nicht?", cols: [
          { head: "kein + noun", en: "ein / no article", color: "#d0263d", lines: [["Das ist kein Rucksack.", "That's not a rucksack."], ["Ich habe keine Kinder.", "I have no children."], ["Ich brauche keine Lampe.", "I don't need a lamp."]] },
          { head: "nicht", en: "verbs, adjectives, der/mein + noun", color: "#7b4fb5", lines: [["Die Tasche ist nicht rot.", "The bag isn't red."], ["Das ist nicht meine Tasche.", "That's not my bag."], ["Ich arbeite nicht.", "I don't work."]] }
        ] }
      ],
      widget: {
        type: "sort", label: "kein, keine or nicht? Sort the answers",
        cols: [{ k: "kein", label: "kein", color: "#2f6db5" }, { k: "keine", label: "keine", color: "#d0263d" }, { k: "nicht", label: "nicht", color: "#7b4fb5" }],
        items: [
          { t: "Ist das ein Kuli? — Nein, das ist … Kuli.", k: "kein", say: "Nein, das ist kein Kuli." }, { t: "Ist das eine Uhr? — Nein, das ist … Uhr.", k: "keine", say: "Nein, das ist keine Uhr." },
          { t: "Ist die Tasche blau? — Nein, sie ist … blau.", k: "nicht", say: "Nein, sie ist nicht blau." }, { t: "Hast du Kinder? — Nein, ich habe … Kinder.", k: "keine", say: "Nein, ich habe keine Kinder." },
          { t: "Ist das dein Handy? — Nein, das ist … mein Handy.", k: "nicht", say: "Nein, das ist nicht mein Handy." }, { t: "Ist das ein Buch? — Nein, das ist … Buch.", k: "kein", say: "Nein, das ist kein Buch." },
          { t: "Sind das Taschentücher? — Nein, das sind … Taschentücher.", k: "keine", say: "Nein, das sind keine Taschentücher." }
        ]
      }
    },
    {
      id: "g-farben",
      title: "Describing things: colour, shape, material · [[Welche Farbe hat …?]]",
      body: [
        "Colour: [[Welche Farbe hat die Tasche?]] — [[Sie ist rot.]] / [[Sie ist rot und schwarz.]] Light/dark: [[hellblau]], [[dunkelgrün]].",
        "Shape and size: [[rund]], [[eckig]], [[lang]], [[kurz]], [[groß]], [[klein]], [[leicht]], [[schwer]].",
        "Material: [[aus]] + material, no article: [[Der Tisch ist aus Holz.]] · [[Die Flasche ist aus Glas.]] Ask: [[Woraus ist das?]] or [[Ist das aus Metall?]]"
      ],
      info: [
        { type: "pics", title: "🎨 Die Farben · tap", items: [
          { t: "rot", pic: "🔴" }, { t: "orange", pic: "🟠" }, { t: "gelb", pic: "🟡" }, { t: "grün", pic: "🟢" }, { t: "blau", pic: "🔵" }, { t: "lila", pic: "🟣" },
          { t: "rosa", pic: "🩷" }, { t: "braun", pic: "🟤" }, { t: "schwarz", pic: "⚫" }, { t: "weiß", pic: "⚪" }, { t: "grau", pic: "🩶" }, { t: "bunt", pic: "🌈" }
        ] },
        { type: "card", style: "label", caption: "🏷️ A product label · tap a line", title: "TISCHLAMPE ‘HAIN’", sub: "Design aus Leipzig", rows: [["Farbe", "weiß / grün", "Die Farbe ist weiß und grün."], ["Form", "rund", "Die Lampe ist rund."], ["Material", "Holz und Glas", "Sie ist aus Holz und Glas."], ["Gewicht", "nur 900 g, sehr leicht", "Sie ist sehr leicht."], ["Extra", "mit Lautsprecher", "Sie hat einen Lautsprecher."], ["Preis", "59,00 €", "Sie kostet neunundfünfzig Euro."]], foot: "⭐⭐⭐⭐☆ (128 Bewertungen)" }
      ],
      widget: {
        type: "combo", label: "Describe the object · pick a thing and a feature",
        rows: [{ k: "tasche", label: "👜 die Tasche" }, { k: "schirm", label: "☂️ der Regenschirm" }, { k: "handy", label: "📱 das Handy" }],
        cols: [{ k: "farbe", label: "🎨 colour" }, { k: "form", label: "⭕ shape / size" }, { k: "mat", label: "🧵 material" }],
        out: {
          "tasche|farbe": ["Die Tasche ist rot.", "The bag is red."], "tasche|form": ["Sie ist klein und rund.", "It's small and round.", "die → sie"], "tasche|mat": ["Sie ist aus Stoff.", "It's made of fabric."],
          "schirm|farbe": ["Der Regenschirm ist schwarz.", "The umbrella is black."], "schirm|form": ["Er ist lang.", "It's long.", "der → er"], "schirm|mat": ["Er ist aus Metall und Stoff.", "It's made of metal and fabric."],
          "handy|farbe": ["Das Handy ist weiß.", "The phone is white."], "handy|form": ["Es ist eckig und leicht.", "It's rectangular and light.", "das → es"], "handy|mat": ["Es ist aus Glas und Metall.", "It's made of glass and metal."]
        }
      }
    },
    {
      id: "g-fragen",
      title: "Asking for words and asking someone to repeat",
      body: [
        "Asking for words: [[Wie heißt das auf Deutsch?]] (pointing) · [[Was heißt ‘umbrella’ auf Deutsch?]] · [[Was ist das?]] · [[Ist das der oder die?]]",
        "Asking to repeat: [[Wie bitte?]] · [[Noch einmal, bitte.]] · [[Können Sie das bitte wiederholen?]] · [[Langsam, bitte!]] · [[Können Sie das bitte buchstabieren?]]",
        "Thanking: [[Danke! · Danke schön! · Vielen Dank!]] — answer [[Bitte! · Bitte schön! · Gern geschehen!]]"
      ],
      info: { type: "flow", title: "🗺️ When you don't know a word", lanes: ["Lernerin", "Lehrerin"], av: ["f2", "f3"], steps: [
        { s: 0, fr: "Entschuldigung, wie heißt das auf Deutsch?", en: "Excuse me, what's that in German?" },
        { s: 1, fr: "Das ist ein Feuerzeug.", en: "That's a lighter." },
        { s: 0, fr: "Wie bitte? Langsam, bitte!", en: "Sorry? Slowly, please!", alt: ["Noch einmal, bitte."] },
        { s: 1, fr: "Feu-er-zeug. Das Feuerzeug.", en: "Ligh-ter. The lighter." },
        { s: 0, fr: "Vielen Dank!", en: "Thank you very much!" },
        { s: 1, fr: "Gern geschehen!", en: "You're welcome!", alt: ["Bitte schön!"] }
      ] },
      widget: { type: "spell", label: "Buchstabieren Sie! · the course spells an object", words: ["Kuli", "Brille", "Schlüssel", "Handy", "Tasche", "Regenschirm", "Rucksack", "Mäppchen", "Flasche", "Taschentuch"] }
    }
  ],

  expressions: [
    { fn: "Nach Wörtern fragen", fnEn: "asking for words", icon: "❓", items: [
      ["Was ist das? — Das ist ein / eine …", "What's that? — It's a …", "std", true],
      ["Wie heißt das auf Deutsch?", "What's that called in German?", "std", true],
      ["Was heißt ‘key’ auf Deutsch?", "What's ‘key’ in German?", "std", true],
      ["Ist das der, die oder das?", "Is it der, die or das?", "std"]
    ] },
    { fn: "Um Wiederholung bitten", fnEn: "asking to repeat", icon: "🔁", items: [
      ["Wie bitte?", "Sorry? Pardon?", "std", true],
      ["Noch einmal, bitte.", "Once more, please.", "std", true],
      ["Können Sie das bitte wiederholen?", "Can you repeat that, please?", "sie", true],
      ["Langsam, bitte!", "Slowly, please!", "std"],
      ["Können Sie das bitte buchstabieren?", "Can you spell that, please?", "sie"]
    ] },
    { fn: "Etwas beschreiben", fnEn: "describing", icon: "🎨", items: [
      ["Welche Farbe hat die Tasche? — Sie ist rot.", "What colour is the bag? — It's red.", "std", true],
      ["Sie ist klein und rund.", "It's small and round.", "std"],
      ["Er ist aus Holz / Metall / Plastik.", "It's made of wood / metal / plastic.", "std", true]
    ] },
    { fn: "Sich bedanken", fnEn: "thanking", icon: "🙏", items: [
      ["Danke! · Danke schön! · Vielen Dank!", "Thanks! · Thank you! · Thank you very much!", "std", true],
      ["Bitte! · Bitte schön! · Gern geschehen!", "You're welcome!", "std", true],
      ["Kein Problem!", "No problem!", "ugs"]
    ] }
  ],

  sounds: {
    intro: "The German <b>ch</b> has two sounds. After <b>a, o, u, au</b> it's the throaty <b>ach-sound</b> [x] (like Scottish ‘loch’). After <b>e, i, ä, ö, ü, ei, eu</b> and consonants it's the soft <b>ich-sound</b> [ç], like a whispered ‘h’ in ‘huge’.",
    letters: [
      { l: "ch (nach a, o, u, au)", name: "[x] · ach", tip: "Back of the throat, like clearing it gently: [[das Buch]], [[auch]], [[acht]], [[noch]], [[die Tochter]].", ex: ["das Buch", "auch", "acht", "noch einmal"] },
      { l: "ch (nach e, i, ü, ei…)", name: "[ç] · ich", tip: "Soft and hissing, tongue high: [[ich]], [[nicht]], [[leicht]], [[das Mäppchen]], [[die Bücher]]. The ending -ig also sounds like ich: [[zwanzig]].", ex: ["ich", "nicht", "leicht", "die Bücher"] }
    ],
    pairs: [
      { a: ["das Buch", "the book"], b: ["die Bücher", "the books"], note: "ach / ich" },
      { a: ["die Tochter", "the daughter"], b: ["die Töchter", "the daughters"], note: "ach / ich" },
      { a: ["auch", "also"], b: ["euch", "you (pl.)"], note: "ach / ich" },
      { a: ["acht", "eight"], b: ["echt", "real(ly)"], note: "ach / ich" },
      { a: ["ein Kuli", "a pen"], b: ["kein Kuli", "no pen"], note: "ein / kein" },
      { a: ["eine Tasche", "a bag"], b: ["keine Tasche", "no bag"], note: "eine / keine" }
    ]
  },
  classify: {
    label: "👂 ach oder ich?", q: "Listen: is the ch an ach-sound [x] or an ich-sound [ç]?",
    options: ["ach [x]", "ich [ç]"],
    items: [{ say: "das Buch", a: 0 }, { say: "die Bücher", a: 1 }, { say: "auch", a: 0 }, { say: "leicht", a: 1 }, { say: "acht", a: 0 }, { say: "nicht", a: 1 }, { say: "noch", a: 0 }, { say: "das Mäppchen", a: 1 }, { say: "der Koch", a: 0 }, { say: "die Köchin", a: 1 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Tomás weiß nicht, wie ‘eraser’ auf Deutsch heißt.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "‘pencil case’ heißt auf Deutsch …", options: ["das Mäppchen", "der Radiergummi", "die Tasche"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Yuki's Tasche ist blau.", ok: false, explain: "Sie ist rot. Der Rucksack ist blau." },
    { type: "mcq", tag: "Dialog 2", q: "Die Tasche ist aus …", options: ["Stoff", "Leder", "Plastik"], answer: 0 },
    { type: "tf", tag: "Dialog 3", s: "Amaka hat keinen Kuli.", ok: true },
    { type: "mcq", tag: "Dialog 4", q: "Was braucht Jonas?", options: ["eine Maus", "eine Lampe", "einen Lautsprecher"], answer: 0 },
    { type: "tf", tag: "Dialog 5", s: "Herr Vogt sucht einen schwarzen Regenschirm.", ok: true },
    { type: "fill", tag: "ein / eine", sentence: "Das ist ___ Brille.", options: ["eine", "ein", "einen"], answer: 0 },
    { type: "fill", tag: "ein / eine", sentence: "Das ist ___ Handy.", options: ["ein", "eine", "einer"], answer: 0 },
    { type: "fill", tag: "ein / eine", sentence: "Das ist ___ Schlüssel.", options: ["ein", "eine", "einen"], answer: 0 },
    { type: "fill", tag: "kein / keine", sentence: "Nein, das ist ___ Uhr.", options: ["keine", "kein", "nicht"], answer: 0 },
    { type: "fill", tag: "kein / keine", sentence: "Das ist ___ Kuli, das ist ein Bleistift.", options: ["kein", "keine", "nicht"], answer: 0 },
    { type: "fill", tag: "kein / keine", sentence: "Das sind ___ Bücher, das sind Hefte.", options: ["keine", "kein", "nicht"], answer: 0 },
    { type: "fill", tag: "kein oder nicht?", sentence: "Die Tasche ist ___ rot.", options: ["nicht", "kein", "keine"], answer: 0 },
    { type: "fill", tag: "kein oder nicht?", sentence: "Das ist ___ mein Schlüssel.", options: ["nicht", "kein", "keine"], answer: 0, explain: "mein + noun → nicht." },
    { type: "type", tag: "kein", q: "Negate: « Das ist ein Feuerzeug. »", answers: ["Das ist kein Feuerzeug.", "Das ist kein Feuerzeug"] },
    { type: "fill", tag: "Material", sentence: "Der Tisch ist ___ Holz.", options: ["aus", "von", "mit"], answer: 0 },
    { type: "mcq", tag: "Farben", q: "🟡 Welche Farbe ist das?", options: ["gelb", "grün", "grau"], answer: 0 },
    { type: "mcq", tag: "Farben", q: "⚫ + ⚪ = ?", options: ["grau", "braun", "rosa"], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Vielen Dank!", options: ["Gern geschehen!", "Wie bitte?", "Langsam, bitte!"], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Welche Farbe hat der Rucksack?", options: ["Er ist blau.", "Er ist aus Stoff.", "Er ist ein Rucksack."], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Wie heißt das auf Deutsch?", options: ["Das ist eine Uhr.", "Das ist Deutsch.", "Ich heiße Uhr."], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "That's not a bag, that's a rucksack.", words: ["Das", "ist", "keine", "Tasche,", "das", "ist", "ein", "Rucksack."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "Can you repeat that, please?", words: ["Können", "Sie", "das", "bitte", "wiederholen?"] },
    { type: "mcq", tag: "Wortschatz", q: "Was passt nicht?", options: ["aus Glas", "rund", "eckig", "lang"], answer: 0, explain: "aus Glas is a material; the others are shapes." },
    { type: "listen", tag: "Hören", q: "What is the object?", say: "Es ist klein, eckig und aus Metall. Man öffnet damit die Tür.", options: ["a key", "a phone", "a watch"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What colour is the umbrella?", say: "Mein Regenschirm ist nicht schwarz, er ist dunkelblau.", options: ["dark blue", "black", "light blue"], answer: 0 }
  ],

  roleplays: [
    { title: "🧳 Im Fundbüro", brief: "You lost your rucksack on the tram. Describe it at the lost property office.", memo: ["Mein … ist weg.", "Er ist … (Farbe)", "Er ist aus …", "Vielen Dank!"], partner: "m6", you: "m1",
      turns: [
        { them: "Guten Tag! Was haben Sie verloren?", themEn: "Hello! What have you lost?", hint: "Your rucksack, on the tram.", you: "Guten Tag! Mein Rucksack ist weg. In der Straßenbahn.", youEn: "Hello! My rucksack is gone. On the tram." },
        { them: "Welche Farbe hat er?", themEn: "What colour is it?", hint: "Green and grey.", you: "Er ist grün und grau.", youEn: "It's green and grey." },
        { them: "Ist er groß?", themEn: "Is it big?", hint: "No, small. Made of fabric.", you: "Nein, er ist klein. Er ist aus Stoff.", youEn: "No, it's small. It's made of fabric." },
        { them: "Ist das Ihr Rucksack?", themEn: "Is this your rucksack?", hint: "Yes! Thank him warmly.", you: "Ja, das ist mein Rucksack! Vielen Dank!", youEn: "Yes, that's my rucksack! Thank you very much!" }
      ] },
    { title: "❓ Im Kurs · Wie heißt das?", brief: "You don't know a word. Ask the teacher, ask her to repeat, and to spell it.", memo: ["Wie heißt das auf Deutsch?", "Wie bitte?", "Wie schreibt man das?", "Danke!"], partner: "f3", you: "f4",
      turns: [
        { them: "Ja, bitte?", themEn: "Yes?", hint: "Point at the lighter: ask what it's called in German.", you: "Wie heißt das auf Deutsch?", youEn: "What's that called in German?" },
        { them: "Das ist ein Feuerzeug.", themEn: "That's a lighter.", hint: "Ask her to say it again, slowly.", you: "Wie bitte? Noch einmal, bitte. Langsam!", youEn: "Sorry? Once more, please. Slowly!" },
        { them: "Feu-er-zeug.", themEn: "Ligh-ter.", hint: "Ask how to spell it.", you: "Wie schreibt man das?", youEn: "How do you spell that?" },
        { them: "F – E – U – E – R – Z – E – U – G.", themEn: "F – E – U – E – R – Z – E – U – G.", hint: "Thank her.", you: "Vielen Dank!", youEn: "Thank you very much!" }
      ] }
  ],

  projekte: [
    { title: "Projekt · Das Ding-Rätsel (riddle cards)", intro: "Make riddle cards: describe an object without naming it; the others guess.",
      steps: [["Vorbereitung", ["Choose 5 everyday objects. Note: Farbe · Form · Material · Preis.", "Look up any words you don't know and note the article."]], ["Durchführung", ["Write a card: [[Es ist klein und eckig. Es ist aus Plastik und Glas. Es kostet 300 Euro. Was ist das?]]", "Use the right pronoun: er (der), sie (die), es (das)."]], ["Präsentation", ["Read your riddles. The others guess with [[Ist das ein / eine …?]] — answer [[Ja!]] or [[Nein, das ist kein / keine …]]"]]],
      phrases: ["Er / Sie / Es ist …", "Er / Sie / Es ist aus …", "Ist das ein / eine …?", "Nein, das ist kein / keine …"] }
  ],
  pruefung: {
    skill: "Schreiben, Teil 1", title: "Goethe A1 writing part 1: a form",
    about: "In <b>Schreiben Teil 1</b> you read a short text and fill in <b>5 missing details</b> in a form: e.g. a lost-property report, a course registration, a hotel booking. Read carefully: the answer is in the text, but sometimes in other words.",
    tips: ["Read the form first: which details are missing?", "Find each one in the text and copy it carefully (spelling, numbers).", "Some fields need a cross ☒: e.g. Zahlung: bar ☐ / Karte ☒.", "Typical form words: [[Name]], [[Gegenstand]], [[Farbe]], [[Datum]], [[Ort]], [[Telefon]], [[Unterschrift]]."],
    docs: [{ type: "card", style: "receipt", caption: "📄 Read the text", title: "Text", rows: [["", "Frau Ana Pereira (Tel. 0176 22 41 90) verliert am Montag, 3. März,"], ["", "im Bus Linie 60 ihre Kamera. Die Kamera ist klein und silbern,"], ["", "in einer schwarzen Tasche aus Leder. Sie möchte eine Nachricht per SMS."]], foot: "Fundbüro · Verlustmeldung" }],
    items: [
      { type: "mcq", q: "Gegenstand?", options: ["Kamera", "Tasche aus Leder", "Handy"], answer: 0 },
      { type: "mcq", q: "Wo verloren?", options: ["im Bus (Linie 60)", "in der Straßenbahn", "im Café"], answer: 0 },
      { type: "mcq", q: "Farbe der Kamera?", options: ["silbern", "schwarz", "braun"], answer: 0 },
      { type: "mcq", q: "Datum?", options: ["3. März", "30. März", "13. März"], answer: 0 },
      { type: "mcq", q: "Kontakt per …", options: ["SMS", "E-Mail", "Telefonanruf"], answer: 0 }
    ]
  },
  spiel: {
    title: "Kofferpacken · what's in the bag?",
    intro: "A memory game: what is it? Choose the right object for each description.",
    items: [
      { type: "mcq", q: "Sie ist aus Glas und Metall. Man trägt sie auf der Nase.", options: ["eine Brille", "eine Uhr", "eine Flasche"], answer: 0 },
      { type: "mcq", q: "Er ist lang und schützt (protects) vor Regen.", options: ["ein Regenschirm", "ein Rucksack", "ein Kalender"], answer: 0 },
      { type: "mcq", q: "Es ist aus Papier und hat viele Seiten.", options: ["ein Buch", "ein Handy", "ein Feuerzeug"], answer: 0 },
      { type: "mcq", q: "Sie ist rund und zeigt die Zeit.", options: ["eine Uhr", "eine Kamera", "eine Tasche"], answer: 0 },
      { type: "mcq", q: "Er ist aus Gummi. Man korrigiert damit Fehler.", options: ["ein Radiergummi", "ein Kuli", "ein Schlüssel"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "card", style: "board", caption: "🏢 Das Fundbüro · tap a line", title: "FUNDBÜRO", sub: "lost and found in German towns", rows: [["Was?", "Schlüssel, Handys, Brillen, Regenschirme, Taschen …", "Im Fundbüro gibt es Schlüssel, Handys, Brillen, Regenschirme und Taschen."], ["Wo?", "im Rathaus oder online", "Das Fundbüro ist im Rathaus oder online."], ["Bus und Bahn", "eigenes Fundbüro der Verkehrsbetriebe", "Bus und Bahn haben ein eigenes Fundbüro."], ["Wie lange?", "Fundsachen bleiben meist 6 Monate", "Die Fundsachen bleiben meistens sechs Monate dort."]], foot: "Umbrellas are the classic lost item!" }
  ],
  culture: [
    { icon: "🔑", kind: "Landeskunde", t: "Das Fundbüro", d: "Every German town has a <b>Fundbüro</b> (lost property office), often at the town hall, and many have an online search. Public transport companies run their own. If you find a wallet, you're expected to hand it in; the owner often gives a small <b>Finderlohn</b> (reward)." },
    { icon: "✏️", kind: "Landeskunde", t: "Der Füller", d: "Many German schoolchildren learn to write with a <b>Füller</b> (fountain pen), not a ballpoint. The <b>Mäppchen</b> (pencil case) is an essential school item." },
    { icon: "🌈", kind: "Sprache", t: "Colour idioms", d: "<b>blau sein</b> = to be drunk 🍺 · <b>grün hinter den Ohren</b> = inexperienced · <b>schwarzfahren</b> = to ride without a ticket · <b>rot sehen</b> = to see red, get angry." },
    { icon: "👓", kind: "Sprache", t: "eine Brille, eine Schere", d: "‘Glasses’, ‘scissors’ and ‘trousers’ are plural in English but <b>singular</b> in German: [[eine Brille]], [[eine Schere]], [[eine Hose]]." },
    { icon: "🙃", kind: "Klischee?", t: "« German words are endless. »", d: "Some are: <b>Regen-schirm</b> (rain-screen), <b>Taschen-tuch</b> (pocket-cloth), <b>Feder-mäppchen</b> (feather-little-folder)! But once you cut them into parts, they're logical. More in Lektion 9." }
  ],
  tips: [
    { icon: "🎨", t: "kein = ein with a k", d: "kein follows ein: ein/kein, eine/keine. Plus a plural: keine Bücher." },
    { icon: "🚫", t: "kein or nicht?", d: "Can you say ‘a’ or nothing before the noun? → [[kein]]. Is there der/die/das/mein, an adjective or a verb? → [[nicht]]." },
    { icon: "🗣️", t: "Ask! It's not rude", d: "[[Wie bitte?]] and [[Langsam, bitte!]] are polite and normal. Use them as often as you need." }
  ],
  mistakes: [
    ["Das ist ein Tasche.", "Das ist eine Tasche.", "die → eine"],
    ["Das ist nicht ein Kuli.", "Das ist kein Kuli.", "ein + noun → kein"],
    ["Das ist kein mein Handy.", "Das ist nicht mein Handy.", "mein → nicht"],
    ["Das sind eine Bücher.", "Das sind Bücher.", "no plural of ein"],
    ["Die Brillen ist schwarz. (one pair)", "Die Brille ist schwarz.", "eine Brille = one pair"],
    ["Der Tisch ist von Holz.", "Der Tisch ist aus Holz.", "material: aus"],
    ["Was ist das auf Deutsch?", "Wie heißt das auf Deutsch?", "wie heißt"],
    ["Danke! — Bitte sehr gern! ", "Danke! — Bitte! / Gern geschehen!", "fixed phrases"]
  ]
});
