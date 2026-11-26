// Lektion 9 · Guten Appetit! (Menschen A1, Modul 3, book pp. 51–54: Essen, Einladung zu Hause)
// Topic: eating habits · food and dishes · conversation at the table as a guest
// Grammar: the verb mögen and the form möchte · compound nouns (Komposita)
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l09", rubrique: 3, num: 9,
  title: "Enjoy your meal!",
  titleFr: "Guten Appetit!",
  pages: "Book pp. 51–54 · Essen, Einladung zu Hause",
  opener: { fr: "Möchtest du noch ein Stück Kuchen? — Ja, gern! Ich mag Apfelkuchen sehr.", en: "Would you like another piece of cake? — Yes, please! I really like apple cake." },
  hero: { scene: "restaurant", people: { "Frau Brandt": "f6", "Malte": "m2", "Amaka": "f4" } },
  situations: [
    ["🥐", "Frühstück, Mittagessen, Abendessen", "meals: [[Zum Frühstück esse ich Brötchen.]] · [[Mittags esse ich in der Kantine.]]"],
    ["😋", "Ich mag …", "likes and dislikes: [[Ich mag Fisch.]] · [[Ich mag keine Tomaten.]] · [[Mein Lieblingsessen ist…]]"],
    ["🍽️", "Ich möchte …", "polite wishes: [[Ich möchte ein Wasser, bitte.]] · [[Möchten Sie noch etwas Suppe?]]"],
    ["🏡", "Zu Gast", "at the table as a guest: [[Guten Appetit!]] · [[Das schmeckt sehr gut!]] · [[Nein danke, ich bin satt.]]"],
    ["🧩", "Wortbildung", "compound nouns: [[der Apfel]] + [[der Kuchen]] = [[der Apfelkuchen]]"]
  ],
  goals: [
    "Name food and drinks with their articles: [[das Brot]], [[die Butter]], [[der Käse]], [[das Ei]], [[die Kartoffel]], [[das Fleisch]]…",
    "Talk about your meals and eating habits: [[Zum Frühstück trinke ich Kaffee.]] · [[Ich esse kein Fleisch.]]",
    "Say what you like with [[mögen]]: [[ich mag]], [[du magst]], [[er mag]] · [[Ich mag keinen Fisch.]]",
    "Express polite wishes with [[möchte]]: [[Ich möchte einen Tee.]] · [[Möchtest du noch Salat?]]",
    "Manage a meal as a guest: offer, accept, refuse and compliment: [[Das schmeckt lecker!]]",
    "Build compound nouns; the <b>last</b> word gives the article: [[die Tomate]] + [[die Suppe]] = [[die Tomatensuppe]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "eating habits · likes and dislikes · at the table · offering and refusing"],
    ["🧩", "Grammatik", "mögen · möchte · compound nouns"],
    ["🗂️", "Wortschatz", "food · drinks · meals · dishes"],
    ["🔊", "Aussprache", "the vowel + h (lang): Kuchen ↔ Frühstück; the sch / sp / st sounds"],
    ["⭐", "The phrase to learn first", "[[Das schmeckt sehr gut! — Möchtest du noch etwas? — Nein danke, ich bin satt.]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "Breakfast habits", titleFr: "Im Kurs · Was isst du zum Frühstück?",
      note: "The students compare breakfasts. Listen to [[essen]] (du isst, er isst!) and [[trinken]], and to [[zum Frühstück]].",
      scene: "classe", people: { "Tomás": "m1", "Yuki": "f2", "Amaka": "f4" },
      lines: [
        ["Tomás", "Was esst ihr zum Frühstück?", "What do you have for breakfast?"],
        ["Yuki", "In Japan esse ich oft Reis, Fisch und Misosuppe. Hier esse ich Müsli mit Joghurt.", "In Japan I often eat rice, fish and miso soup. Here I eat muesli with yoghurt."],
        ["Amaka", "Ich esse gern Brötchen mit Marmelade. Und ich trinke Tee.", "I like eating bread rolls with jam. And I drink tea."],
        ["Tomás", "Ich frühstücke nicht viel. Nur einen Kaffee und ein Croissant.", "I don't eat much for breakfast. Just a coffee and a croissant."],
        ["Yuki", "Nur einen Kaffee? Das ist zu wenig!", "Only a coffee? That's not enough!"],
        ["Tomás", "Ja, aber mittags esse ich viel, so um zwei Uhr, wie in Spanien!", "Yes, but at lunchtime I eat a lot, around two o'clock, like in Spain!"]
      ],
      glossary: [["zum Frühstück", "for breakfast"], ["das Brötchen", "the bread roll"], ["frühstücken", "to have breakfast"], ["zu wenig", "too little"]]
    },
    {
      id: "d2", n: 2, title: "Dinner at Malte's parents'", titleFr: "Bei Familie Brandt · Guten Appetit!",
      note: "Malte brings Amaka to his parents' for Sunday lunch. Listen to offering, accepting and refusing at the table.",
      scene: "restaurant", people: { "Frau Brandt": "f6", "Amaka": "f4", "Malte": "m2" },
      lines: [
        ["Frau Brandt", "So, das Essen ist fertig! Es gibt Hähnchen mit Kartoffeln und Gemüse. Guten Appetit!", "Right, the food's ready! There's chicken with potatoes and vegetables. Enjoy your meal!"],
        ["Amaka", "Danke, gleichfalls! Hm, das schmeckt sehr gut, Frau Brandt!", "Thank you, you too! Hm, this tastes really good, Mrs Brandt!"],
        ["Frau Brandt", "Danke schön! Möchten Sie noch etwas Soße?", "Thank you! Would you like some more sauce?"],
        ["Amaka", "Ja, gern. Die Soße ist wirklich lecker!", "Yes, please. The sauce is really delicious!"],
        ["Malte", "Mama, Amaka mag keine Pilze.", "Mum, Amaka doesn't like mushrooms."],
        ["Frau Brandt", "Oh! Kein Problem, die Pilze sind nur im Salat.", "Oh! No problem, the mushrooms are only in the salad."],
        ["Frau Brandt", "Möchten Sie noch Kartoffeln?", "Would you like more potatoes?"],
        ["Amaka", "Nein danke, ich bin satt. Es war super!", "No thanks, I'm full. It was great!"]
      ],
      glossary: [["Guten Appetit! — Danke, gleichfalls!", "Enjoy your meal! — Thanks, you too!"], ["Das schmeckt (sehr) gut.", "It tastes (very) good."], ["lecker", "delicious"], ["Ich bin satt.", "I'm full."]]
    },
    {
      id: "d3", n: 3, title: "Coffee and cake", titleFr: "Bei Familie Brandt · Kaffee und Kuchen",
      note: "In the afternoon there's coffee and cake. Listen to [[möchte]] and to compound nouns: [[Apfelkuchen]], [[Schokoladentorte]].",
      scene: "cafe", people: { "Herr Brandt": "m4", "Amaka": "f4", "Malte": "m2" },
      lines: [
        ["Herr Brandt", "Und jetzt: Kaffee und Kuchen! Wir haben Apfelkuchen und Schokoladentorte.", "And now: coffee and cake! We have apple cake and chocolate gateau."],
        ["Amaka", "Mmh! Ich möchte gern ein Stück Apfelkuchen, bitte.", "Mmm! I'd like a piece of apple cake, please."],
        ["Herr Brandt", "Mit Sahne?", "With cream?"],
        ["Amaka", "Ja, gern! Und einen Kaffee mit Milch, bitte.", "Yes, please! And a coffee with milk, please."],
        ["Malte", "Ich möchte die Schokoladentorte. Papa, magst du keinen Kuchen?", "I'd like the chocolate gateau. Dad, don't you like cake?"],
        ["Herr Brandt", "Doch, aber ich darf keinen Zucker essen. Ich trinke nur einen Tee.", "I do, but I'm not allowed to eat sugar. I'll just have a tea."]
      ],
      glossary: [["Ich möchte gern …", "I'd like …"], ["ein Stück Kuchen", "a piece of cake"], ["die Sahne", "the (whipped) cream"], ["der Zucker", "the sugar"]]
    },
    {
      id: "d4", n: 4, title: "What's your favourite food?", titleFr: "In der Kantine · Was ist dein Lieblingsessen?",
      note: "Jonas and Lisa have lunch in the canteen. Listen to [[mögen]] and the [[Lieblings-]] compounds.",
      scene: "restaurant", people: { "Jonas": "m5", "Lisa": "f1" },
      lines: [
        ["Jonas", "Was gibt es heute in der Kantine?", "What's on in the canteen today?"],
        ["Lisa", "Fisch mit Reis oder Gemüselasagne.", "Fish with rice or vegetable lasagne."],
        ["Jonas", "Ich mag keinen Fisch. Ich nehme die Lasagne.", "I don't like fish. I'll have the lasagne."],
        ["Lisa", "Was ist eigentlich dein Lieblingsessen?", "By the way, what's your favourite food?"],
        ["Jonas", "Pizza! Und Currywurst mit Pommes. Und deins?", "Pizza! And currywurst with chips. And yours?"],
        ["Lisa", "Ich esse am liebsten Sushi. Und ich mag Obst sehr gern, besonders Erdbeeren.", "I like sushi best. And I really like fruit, especially strawberries."]
      ],
      glossary: [["die Kantine", "the (works) canteen"], ["Ich nehme …", "I'll have …"], ["das Lieblingsessen", "the favourite food"], ["am liebsten", "most of all"]]
    },
    {
      id: "d5", n: 5, title: "Vegetarian", titleFr: "Im Supermarkt · Ich esse kein Fleisch",
      note: "Yuki and Emre shop for a cooking evening. Listen to food words with articles, and to [[kein]] with food.",
      scene: "supermarche", people: { "Emre": "m3", "Yuki": "f2" },
      lines: [
        ["Emre", "Was brauchen wir für das Abendessen? Hackfleisch?", "What do we need for dinner? Minced meat?"],
        ["Yuki", "Nein, Lisa isst kein Fleisch. Sie ist Vegetarierin.", "No, Lisa doesn't eat meat. She's vegetarian."],
        ["Emre", "Ach so. Dann machen wir eine Gemüsepfanne mit Reis?", "Oh, I see. Then shall we make a vegetable stir-fry with rice?"],
        ["Yuki", "Gute Idee! Wir brauchen Paprika, Zwiebeln, Karotten und Tofu.", "Good idea! We need peppers, onions, carrots and tofu."],
        ["Emre", "Und als Nachtisch?", "And for dessert?"],
        ["Yuki", "Obstsalat! Mit Äpfeln, Bananen und Orangen.", "Fruit salad! With apples, bananas and oranges."]
      ],
      glossary: [["das Abendessen", "dinner, supper"], ["der Vegetarier / die Vegetarierin", "the vegetarian"], ["die Zwiebel", "the onion"], ["der Nachtisch", "the dessert"]]
    }
  ],

  vocab: [
    { t: "das Frühstück", g: "n", en: "breakfast", pic: "🥐", cat: "Mahlzeiten" },
    { t: "das Mittagessen", g: "n", en: "lunch", pic: "🍲", cat: "Mahlzeiten" },
    { t: "das Abendessen", g: "n", en: "dinner, supper", pic: "🍽️", cat: "Mahlzeiten", note: "also [[das Abendbrot]]" },
    { t: "der Nachtisch", pl: "die Nachtische", g: "m", en: "the dessert", pic: "🍨", cat: "Mahlzeiten" },
    { t: "das Brot", pl: "die Brote", g: "n", en: "the bread", pic: "🍞", cat: "Lebensmittel" },
    { t: "das Brötchen", pl: "die Brötchen", g: "n", en: "the bread roll", pic: "🥖", cat: "Lebensmittel" },
    { t: "die Butter", g: "f", en: "the butter", pic: "🧈", cat: "Lebensmittel" },
    { t: "die Marmelade", pl: "die Marmeladen", g: "f", en: "the jam", pic: "🍓", cat: "Lebensmittel" },
    { t: "der Käse", g: "m", en: "the cheese", pic: "🧀", cat: "Lebensmittel" },
    { t: "die Wurst", pl: "die Würste", g: "f", en: "the sausage; cold meat", pic: "🌭", cat: "Lebensmittel" },
    { t: "das Ei", pl: "die Eier", g: "n", en: "the egg", pic: "🥚", cat: "Lebensmittel" },
    { t: "das Müsli", pl: "die Müslis", g: "n", en: "the muesli", pic: "🥣", cat: "Lebensmittel" },
    { t: "der Joghurt", pl: "die Joghurts", g: "m", en: "the yoghurt", pic: "🥛", cat: "Lebensmittel" },
    { t: "das Fleisch", g: "n", en: "the meat", pic: "🥩", cat: "Lebensmittel" },
    { t: "das Hähnchen", pl: "die Hähnchen", g: "n", en: "the chicken", pic: "🍗", cat: "Lebensmittel" },
    { t: "der Fisch", pl: "die Fische", g: "m", en: "the fish", pic: "🐟", cat: "Lebensmittel" },
    { t: "der Reis", g: "m", en: "the rice", pic: "🍚", cat: "Lebensmittel" },
    { t: "die Nudeln", g: "pl", en: "the pasta, noodles", pic: "🍝", cat: "Lebensmittel" },
    { t: "die Kartoffel", pl: "die Kartoffeln", g: "f", en: "the potato", pic: "🥔", cat: "Lebensmittel" },
    { t: "das Gemüse", g: "n", en: "the vegetables", pic: "🥦", cat: "Obst & Gemüse" },
    { t: "die Tomate", pl: "die Tomaten", g: "f", en: "the tomato", pic: "🍅", cat: "Obst & Gemüse" },
    { t: "die Karotte", pl: "die Karotten", g: "f", en: "the carrot", pic: "🥕", cat: "Obst & Gemüse" },
    { t: "die Zwiebel", pl: "die Zwiebeln", g: "f", en: "the onion", pic: "🧅", cat: "Obst & Gemüse" },
    { t: "der Pilz", pl: "die Pilze", g: "m", en: "the mushroom", pic: "🍄", cat: "Obst & Gemüse" },
    { t: "der Salat", pl: "die Salate", g: "m", en: "the salad; lettuce", pic: "🥗", cat: "Obst & Gemüse" },
    { t: "das Obst", g: "n", en: "the fruit", pic: "🍎", cat: "Obst & Gemüse" },
    { t: "der Apfel", pl: "die Äpfel", g: "m", en: "the apple", pic: "🍏", cat: "Obst & Gemüse" },
    { t: "die Banane", pl: "die Bananen", g: "f", en: "the banana", pic: "🍌", cat: "Obst & Gemüse" },
    { t: "die Erdbeere", pl: "die Erdbeeren", g: "f", en: "the strawberry", pic: "🍓", cat: "Obst & Gemüse" },
    { t: "der Kuchen", pl: "die Kuchen", g: "m", en: "the cake", pic: "🍰", cat: "Süßes" },
    { t: "die Schokolade", g: "f", en: "the chocolate", pic: "🍫", cat: "Süßes" },
    { t: "der Zucker", g: "m", en: "the sugar", pic: "🍬", cat: "Süßes" },
    { t: "die Sahne", g: "f", en: "the cream", pic: "🍦", cat: "Süßes" },
    { t: "das Wasser", g: "n", en: "the water", pic: "💧", cat: "Getränke" },
    { t: "der Kaffee", g: "m", en: "the coffee", pic: "☕", cat: "Getränke" },
    { t: "der Tee", g: "m", en: "the tea", pic: "🍵", cat: "Getränke" },
    { t: "die Milch", g: "f", en: "the milk", pic: "🥛", cat: "Getränke" },
    { t: "der Saft", pl: "die Säfte", g: "m", en: "the juice", pic: "🧃", cat: "Getränke" },
    { t: "das Bier", pl: "die Biere", g: "n", en: "the beer", pic: "🍺", cat: "Getränke" },
    { t: "der Wein", pl: "die Weine", g: "m", en: "the wine", pic: "🍷", cat: "Getränke" },
    { t: "essen", en: "to eat", pic: "🍴", cat: "Verben", note: "[[du isst]], [[er isst]] (e → i)" },
    { t: "trinken", en: "to drink", pic: "🥤", cat: "Verben" },
    { t: "mögen", en: "to like", pic: "😋", cat: "Verben", note: "[[ich mag]], [[du magst]], [[er mag]]" },
    { t: "möchten", en: "would like", pic: "🙏", cat: "Verben", note: "[[ich möchte]], [[du möchtest]], [[er möchte]]" },
    { t: "schmecken", en: "to taste", pic: "👅", cat: "Verben", note: "[[Das schmeckt gut.]]" },
    { t: "lecker", en: "delicious, tasty", pic: "😋", cat: "Verben" },
    { t: "satt", en: "full (not hungry)", pic: "😌", cat: "Verben" },
    { t: "Guten Appetit!", en: "Enjoy your meal!", pic: "🍽️", cat: "Verben" }
  ],

  grammar: [
    {
      id: "g-moegen",
      title: "[[mögen]]: [[ich mag]], [[du magst]], [[er mag]] · I like + noun",
      body: [
        "[[mögen]] + a <b>noun</b> (in the accusative) = to like: [[Ich mag Pizza.]] · [[Magst du Fisch?]] · [[Ich mag keinen Käse.]]",
        "Singular forms have <b>a</b>, plural <b>ö</b>: [[ich mag]], [[du magst]], [[er mag]] (no -t!) · [[wir mögen]], [[ihr mögt]], [[sie mögen]].",
        "For activities, use the verb + [[gern]] (Lektion 7): [[Ich koche gern.]] More nuance: [[Ich mag Kuchen sehr.]] · [[Ich mag Kuchen nicht so gern.]] Favourite: [[Am liebsten esse ich Sushi.]] · [[Mein Lieblingsessen ist…]]"
      ],
      info: [
        { type: "conj", title: "😋 mögen · tap a form · quiz me", verbs: [{ inf: "mögen", en: "to like", forms: ["ich |mag", "du |magst", "er |mag", "wir |mögen", "ihr |mögt", "sie |mögen"] }], note: "Like können: ich mag = er mag (no ending)." },
        { type: "scale", title: "😋 How much do you like it?", colors: ["#d0263d", "#1f8a4c"], items: [
          { v: 4, fr: "Ich mag keinen Fisch.", en: "I don't like fish (at all).", pic: "🤢" }, { v: 28, fr: "Ich mag Fisch nicht so gern.", en: "I'm not so keen on fish.", pic: "😕" },
          { v: 55, fr: "Ich mag Fisch.", en: "I like fish.", pic: "🙂" }, { v: 78, fr: "Ich mag Fisch sehr gern.", en: "I really like fish.", pic: "😋" }, { v: 96, fr: "Fisch ist mein Lieblingsessen!", en: "Fish is my favourite food!", pic: "😍" }
        ], ends: ["👎", "❤️"] }
      ],
      widget: {
        type: "combo", label: "Who likes what? · pick a person and a food",
        rows: [{ k: "ich", label: "ich ❤️" }, { k: "du", label: "du (Frage)" }, { k: "jonas", label: "Jonas 👎" }, { k: "wir", label: "wir ❤️" }],
        cols: [{ k: "fisch", label: "🐟 der Fisch" }, { k: "pilze", label: "🍄 die Pilze" }, { k: "obst", label: "🍎 das Obst" }],
        out: {
          "ich|fisch": ["Ich mag Fisch.", "I like fish."], "ich|pilze": ["Ich mag Pilze.", "I like mushrooms."], "ich|obst": ["Ich mag Obst sehr gern.", "I really like fruit."],
          "du|fisch": ["Magst du Fisch?", "Do you like fish?", "du magst"], "du|pilze": ["Magst du Pilze?", "Do you like mushrooms?"], "du|obst": ["Magst du Obst?", "Do you like fruit?"],
          "jonas|fisch": ["Jonas mag keinen Fisch.", "Jonas doesn't like fish.", "der Fisch → kein<b>en</b> Fisch (Akk.)"], "jonas|pilze": ["Jonas mag keine Pilze.", "Jonas doesn't like mushrooms."], "jonas|obst": ["Jonas mag kein Obst.", "Jonas doesn't like fruit."],
          "wir|fisch": ["Wir mögen Fisch.", "We like fish.", "plural: mög-"], "wir|pilze": ["Wir mögen Pilze.", "We like mushrooms."], "wir|obst": ["Wir mögen Obst.", "We like fruit."]
        }
      }
    },
    {
      id: "g-moechte",
      title: "[[möchte]]: a polite ‘would like’ · [[Ich möchte einen Kaffee.]]",
      body: [
        "[[möchte]] is the polite way to say what you want (in a café, as a guest, in a shop): [[Ich möchte ein Wasser, bitte.]] · [[Möchten Sie noch Kaffee?]]",
        "Forms: [[ich möchte]], [[du möchtest]], [[er / sie möchte]] (no -t!), [[wir möchten]], [[ihr möchtet]], [[sie / Sie möchten]].",
        "With a noun (accusative: [[einen Tee]]) or with an infinitive at the end (Satzklammer): [[Ich möchte ein Stück Kuchen essen.]] Add [[gern]] to be extra polite: [[Ich möchte gern…]]",
        "[[mögen]] = like (in general) · [[möchte]] = would like (now): [[Ich mag Kaffee.]] (I like coffee) ≠ [[Ich möchte einen Kaffee.]] (I'd like a coffee)."
      ],
      info: [
        { type: "conj", title: "🙏 möchte · tap a form", verbs: [{ inf: "möchten", en: "would like", forms: ["ich möcht|e", "du möcht|est", "er möcht|e", "wir möcht|en", "ihr möcht|et", "sie möcht|en"] }] },
        { type: "compare", title: "😋 mögen or 🙏 möchte?", cols: [
          { head: "mögen · in general", color: "#7b4fb5", pic: "❤️", lines: [["Ich mag Kuchen.", "I like cake."], ["Magst du Tee?", "Do you like tea?"]] },
          { head: "möchte · now, polite", color: "#0f7b6c", pic: "🍰", lines: [["Ich möchte ein Stück Kuchen.", "I'd like a piece of cake."], ["Möchtest du einen Tee?", "Would you like a tea?"]] }
        ] }
      ],
      widget: {
        type: "artikel", label: "Ich möchte … · pick a drink or food (Akkusativ)", kinds: ["ein", "def"], cases: ["akk"], frames: { akk: "Ich möchte {x}, bitte." },
        nouns: [{ t: "Kaffee", g: "m", pl: "Kaffees", pic: "☕", en: "coffee" }, { t: "Tee", g: "m", pl: "Tees", pic: "🍵", en: "tea" }, { t: "Saft", g: "m", pl: "Säfte", pic: "🧃", en: "juice" }, { t: "Wasser", g: "n", pl: "Wasser", pic: "💧", en: "water" }, { t: "Cola", g: "f", pl: "Colas", pic: "🥤", en: "cola" }, { t: "Brötchen", g: "n", pl: "Brötchen", pic: "🥖", en: "bread roll" }]
      }
    },
    {
      id: "g-tisch",
      title: "At the table: offering, accepting, refusing, complimenting",
      body: [
        "Host: [[Guten Appetit!]] · [[Möchten Sie noch etwas Salat?]] · [[Nehmen Sie doch noch ein Stück!]] · [[Was möchtest du trinken?]]",
        "Guest: [[Danke, gleichfalls!]] (reply to Guten Appetit) · [[Ja, gern.]] · [[Ja, bitte.]] · [[Nein danke, ich bin satt.]] · [[Nur ein bisschen, bitte.]]",
        "Compliments: [[Das schmeckt sehr gut / lecker!]] · [[Das Essen ist super!]] · [[Kann ich das Rezept haben?]] Toast: [[Prost!]] or [[Zum Wohl!]]",
        "Careful: [[Danke!]] alone after an offer often means <b>no</b>. Say [[Ja, bitte!]] or [[Ja, gern!]] if you want more!"
      ],
      info: { type: "flow", title: "🗺️ Conversation map · at the table", lanes: ["Gastgeberin", "Gast"], av: ["f6", "f4"], steps: [
        { s: 0, fr: "Das Essen ist fertig. Guten Appetit!", en: "The food is ready. Enjoy!" },
        { s: 1, fr: "Danke, gleichfalls!", en: "Thanks, you too!" },
        { s: 1, fr: "Mmh, das schmeckt sehr gut!", en: "Mmm, this tastes very good!" },
        { s: 0, fr: "Danke! Möchten Sie noch etwas Gemüse?", en: "Thanks! Would you like some more vegetables?" },
        { s: 1, fr: "Ja, gern. Nur ein bisschen, bitte.", en: "Yes, please. Just a little.", alt: ["Nein danke, ich bin satt."] },
        { s: 0, fr: "Und zum Nachtisch gibt es Eis.", en: "And for dessert there's ice cream." }
      ] },
      widget: {
        type: "sort", label: "Host or guest? Who says it?",
        cols: [{ k: "h", label: "🏡 Gastgeber (host)", color: "#b8651b" }, { k: "g", label: "🙋 Gast (guest)", color: "#2f6db5" }],
        items: [{ t: "Möchten Sie noch Salat?", k: "h" }, { t: "Nein danke, ich bin satt.", k: "g" }, { t: "Das schmeckt lecker!", k: "g" }, { t: "Nehmen Sie doch noch ein Stück!", k: "h" }, { t: "Danke, gleichfalls!", k: "g" }, { t: "Was möchtest du trinken?", k: "h" }]
      }
    },
    {
      id: "g-komposita",
      title: "Compound nouns (Komposita): [[der Apfel]] + [[der Kuchen]] = [[der Apfelkuchen]]",
      body: [
        "German glues nouns together. The <b>last word</b> is the main word: it gives the <b>meaning</b> (what it is) and the <b>article</b>: [[die Tomate]] + [[die Suppe]] = [[die Tomatensuppe]] (a soup) · [[das Gemüse]] + [[die Lasagne]] = [[die Gemüselasagne]].",
        "Sometimes a link sound appears: <b>-n-, -s-, -es-, -e-</b>: [[Tomate|n|suppe]], [[Geburtstag|s|kuchen]]. And the stress is on the <b>first</b> part: [[APFELkuchen]].",
        "[[Lieblings-]] + noun = favourite: [[das Lieblingsessen]], [[die Lieblingsfarbe]], [[der Lieblingsfilm]]."
      ],
      info: { type: "merge", title: "🧩 Word + word = new word · the LAST one decides the article", rows: [
        { a: "der Apfel", b: "der Kuchen", r: "der Apfelkuchen", g: "m", ex: "der Apfelkuchen", en: "apple cake" },
        { a: "die Tomate", b: "die Suppe", r: "die Tomatensuppe", g: "f", ex: "die Tomatensuppe", en: "tomato soup" },
        { a: "der Käse", b: "das Brot", r: "das Käsebrot", g: "n", ex: "das Käsebrot", en: "cheese sandwich" },
        { a: "das Obst", b: "der Salat", r: "der Obstsalat", g: "m", ex: "der Obstsalat", en: "fruit salad" },
        { a: "die Schokolade", b: "das Eis", r: "das Schokoladeneis", g: "n", ex: "das Schokoladeneis", en: "chocolate ice cream" },
        { a: "der Orange(n)", b: "der Saft", r: "der Orangensaft", g: "m", ex: "der Orangensaft", en: "orange juice" }
      ], note: "Apfel<b>kuchen</b> is a kind of cake. Kuchen<b>apfel</b> would be a kind of apple!" },
      widget: {
        type: "combo", label: "Build a compound · pick a first and a last word",
        rows: [{ k: "apfel", label: "🍏 der Apfel" }, { k: "tomate", label: "🍅 die Tomate" }, { k: "kaese", label: "🧀 der Käse" }, { k: "schoko", label: "🍫 die Schokolade" }],
        cols: [{ k: "kuchen", label: "🍰 der Kuchen" }, { k: "suppe", label: "🍲 die Suppe" }, { k: "saft", label: "🧃 der Saft" }],
        out: {
          "apfel|kuchen": ["der Apfelkuchen", "apple cake", "der (from Kuchen)"], "apfel|suppe": ["die Apfelsuppe", "apple soup", "die (from Suppe)"], "apfel|saft": ["der Apfelsaft", "apple juice"],
          "tomate|kuchen": ["der Tomatenkuchen", "tomato tart", "link sound -n-"], "tomate|suppe": ["die Tomatensuppe", "tomato soup", "-n-"], "tomate|saft": ["der Tomatensaft", "tomato juice"],
          "kaese|kuchen": ["der Käsekuchen", "cheesecake", "a German classic!"], "kaese|suppe": ["die Käsesuppe", "cheese soup"], "kaese|saft": ["der Käsesaft?", "cheese juice? 🤢", "grammatically fine… but nobody drinks it!"],
          "schoko|kuchen": ["der Schokoladenkuchen", "chocolate cake", "-n-"], "schoko|suppe": ["die Schokoladensuppe", "chocolate soup"], "schoko|saft": ["der Schokoladensaft?", "chocolate juice?", "we'd say [[der Kakao]] (hot chocolate)"]
        }
      }
    }
  ],

  expressions: [
    { fn: "Über Essgewohnheiten sprechen", fnEn: "eating habits", icon: "🥐", items: [
      ["Was isst du zum Frühstück?", "What do you have for breakfast?", "du", true],
      ["Zum Frühstück esse ich Müsli / trinke ich Tee.", "For breakfast I eat muesli / drink tea.", "std", true],
      ["Mittags esse ich in der Kantine.", "At lunchtime I eat in the canteen.", "std"],
      ["Ich esse kein Fleisch. Ich bin Vegetarier(in).", "I don't eat meat. I'm vegetarian.", "std", true],
      ["Mein Lieblingsessen ist …", "My favourite food is …", "std", true]
    ] },
    { fn: "Vorlieben", fnEn: "likes and dislikes", icon: "😋", items: [
      ["Ich mag Pizza (sehr gern).", "I (really) like pizza.", "std", true],
      ["Magst du Fisch?", "Do you like fish?", "du"],
      ["Ich mag keine Pilze.", "I don't like mushrooms.", "std", true],
      ["Am liebsten esse ich …", "Most of all I like eating …", "std"]
    ] },
    { fn: "Beim Essen · als Gastgeber", fnEn: "host", icon: "🏡", items: [
      ["Guten Appetit!", "Enjoy your meal!", "std", true],
      ["Möchten Sie / Möchtest du noch etwas …?", "Would you like some more …?", "std", true],
      ["Nehmen Sie doch noch ein Stück!", "Do have another piece!", "sie"],
      ["Prost! · Zum Wohl!", "Cheers!", "std"]
    ] },
    { fn: "Beim Essen · als Gast", fnEn: "guest", icon: "🙋", items: [
      ["Danke, gleichfalls!", "Thanks, you too!", "std", true],
      ["Das schmeckt sehr gut / lecker!", "This tastes very good / delicious!", "std", true],
      ["Ja, gern. · Ja, bitte.", "Yes, please.", "std", true],
      ["Nein danke, ich bin satt.", "No thanks, I'm full.", "std", true],
      ["Kann ich das Rezept haben?", "Can I have the recipe?", "std"]
    ] }
  ],

  sounds: {
    intro: "<b>sp</b> and <b>st</b> at the start of a word (or word part) sound like <b>schp</b> and <b>scht</b>: [[spielen]], [[Stück]], [[Frühstück]]. <b>sch</b> is like English ‘sh’: [[Schokolade]], [[Fisch]].",
    letters: [
      { l: "sch", name: "[ʃ] · Fisch", tip: "Like ‘sh’ in ‘shop’, lips rounded: [[Fisch]], [[Schokolade]], [[schmecken]], [[Tisch]].", ex: ["der Fisch", "die Schokolade", "schmecken", "der Tisch"] },
      { l: "sp- · st-", name: "[ʃp] · [ʃt]", tip: "At the start of a word or word part: [[das Stück]], [[spät]], [[der Sport]], [[das Frühstück]] (Früh-<b>st</b>ück). Inside a word they're normal: [[die Wurst]], [[der Durst]].", ex: ["das Stück", "das Frühstück", "spät", "die Wurst"] }
    ],
    pairs: [
      { a: ["Ich mag Kaffee.", "I like coffee."], b: ["Ich möchte einen Kaffee.", "I'd like a coffee."], note: "mag / möchte" },
      { a: ["der Kuchen", "the cake"], b: ["die Küche", "the kitchen"], note: "u / ü" },
      { a: ["der Apfel", "the apple"], b: ["die Äpfel", "the apples"], note: "a / ä" },
      { a: ["er isst", "he eats"], b: ["er ist", "he is"], note: "same sound!" },
      { a: ["die Tomatensuppe", "tomato soup"], b: ["die Suppentomate", "a soup tomato"], note: "last word decides" }
    ]
  },
  classify: {
    label: "👂 mag oder möchte?", q: "Listen: is it a general like (mögen) or a polite wish now (möchte)?",
    options: ["mögen · general", "möchte · wish"],
    items: [{ say: "Ich mag Tee.", a: 0 }, { say: "Ich möchte einen Tee.", a: 1 }, { say: "Magst du Käse?", a: 0 }, { say: "Möchtest du Käse?", a: 1 }, { say: "Sie mag keinen Fisch.", a: 0 }, { say: "Sie möchte keinen Fisch.", a: 1 }, { say: "Wir mögen Kuchen.", a: 0 }, { say: "Wir möchten zwei Stück Kuchen.", a: 1 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Yuki isst in Deutschland Müsli zum Frühstück.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Tomás frühstückt …", options: ["nur einen Kaffee und ein Croissant", "Reis und Fisch", "Brötchen mit Marmelade"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Amaka mag Pilze.", ok: false, explain: "« Amaka mag keine Pilze. »" },
    { type: "mcq", tag: "Dialog 2", q: "Am Ende sagt Amaka:", options: ["Nein danke, ich bin satt.", "Ja, gern, noch Kartoffeln!", "Kann ich das Rezept haben?"], answer: 0 },
    { type: "mcq", tag: "Dialog 3", q: "Was möchte Amaka?", options: ["Apfelkuchen mit Sahne", "Schokoladentorte", "nur einen Tee"], answer: 0 },
    { type: "tf", tag: "Dialog 4", s: "Jonas isst heute Fisch.", ok: false, explain: "« Ich mag keinen Fisch. Ich nehme die Lasagne. »" },
    { type: "tf", tag: "Dialog 5", s: "Lisa isst kein Fleisch.", ok: true },
    { type: "fill", tag: "mögen", sentence: "Ich ___ Erdbeeren.", options: ["mag", "möge", "magst"], answer: 0 },
    { type: "fill", tag: "mögen", sentence: "___ du Pizza?", options: ["Magst", "Mögst", "Mag"], answer: 0 },
    { type: "fill", tag: "mögen", sentence: "Er ___ keinen Käse.", options: ["mag", "magt", "mögt"], answer: 0 },
    { type: "fill", tag: "möchte", sentence: "Ich ___ ein Wasser, bitte.", options: ["möchte", "mag", "möchtet"], answer: 0 },
    { type: "fill", tag: "möchte", sentence: "___ Sie noch Kaffee?", options: ["Möchten", "Möchtest", "Mögen"], answer: 0 },
    { type: "fill", tag: "möchte", sentence: "Yuki ___ ein Stück Kuchen.", options: ["möchte", "möchtet", "möchten"], answer: 0 },
    { type: "fill", tag: "Akkusativ", sentence: "Ich möchte ___ Tee, bitte.", options: ["einen", "ein", "eine"], answer: 0 },
    { type: "fill", tag: "kein", sentence: "Jonas mag ___ Fisch.", options: ["keinen", "kein", "keine"], answer: 0 },
    { type: "fill", tag: "essen", sentence: "Was ___ du zum Frühstück?", options: ["isst", "esst", "ist"], answer: 0 },
    { type: "type", tag: "Komposita", q: "die Tomate + die Suppe = ?", answers: ["die Tomatensuppe", "Tomatensuppe"] },
    { type: "mcq", tag: "Komposita", q: "Der Artikel von « Orangensaft » ist …", options: ["der", "die", "das"], answer: 0, keepOrder: true, explain: "der Saft → der Orangensaft" },
    { type: "mcq", tag: "Komposita", q: "Der Artikel von « Käsebrot » ist …", options: ["der", "die", "das"], answer: 2, keepOrder: true, explain: "das Brot → das Käsebrot" },
    { type: "reply", tag: "Am Tisch", prompt: "Guten Appetit!", options: ["Danke, gleichfalls!", "Gern geschehen!", "Prost!"], answer: 0 },
    { type: "reply", tag: "Am Tisch", prompt: "Möchten Sie noch etwas Suppe?", options: ["Nein danke, ich bin satt.", "Ich mag satt.", "Guten Appetit!"], answer: 0 },
    { type: "reply", tag: "Am Tisch", prompt: "Wie schmeckt der Kuchen?", options: ["Sehr lecker!", "Ich bin Kuchen.", "Er kostet lecker."], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "I'd like a piece of cake, please.", words: ["Ich", "möchte", "ein", "Stück", "Kuchen,", "bitte."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "For breakfast I drink tea.", words: ["Zum", "Frühstück", "trinke", "ich", "Tee."] },
    { type: "mcq", tag: "Wortschatz", q: "Was passt nicht?", options: ["der Saft", "der Apfel", "die Banane", "die Erdbeere"], answer: 0, explain: "der Saft is a drink; the others are fruit." },
    { type: "mcq", tag: "Wortschatz", q: "Plural: der Apfel → die …", options: ["Äpfel", "Apfels", "Äpfeln"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What does the person NOT eat?", say: "Ich esse gern Gemüse und Nudeln, aber ich esse keine Eier.", options: ["eggs", "vegetables", "pasta"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What would the person like?", say: "Für mich bitte einen Orangensaft und ein Käsebrötchen.", options: ["orange juice and a cheese roll", "apple juice and a cheese roll", "orange juice and a cake"], answer: 0 }
  ],

  roleplays: [
    { title: "🏡 Zu Gast", brief: "You're invited to dinner at a German family's home. Respond politely as a guest.", memo: ["Danke, gleichfalls!", "Das schmeckt…", "Ja, gern. / Nein danke, ich bin satt.", "Ich mag keine…"], partner: "f6", you: "m1",
      turns: [
        { them: "Das Essen ist fertig. Guten Appetit!", themEn: "The food is ready. Enjoy!", hint: "Reply: you too.", you: "Danke, gleichfalls!", youEn: "Thanks, you too!" },
        { them: "Und? Wie schmeckt es?", themEn: "So? How does it taste?", hint: "Very good, the sauce is delicious.", you: "Sehr gut! Die Soße ist wirklich lecker.", youEn: "Very good! The sauce is really delicious." },
        { them: "Möchten Sie noch Salat? Mit Pilzen.", themEn: "Would you like more salad? With mushrooms.", hint: "Politely say no: you don't like mushrooms.", you: "Nein danke. Ich mag leider keine Pilze.", youEn: "No thanks. Unfortunately I don't like mushrooms." },
        { them: "Und ein Stück Kuchen zum Nachtisch?", themEn: "And a piece of cake for dessert?", hint: "Yes please, just a small piece.", you: "Ja, gern! Aber nur ein kleines Stück, bitte.", youEn: "Yes, please! But only a small piece." }
      ] },
    { title: "☕ Im Café", brief: "Order breakfast in a café.", memo: ["Ich möchte…", "einen / eine / ein…", "Was kostet…?"], partner: "f7", you: "f2",
      turns: [
        { them: "Guten Morgen! Was möchten Sie?", themEn: "Good morning! What would you like?", hint: "A coffee with milk and a croissant.", you: "Ich möchte einen Kaffee mit Milch und ein Croissant, bitte.", youEn: "I'd like a coffee with milk and a croissant, please." },
        { them: "Möchten Sie auch einen Orangensaft?", themEn: "Would you like an orange juice too?", hint: "No, thanks.", you: "Nein, danke.", youEn: "No, thanks." },
        { them: "Gern. Das macht sechs Euro vierzig.", themEn: "Sure. That's €6.40.", hint: "Here you are.", you: "Hier, bitte schön.", youEn: "Here you are." }
      ] }
  ],

  projekte: [
    { title: "Projekt · Unser Kurs-Kochbuch", intro: "Make a class cookbook: everyone presents a favourite dish from their country, with the ingredients in German.",
      steps: [["Vorbereitung", ["Choose a dish (your Lieblingsessen). List the ingredients with articles and amounts.", "Find a photo or draw it."]], ["Durchführung", ["Write a recipe card: name of the dish, ingredients ([[Man braucht…]]), when people eat it.", "Build at least two compound nouns: [[Tomatensoße]], [[Reisgericht]]…"]], ["Präsentation", ["Present your dish: [[Mein Lieblingsessen ist… Man braucht… Wir essen es am Sonntag / zum Frühstück…]]", "Optional: cook it for an international buffet!"]]],
      phrases: ["Mein Lieblingsessen ist …", "Man braucht …", "Das schmeckt …", "In Nigeria isst man …"],
      model: { type: "card", style: "menu", caption: "📖 Amaka's recipe card · tap a line", title: "JOLLOF-REIS", sub: "aus Nigeria · für 4 Personen", rows: [["Reis", "400 g", "vierhundert Gramm Reis"], ["Tomaten", "4", "vier Tomaten"], ["Zwiebeln", "2", "zwei Zwiebeln"], ["Paprika", "1 rote", "eine rote Paprika"], ["Hähnchen", "500 g", "fünfhundert Gramm Hähnchen"], ["Gewürze", "Curry, Thymian, Chili", "Curry, Thymian und Chili"]], foot: "Das ist mein Lieblingsessen! 🍛" } }
  ],
  pruefung: {
    skill: "Lesen, Teil 3", title: "Goethe A1 reading part 3: signs and notices",
    about: "In <b>Lesen Teil 3</b> you read five short <b>signs or notices</b> (on doors, in shops, cafés, canteens) and decide if a statement is <b>richtig</b> or <b>falsch</b>. They use typical words: [[geöffnet]], [[geschlossen]], [[täglich]], [[außer]], [[nur]], [[ab]], [[bis]].",
    tips: ["Look for times and days: [[Mo–Fr]] = Monday to Friday, [[täglich]] = every day, [[außer Sonntag]] = except Sunday.", "Small words change everything: [[nur]], [[kein]], [[nicht]], [[auch]].", "You don't need every word; look for the key information."],
    docs: [{ type: "card", style: "chalk", caption: "🪧 A sign at the canteen", title: "KANTINE", sub: "Mo–Fr 11:30–14:00 · Sa/So geschlossen", rows: [["Heute", "Gemüselasagne 5,20 € · Fisch mit Reis 6,10 €"], ["Vegetarisch", "jeden Tag ein Gericht ohne Fleisch"], ["Kaffee und Kuchen", "nur bis 13:30 Uhr"]], foot: "Bitte Tabletts zurückbringen!" }],
    items: [
      { type: "tf", s: "Die Kantine ist am Samstag geöffnet.", ok: false, explain: "Sa/So geschlossen." },
      { type: "tf", s: "Es gibt jeden Tag ein vegetarisches Essen.", ok: true },
      { type: "tf", s: "Die Lasagne kostet mehr als der Fisch.", ok: false, explain: "Lasagne 5,20 €, Fisch 6,10 €." },
      { type: "tf", s: "Um 13:45 Uhr gibt es noch Kuchen.", ok: false, explain: "nur bis 13:30 Uhr" },
      { type: "tf", s: "Man kann um 12 Uhr in der Kantine essen.", ok: true }
    ]
  },
  spiel: {
    title: "Wort-Bausteine · compound chef",
    intro: "Which compound noun matches? Remember: the last word decides!",
    items: [
      { type: "mcq", q: "a cake for a birthday", options: ["der Geburtstagskuchen", "der Kuchengeburtstag", "die Geburtstagstorte only"], answer: 0 },
      { type: "mcq", q: "a salad made of fruit", options: ["der Obstsalat", "das Salatobst", "die Obstsalatin"], answer: 0 },
      { type: "mcq", q: "juice made of apples", options: ["der Apfelsaft", "der Saftapfel", "die Apfelsäfte (sing.)"], answer: 0 },
      { type: "mcq", q: "a sandwich with cheese", options: ["das Käsebrot", "der Brotkäse", "die Käsebrötin"], answer: 0 },
      { type: "mcq", q: "your favourite colour", options: ["die Lieblingsfarbe", "die Farbeliebling", "der Lieblingsfarbe"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "card", style: "menu", caption: "🍽️ A typical day of meals in Germany · tap a line", title: "ESSEN IN DEUTSCHLAND", sub: "a rough guide", rows: [
      ["Frühstück", "Brötchen, Butter, Marmelade, Käse, Wurst, Ei, Kaffee", "Zum Frühstück gibt es Brötchen mit Butter und Marmelade, Käse, Wurst, ein Ei und Kaffee."],
      ["Mittagessen", "warm: Fleisch oder Fisch, Kartoffeln, Gemüse", "Mittags essen viele Menschen warm."],
      ["Kaffee und Kuchen", "Sonntag, 15–16 Uhr", "Am Sonntagnachmittag gibt es oft Kaffee und Kuchen."],
      ["Abendbrot", "kalt: Brot, Käse, Wurst, Salat", "Am Abend essen viele Familien kalt: Brot mit Käse und Wurst."]
    ], foot: "Germany has hundreds of bread varieties 🥨" }
  ],
  culture: [
    { icon: "🥨", kind: "Landeskunde", t: "Brot", d: "Germany is proud of its bread culture: rye bread, wholegrain bread, pretzels (<b>Brezeln</b>), rolls (<b>Brötchen</b>, called <b>Semmeln</b> in Bavaria and Austria, <b>Weggli</b> in Switzerland). On Sundays, people queue at the bakery for fresh rolls." },
    { icon: "☕", kind: "Landeskunde", t: "Kaffee und Kuchen", d: "On Sunday afternoons, many families meet for coffee and cake: Apfelkuchen, Käsekuchen, Schwarzwälder Kirschtorte… In Austria, the <b>Kaffeehaus</b> tradition is even listed as cultural heritage." },
    { icon: "🌭", kind: "D-A-CH", t: "Currywurst, Schnitzel, Rösti", d: "Famous dishes: <b>Currywurst</b> (Berlin), <b>Wiener Schnitzel</b> (Austria), <b>Rösti</b> and <b>Fondue</b> (Switzerland), <b>Labskaus</b> (northern Germany)… And Germany has many vegetarians and vegans too." },
    { icon: "🍽️", kind: "Übrigens", t: "Table manners", d: "Wait until everyone has food and the host says <b>Guten Appetit!</b> Keep your hands on the table (not in your lap). When you raise your glass for <b>Prost!</b>, look the other person in the eye." },
    { icon: "🙃", kind: "Klischee?", t: "« Germans only eat sausages and sauerkraut. »", d: "Sausages are popular, but everyday food is very international: pasta, pizza, döner kebab (very popular!), Asian food… The most popular dish in workplace canteens has for years been spaghetti bolognese or currywurst, depending on the survey." }
  ],
  tips: [
    { icon: "🙋", t: "Danke = no thanks!", d: "If someone offers food and you just say [[Danke!]], they may understand ‘no’. Say [[Ja, bitte!]] or [[Ja, gern!]]" },
    { icon: "🧩", t: "Last word = boss", d: "In a compound, the last noun gives the article and the meaning: [[die Tomate]] + [[die Suppe]] → [[die Tomatensuppe]]." },
    { icon: "😋", t: "mag vs möchte", d: "mag = like (always); möchte = would like (now)." }
  ],
  mistakes: [
    ["Ich mage Pizza.", "Ich mag Pizza.", "ich mag"],
    ["Er magt Fisch.", "Er mag Fisch.", "er mag (no -t)"],
    ["Ich möchte ein Kaffee.", "Ich möchte einen Kaffee.", "der Kaffee → einen (Akk.)"],
    ["Ich mag ein Kaffee, bitte. (ordering)", "Ich möchte einen Kaffee, bitte.", "ordering → möchte"],
    ["Du esst viel.", "Du isst viel.", "essen: e → i"],
    ["die Apfelkuchen (one cake)", "der Apfelkuchen", "last word: der Kuchen"],
    ["Ich bin voll. (= full)", "Ich bin satt.", "satt"],
    ["Guten Appetit! — Danke, auch!", "Danke, gleichfalls!", "fixed reply"]
  ]
});
