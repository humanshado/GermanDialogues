// Lektion 4 · Was kostet der Stuhl? (Menschen A1, Modul 2, book pp. 27–30: Einkaufen, Möbel)
// Topic: shopping for furniture · asking for and saying prices · giving an opinion · offering help
// Grammar: definite article der, die, das · personal pronouns er, es, sie · numbers 100 – 1.000.000 · adjectives after sein
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l04", rubrique: 2, num: 4,
  title: "How much is the chair?",
  titleFr: "Was kostet der Stuhl?",
  pages: "Book pp. 27–30 · Einkaufen, Möbel",
  opener: { fr: "Der Tisch ist schön! Aber er ist zu teuer.", en: "The table is nice! But it's too expensive." },
  hero: { scene: "marche", staff: "Herr Pohl", people: { "Herr Pohl": "m4", "Amaka": "f4", "Jonas": "m5" } },
  situations: [
    ["🪑", "Möbel", "furniture with der, die, das: [[der Tisch]], [[die Lampe]], [[das Sofa]]"],
    ["💶", "Was kostet …?", "prices: [[Was kostet das Regal?]] — [[Neunundvierzig Euro.]]"],
    ["👍", "Wie findest du …?", "opinions: [[Ich finde den Schrank praktisch.]] · [[Er ist zu groß.]]"],
    ["🙋", "Kann ich helfen?", "offer help in a shop: [[Kann ich Ihnen helfen?]] · [[Ich suche einen Stuhl.]]"],
    ["🏠", "Die erste Wohnung", "buy furniture for a new flat, compare prices online and at the flea market"]
  ],
  goals: [
    "Name furniture with the right article: [[m:der Stuhl]], [[f:die Lampe]], [[n:das Bett]]",
    "Replace a noun with [[er]], [[es]] or [[sie]]: [[Der Tisch? Er kostet 80 Euro.]]",
    "Ask for and say prices: [[Was kostet …?]] · [[Wie viel kostet …?]] · [[Das kostet 129 Euro.]]",
    "Count from 100 to 1.000.000: [[hundertneunundzwanzig]], [[tausend]], [[eine Million]]",
    "Give your opinion: [[Wie findest du das Sofa?]] — [[Es ist bequem / zu teuer / super!]]",
    "Offer and ask for help in a shop: [[Kann ich Ihnen helfen?]] · [[Ich suche…]] · [[Nein, danke, ich schaue nur.]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "prices · opinions · offering help · shopping for furniture"],
    ["🧩", "Grammatik", "der, die, das · er, es, sie · numbers to 1.000.000"],
    ["🗂️", "Wortschatz", "furniture · rooms · adjectives (schön, teuer, bequem…)"],
    ["🔊", "Aussprache", "long and short vowels: Stuhl ↔ Bett"],
    ["⭐", "The phrase to learn first", "[[Was kostet der Stuhl? — Er kostet zwanzig Euro.]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "At the flea market", titleFr: "Auf dem Flohmarkt · Was kostet der Stuhl?",
      note: "Amaka and Jonas look for furniture for Amaka's new flat. Listen to how [[der Stuhl]] becomes [[er]], [[die Lampe]] becomes [[sie]].",
      scene: "marche", staff: "Herr Pohl", people: { "Herr Pohl": "m4", "Amaka": "f4", "Jonas": "m5" },
      lines: [
        ["Amaka", "Schau mal, Jonas, der Stuhl hier! Wie findest du ihn?", "Look, Jonas, this chair here! What do you think of it?"],
        ["Jonas", "Er ist schön. Und er ist alt, vielleicht 50 Jahre!", "It's nice. And it's old, maybe 50 years!"],
        ["Amaka", "Entschuldigung, was kostet der Stuhl?", "Excuse me, how much is the chair?"],
        ["Herr Pohl", "Der Stuhl? Er kostet fünfundzwanzig Euro.", "The chair? It's twenty-five euros."],
        ["Amaka", "Und die Lampe hier?", "And this lamp here?"],
        ["Herr Pohl", "Sie kostet nur zwölf Euro. Sie ist praktisch und sie funktioniert sehr gut.", "It's only twelve euros. It's practical and it works very well."],
        ["Jonas", "Zusammen dreißig Euro?", "Thirty euros for both?"],
        ["Herr Pohl", "Na gut, dreißig Euro. Weil Sie so nett sind!", "Oh, alright, thirty euros. Because you're so nice!"]
      ],
      glossary: [["der Flohmarkt", "the flea market"], ["Was kostet …?", "How much is …?"], ["Wie findest du ihn?", "What do you think of it? (der word)"], ["Na gut.", "Oh, alright."]]
    },
    {
      id: "d2", n: 2, title: "In the furniture store", titleFr: "Im Möbelhaus · Kann ich Ihnen helfen?",
      note: "Amaka is in a big furniture store. Listen to the shop assistant offering help, and to big numbers.",
      scene: "grandmagasin", staff: "Die Verkäuferin", people: { "Die Verkäuferin": "f5", "Amaka": "f4" },
      lines: [
        ["Die Verkäuferin", "Guten Tag! Kann ich Ihnen helfen?", "Hello! Can I help you?"],
        ["Amaka", "Ja, gern. Ich suche ein Bett und einen Schrank.", "Yes, please. I'm looking for a bed and a wardrobe."],
        ["Die Verkäuferin", "Das Bett hier ist neu im Angebot. Es ist sehr bequem.", "This bed is new in our range. It's very comfortable."],
        ["Amaka", "Und was kostet es?", "And how much is it?"],
        ["Die Verkäuferin", "Dreihundertneunundvierzig Euro.", "Three hundred and forty-nine euros."],
        ["Amaka", "Oh, das ist zu teuer für mich. Haben Sie auch ein Bett für hundertfünfzig?", "Oh, that's too expensive for me. Have you also got a bed for a hundred and fifty?"],
        ["Die Verkäuferin", "Hier, das Bett ‘Lund’: hundertneunundfünfzig Euro. Es ist klein, aber modern.", "Here, the ‘Lund’ bed: a hundred and fifty-nine euros. It's small, but modern."],
        ["Amaka", "Hm, das ist gut. Danke!", "Hm, that's good. Thanks!"]
      ],
      glossary: [["Kann ich Ihnen helfen?", "Can I help you?"], ["Ich suche …", "I'm looking for …"], ["bequem", "comfortable"], ["zu teuer", "too expensive"]]
    },
    {
      id: "d3", n: 3, title: "What do you think?", titleFr: "Bei Amaka · Wie findest du das Sofa?",
      note: "Yuki visits Amaka's new flat. Listen to opinions with [[finden]] and to the adjectives.",
      scene: "appartement", people: { "Yuki": "f2", "Amaka": "f4" },
      lines: [
        ["Yuki", "Wow, die Wohnung ist toll! Und hell!", "Wow, the flat is great! And bright!"],
        ["Amaka", "Danke! Wie findest du das Sofa? Es ist von meiner Nachbarin.", "Thanks! What do you think of the sofa? It's from my neighbour."],
        ["Yuki", "Ich finde es ein bisschen alt. Aber es ist bequem!", "I think it's a bit old. But it's comfortable!"],
        ["Amaka", "Und der Teppich? Er ist vom Flohmarkt.", "And the rug? It's from the flea market."],
        ["Yuki", "Super! Er ist sehr bunt. Was kostet er?", "Great! It's very colourful. How much was it?"],
        ["Amaka", "Nur fünfzehn Euro!", "Only fifteen euros!"],
        ["Yuki", "Wirklich? Das ist billig! Und die Lampe ist auch schön.", "Really? That's cheap! And the lamp is nice too."]
      ],
      glossary: [["Wie findest du …?", "What do you think of …?"], ["Ich finde es …", "I think it's …"], ["billig", "cheap"], ["bunt", "colourful"]]
    },
    {
      id: "d4", n: 4, title: "A flat in the paper", titleFr: "Am Telefon · Die Küche kostet 1.200 Euro",
      note: "Tomás phones his sister in Valencia about the kitchen in his new flat. Listen to the big numbers.",
      scene: "appartement", people: { "Tomás": "m1", "Lucía": "f8" }, phone: ["Tomás", "Lucía"],
      lines: [
        ["Lucía", "Und, Tomás? Wie ist die neue Wohnung?", "So, Tomás? How's the new flat?"],
        ["Tomás", "Sie ist groß, aber leider ohne Küche. In Deutschland ist das oft so!", "It's big, but unfortunately without a kitchen. That's often the case in Germany!"],
        ["Lucía", "Ohne Küche? Wirklich? Und eine Küche kostet viel, oder?", "Without a kitchen? Really? And a kitchen costs a lot, doesn't it?"],
        ["Tomás", "Ja. Eine neue Küche kostet zweitausend bis fünftausend Euro.", "Yes. A new kitchen costs two to five thousand euros."],
        ["Lucía", "Das ist ja teuer!", "That's really expensive!"],
        ["Tomás", "Aber mein Vormieter verkauft seine Küche. Sie kostet nur tausendzweihundert Euro.", "But my previous tenant is selling his kitchen. It's only one thousand two hundred euros."],
        ["Lucía", "Tausendzweihundert? Das geht!", "One thousand two hundred? That's OK!"]
      ],
      glossary: [["ohne Küche", "without a kitchen"], ["der Vormieter", "the previous tenant"], ["verkaufen", "to sell"], ["Das geht!", "That's OK!"]]
    },
    {
      id: "d5", n: 5, title: "Just looking", titleFr: "Im Geschäft · Ich schaue nur",
      note: "Emre is just looking around. Listen to how he politely refuses help.",
      scene: "grandmagasin", staff: "Der Verkäufer", people: { "Der Verkäufer": "m6", "Emre": "m3" },
      lines: [
        ["Der Verkäufer", "Hallo! Suchen Sie etwas Bestimmtes?", "Hello! Are you looking for something in particular?"],
        ["Emre", "Nein, danke. Ich schaue nur.", "No, thanks. I'm just looking."],
        ["Der Verkäufer", "Kein Problem. Die Regale sind heute im Angebot.", "No problem. The shelves are on offer today."],
        ["Emre", "Ach so? Was kostet das Regal hier?", "Oh really? How much is this shelf here?"],
        ["Der Verkäufer", "Neunundsiebzig Euro neunzig.", "Seventy-nine euros ninety."],
        ["Emre", "Hm, es ist schön, aber zu groß für mein Zimmer.", "Hm, it's nice, but too big for my room."]
      ],
      glossary: [["Ich schaue nur.", "I'm just looking."], ["im Angebot", "on offer"], ["das Regal", "the shelf"], ["zu groß", "too big"]]
    }
  ],

  vocab: [
    { t: "der Tisch", pl: "die Tische", g: "m", en: "the table", pic: "🪵", cat: "Möbel" },
    { t: "der Stuhl", pl: "die Stühle", g: "m", en: "the chair", pic: "🪑", cat: "Möbel" },
    { t: "der Schrank", pl: "die Schränke", g: "m", en: "the cupboard, wardrobe", pic: "🚪", cat: "Möbel" },
    { t: "der Sessel", pl: "die Sessel", g: "m", en: "the armchair", pic: "💺", cat: "Möbel" },
    { t: "der Teppich", pl: "die Teppiche", g: "m", en: "the rug, carpet", pic: "🟫", cat: "Möbel" },
    { t: "der Spiegel", pl: "die Spiegel", g: "m", en: "the mirror", pic: "🪞", cat: "Möbel" },
    { t: "die Lampe", pl: "die Lampen", g: "f", en: "the lamp", pic: "💡", cat: "Möbel" },
    { t: "die Kommode", pl: "die Kommoden", g: "f", en: "the chest of drawers", pic: "🗄️", cat: "Möbel" },
    { t: "die Küche", pl: "die Küchen", g: "f", en: "the kitchen", pic: "🍳", cat: "Möbel" },
    { t: "die Waschmaschine", pl: "die Waschmaschinen", g: "f", en: "the washing machine", pic: "🫧", cat: "Möbel" },
    { t: "das Bett", pl: "die Betten", g: "n", en: "the bed", pic: "🛏️", cat: "Möbel" },
    { t: "das Sofa", pl: "die Sofas", g: "n", en: "the sofa", pic: "🛋️", cat: "Möbel" },
    { t: "das Regal", pl: "die Regale", g: "n", en: "the shelf, bookcase", pic: "📚", cat: "Möbel" },
    { t: "das Bild", pl: "die Bilder", g: "n", en: "the picture", pic: "🖼️", cat: "Möbel" },
    { t: "die Möbel", g: "pl", en: "the furniture", pic: "🏠", cat: "Möbel" },
    { t: "die Wohnung", pl: "die Wohnungen", g: "f", en: "the flat, apartment", pic: "🏢", cat: "Einkaufen" },
    { t: "das Zimmer", pl: "die Zimmer", g: "n", en: "the room", pic: "🚪", cat: "Einkaufen" },
    { t: "der Flohmarkt", pl: "die Flohmärkte", g: "m", en: "the flea market", pic: "🧺", cat: "Einkaufen" },
    { t: "das Möbelhaus", pl: "die Möbelhäuser", g: "n", en: "the furniture store", pic: "🏬", cat: "Einkaufen" },
    { t: "der Preis", pl: "die Preise", g: "m", en: "the price", pic: "🏷️", cat: "Einkaufen" },
    { t: "der Euro", pl: "die Euro", g: "m", en: "the euro", pic: "💶", cat: "Einkaufen", note: "[[zehn Euro]] (no plural -s)" },
    { t: "der Cent", pl: "die Cent", g: "m", en: "the cent", pic: "🪙", cat: "Einkaufen" },
    { t: "das Angebot", pl: "die Angebote", g: "n", en: "the offer", pic: "🔖", cat: "Einkaufen" },
    { t: "kosten", en: "to cost", pic: "💰", cat: "Einkaufen" },
    { t: "suchen", en: "to look for", pic: "🔎", cat: "Einkaufen" },
    { t: "finden", en: "to find; to think of", pic: "💭", cat: "Einkaufen", note: "[[Ich finde den Tisch schön.]] · du find<b>e</b>st" },
    { t: "brauchen", en: "to need", pic: "🛒", cat: "Einkaufen" },
    { t: "schön", en: "beautiful, nice", pic: "😍", cat: "Adjektive" },
    { t: "hässlich", en: "ugly", pic: "🙈", cat: "Adjektive" },
    { t: "teuer", en: "expensive", pic: "💸", cat: "Adjektive" },
    { t: "billig", en: "cheap", pic: "🪙", cat: "Adjektive", note: "also [[günstig]] (good value)" },
    { t: "groß", en: "big, tall", pic: "🐘", cat: "Adjektive" },
    { t: "klein", en: "small", pic: "🐭", cat: "Adjektive" },
    { t: "neu", en: "new", pic: "✨", cat: "Adjektive" },
    { t: "alt", en: "old", pic: "🏺", cat: "Adjektive" },
    { t: "bequem", en: "comfortable", pic: "😌", cat: "Adjektive" },
    { t: "unbequem", en: "uncomfortable", pic: "😣", cat: "Adjektive" },
    { t: "praktisch", en: "practical", pic: "🧰", cat: "Adjektive" },
    { t: "modern", en: "modern", pic: "🆕", cat: "Adjektive" },
    { t: "hell", en: "bright, light", pic: "☀️", cat: "Adjektive" },
    { t: "dunkel", en: "dark", pic: "🌑", cat: "Adjektive" },
    { t: "toll", en: "great", pic: "🤩", cat: "Adjektive" },
    { t: "zu", en: "too (zu teuer)", pic: "⚠️", cat: "Adjektive" },
    { t: "hundert", en: "a hundred", pic: "💯", cat: "Zahlen" },
    { t: "tausend", en: "a thousand", pic: "🔢", cat: "Zahlen" },
    { t: "eine Million", en: "a million", pic: "💰", cat: "Zahlen" }
  ],

  grammar: [
    {
      id: "g-artikel",
      title: "Every noun has a gender: [[m:der]], [[f:die]], [[n:das]] · plural always [[pl:die]]",
      body: [
        "German has three genders: <b>maskulin</b> → [[m:der Tisch]], <b>feminin</b> → [[f:die Lampe]], <b>neutral</b> → [[n:das Bett]]. In the plural, every noun takes [[pl:die]]: [[pl:die Tische]], [[pl:die Lampen]], [[pl:die Betten]].",
        "Gender is mostly not logical (a table is masculine, a lamp feminine), so <b>always learn the noun with its article and plural</b>: der Tisch, die Tische.",
        "Some helpful hints: <b>-e</b> words are often feminine ([[die Lampe]], [[die Küche]]), all <b>-ung</b> words are feminine ([[die Wohnung]]), <b>-chen</b> words are neuter ([[das Mädchen]]). Nouns are always written with a capital letter."
      ],
      info: [
        { type: "gender", title: "🪑 Furniture in three genders · tap a word", cols: [
          { g: "m", badge: "der", head: "maskulin", items: [["der Tisch", "table"], ["der Stuhl", "chair"], ["der Schrank", "wardrobe"], ["der Sessel", "armchair"], ["der Teppich", "rug"]] },
          { g: "f", badge: "die", head: "feminin", items: [["die Lampe", "lamp"], ["die Kommode", "chest of drawers"], ["die Küche", "kitchen"], ["die Wohnung", "flat"]], note: "tip: -e, -ung → often die" },
          { g: "n", badge: "das", head: "neutral", items: [["das Bett", "bed"], ["das Sofa", "sofa"], ["das Regal", "shelf"], ["das Bild", "picture"]] },
          { g: "pl", badge: "die", head: "Plural", items: [["die Stühle", "chairs"], ["die Lampen", "lamps"], ["die Betten", "beds"], ["die Möbel", "furniture"]] }
        ] },
        { type: "floorplan", title: "🏠 Amaka's flat · tap the furniture, then play", plan: {
          rooms: [{ x: 10, y: 10, w: 200, h: 140, name: "Wohnzimmer", m2: 24, c: "#fff8ee" }, { x: 210, y: 10, w: 180, h: 140, name: "Schlafzimmer", m2: 16, c: "#eef6ff" }, { x: 10, y: 150, w: 200, h: 100, name: "Küche", m2: 10, c: "#f4fbe9" }, { x: 210, y: 150, w: 180, h: 100, name: "Bad", m2: 6, c: "#f0f0f6" }],
          doors: [[200, 60, 20, 30], [90, 140, 34, 20], [270, 140, 34, 20]], windows: [[40, 6, 60, 8], [260, 6, 60, 8], [40, 246, 60, 8]],
          items: [{ id: "sofa", x: 60, y: 60, pic: "🛋️", name: "das Sofa" }, { id: "lampe", x: 160, y: 40, pic: "💡", name: "die Lampe" }, { id: "teppich", x: 110, y: 100, pic: "🟫", name: "der Teppich" }, { id: "regal", x: 180, y: 115, pic: "📚", name: "das Regal" },
            { id: "bett", x: 300, y: 70, pic: "🛏️", name: "das Bett" }, { id: "schrank", x: 360, y: 120, pic: "🚪", name: "der Schrank" }, { id: "tisch", x: 70, y: 200, pic: "🪵", name: "der Tisch" }, { id: "stuhl", x: 120, y: 210, pic: "🪑", name: "der Stuhl" },
            { id: "spiegel", x: 300, y: 200, pic: "🪞", name: "der Spiegel" }, { id: "wasch", x: 340, y: 220, pic: "🫧", name: "die Waschmaschine" }] },
          quiz: [{ say: "Wo ist das Bett?", answer: "bett", en: "Where's the bed?" }, { say: "Er ist bunt und liegt auf dem Boden. Was ist das?", answer: "teppich", en: "It's colourful and lies on the floor." }, { say: "Sie ist hell. Was ist das?", answer: "lampe", en: "It's bright (die)." }, { say: "Es ist bequem. Man sitzt darauf. Was ist das?", answer: "sofa", en: "It's comfortable; you sit on it (das)." }, { say: "Er ist im Bad. Was ist das?", answer: "spiegel", en: "It's in the bathroom (der)." }, { say: "Wo ist der Stuhl?", answer: "stuhl" }],
          note: "The quiz uses <b>er</b>, <b>sie</b>, <b>es</b> as clues: <b>er</b> = a der-word, <b>sie</b> = a die-word, <b>es</b> = a das-word." }
      ],
      widget: {
        type: "sort", label: "der, die or das? Sort the furniture",
        cols: [{ k: "m", label: "der", color: "#2f6db5" }, { k: "f", label: "die", color: "#d0263d" }, { k: "n", label: "das", color: "#1f8a4c" }],
        items: [{ t: "Stuhl", k: "m", pic: "🪑" }, { t: "Lampe", k: "f", pic: "💡" }, { t: "Bett", k: "n", pic: "🛏️" }, { t: "Schrank", k: "m", pic: "🚪" }, { t: "Sofa", k: "n", pic: "🛋️" }, { t: "Küche", k: "f", pic: "🍳" }, { t: "Regal", k: "n", pic: "📚" }, { t: "Teppich", k: "m", pic: "🟫" }, { t: "Wohnung", k: "f", pic: "🏢" }]
      }
    },
    {
      id: "g-pronomen",
      title: "[[er]], [[es]], [[sie]] replace a noun: der → er, das → es, die → sie",
      body: [
        "For things, German uses the pronoun of the <b>grammatical gender</b>: [[Der Tisch ist schön. Er ist neu.]] · [[Das Bett ist bequem. Es kostet 159 Euro.]] · [[Die Lampe ist praktisch. Sie kostet 12 Euro.]]",
        "Plural: [[sie]]: [[Die Stühle sind alt. Sie kosten 20 Euro.]]",
        "So English ‘it’ can be [[er]], [[es]] or [[sie]]! The last letter helps: de<b>r</b> → e<b>r</b>, da<b>s</b> → e<b>s</b>, di<b>e</b> → si<b>e</b>."
      ],
      info: { type: "merge", title: "🔁 Article → pronoun", rows: [
        { a: "Der Stuhl", b: "?", r: "Er kostet 25 Euro.", g: "m", ex: "Der Stuhl? Er kostet fünfundzwanzig Euro.", en: "The chair? It costs €25." },
        { a: "Das Sofa", b: "?", r: "Es ist bequem.", g: "n", ex: "Das Sofa? Es ist bequem.", en: "The sofa? It's comfortable." },
        { a: "Die Lampe", b: "?", r: "Sie ist hell.", g: "f", ex: "Die Lampe? Sie ist hell.", en: "The lamp? It's bright." },
        { a: "Die Stühle", b: "?", r: "Sie sind alt.", g: "pl", ex: "Die Stühle? Sie sind alt.", en: "The chairs? They're old." }
      ], note: "de<b>r</b> → e<b>r</b> · da<b>s</b> → e<b>s</b> · di<b>e</b> → si<b>e</b>" },
      widget: {
        type: "combo", label: "Answer with er, es or sie · pick a thing and a comment",
        rows: [{ k: "tisch", label: "🪵 der Tisch" }, { k: "sofa", label: "🛋️ das Sofa" }, { k: "lampe", label: "💡 die Lampe" }, { k: "stuehle", label: "🪑 die Stühle" }],
        cols: [{ k: "preis", label: "💶 price" }, { k: "schoen", label: "😍 nice" }, { k: "teuer", label: "💸 too expensive" }],
        out: {
          "tisch|preis": ["Er kostet achtzig Euro.", "It costs €80.", "der → er"], "tisch|schoen": ["Er ist schön.", "It's nice."], "tisch|teuer": ["Er ist zu teuer.", "It's too expensive."],
          "sofa|preis": ["Es kostet dreihundert Euro.", "It costs €300.", "das → es"], "sofa|schoen": ["Es ist schön.", "It's nice."], "sofa|teuer": ["Es ist zu teuer.", "It's too expensive."],
          "lampe|preis": ["Sie kostet zwölf Euro.", "It costs €12.", "die → sie"], "lampe|schoen": ["Sie ist schön.", "It's nice."], "lampe|teuer": ["Sie ist zu teuer.", "It's too expensive."],
          "stuehle|preis": ["Sie kosten zwanzig Euro.", "They cost €20.", "plural → sie + -en"], "stuehle|schoen": ["Sie sind schön.", "They're nice.", "plural: sind"], "stuehle|teuer": ["Sie sind zu teuer.", "They're too expensive."]
        }
      }
    },
    {
      id: "g-zahlen",
      title: "Big numbers: [[hundert]], [[tausend]], [[eine Million]] · and prices",
      body: [
        "Hundreds: [[(ein)hundert]], [[zweihundert]], [[dreihundertneunundvierzig]] (349). Thousands: [[(ein)tausend]], [[zweitausend]]. The whole number is one long word up to 999.999: [[tausendzweihundert]] (1.200).",
        "Written numbers: Germans use a <b>dot</b> for thousands and a <b>comma</b> for decimals: 1.200 = one thousand two hundred · 79,90 € = seventy-nine euros ninety.",
        "Prices: [[79,90 €]] → [[neunundsiebzig Euro neunzig]]. [[Euro]] and [[Cent]] have no plural ending: [[zehn Euro]]. Ask: [[Was kostet …?]] or [[Wie viel kostet …?]]"
      ],
      info: { type: "numbers", title: "🔢 Big numbers · tap", list: [100, 101, 120, 199, 349, 500, 999, 1000, 1200, 2026, 10000, 15500, 100000, 1000000], hl: [101, 1200, 2026], math: { 349: "3·100 + 9 + 40", 1200: "1000 + 200", 2026: "2000 + 6 + 20" } },
      widget: { type: "prices", label: "Preise · hear it, read it, write it", prices: [0.99, 1.5, 4.95, 12, 25, 29.9, 49, 79.9, 129, 159, 349, 1200] }
    },
    {
      id: "g-finden",
      title: "Opinions: [[Wie findest du …?]] · adjectives after [[sein]] · [[zu]]",
      body: [
        "Ask: [[Wie findest du den Tisch / die Lampe / das Sofa?]] (careful: [[der Tisch]] → [[den Tisch]] after finden, Akkusativ, Lektion 6).",
        "Answer: [[Ich finde ihn / sie / es schön.]] or simply [[Er / Sie / Es ist schön.]] After [[sein]], the adjective has <b>no ending</b>: [[Das Sofa ist bequem.]]",
        "Make it stronger or weaker: [[sehr schön]] · [[ziemlich teuer]] · [[ein bisschen alt]] · [[zu groß]] (= more than you want, a problem!). [[finden]] has an extra e: [[du findest]], [[er findet]]."
      ],
      info: [
        { type: "compare", title: "👍👎 Opposites", cols: [
          { head: "👍", color: "#1f8a4c", lines: [["schön", "nice"], ["billig", "cheap"], ["bequem", "comfortable"], ["neu", "new"], ["hell", "bright"], ["groß", "big"]] },
          { head: "👎", color: "#d0263d", lines: [["hässlich", "ugly"], ["teuer", "expensive"], ["unbequem", "uncomfortable"], ["alt", "old"], ["dunkel", "dark"], ["klein", "small"]] }
        ], note: "<b>un-</b> makes an opposite: bequem → [[unbequem]], praktisch → [[unpraktisch]]." },
        { type: "scale", title: "💶 How expensive?", colors: ["#1f8a4c", "#d0263d"], items: [
          { v: 6, fr: "sehr billig", en: "very cheap", pic: "🪙" }, { v: 30, fr: "günstig", en: "good value", pic: "👌" }, { v: 55, fr: "ein bisschen teuer", en: "a bit expensive", pic: "🤔" }, { v: 78, fr: "teuer", en: "expensive", pic: "💸" }, { v: 96, fr: "zu teuer!", en: "too expensive!", pic: "😱" }
        ], ends: ["€", "€€€€"] }
      ],
      widget: {
        type: "combo", label: "Give your opinion · pick a thing and an opinion",
        rows: [{ k: "stuhl", label: "🪑 der Stuhl (25 €)" }, { k: "bett", label: "🛏️ das Bett (349 €)" }, { k: "lampe", label: "💡 die Lampe (12 €)" }],
        cols: [{ k: "pos", label: "👍 positive" }, { k: "neg", label: "👎 negative" }, { k: "zu", label: "⚠️ too …" }],
        out: {
          "stuhl|pos": ["Ich finde den Stuhl schön. Er ist sehr bequem.", "I think the chair is nice. It's very comfortable.", "der → den after finden"], "stuhl|neg": ["Ich finde ihn hässlich.", "I think it's ugly.", "ihn = it (der word, after finden)"], "stuhl|zu": ["Er ist zu alt.", "It's too old."],
          "bett|pos": ["Ich finde das Bett toll. Es ist modern.", "I think the bed is great. It's modern."], "bett|neg": ["Ich finde es unbequem.", "I think it's uncomfortable."], "bett|zu": ["Es ist zu teuer.", "It's too expensive."],
          "lampe|pos": ["Ich finde die Lampe praktisch.", "I think the lamp is practical."], "lampe|neg": ["Ich finde sie ein bisschen dunkel.", "I think it's a bit dark."], "lampe|zu": ["Sie ist zu klein.", "It's too small."]
        }
      }
    }
  ],

  expressions: [
    { fn: "Nach dem Preis fragen", fnEn: "prices", icon: "💶", items: [
      ["Was kostet der Stuhl?", "How much is the chair?", "std", true],
      ["Wie viel kosten die Stühle?", "How much are the chairs?", "std", true],
      ["Er kostet fünfundzwanzig Euro.", "It costs €25.", "std", true],
      ["Das ist (zu) teuer. · Das ist billig / günstig.", "That's (too) expensive. · That's cheap / good value.", "std", true],
      ["Zusammen dreißig Euro?", "Thirty euros for both?", "ugs"]
    ] },
    { fn: "Etwas bewerten", fnEn: "opinions", icon: "👍", items: [
      ["Wie findest du das Sofa?", "What do you think of the sofa?", "du", true],
      ["Wie finden Sie den Tisch?", "What do you think of the table?", "sie"],
      ["Ich finde es schön / praktisch / bequem.", "I think it's nice / practical / comfortable.", "std", true],
      ["Er ist zu groß / zu alt.", "It's too big / too old.", "std"],
      ["Super! · Toll! · Na ja …", "Great! · Brilliant! · Well …", "ugs"]
    ] },
    { fn: "Hilfe anbieten und annehmen", fnEn: "in a shop", icon: "🙋", items: [
      ["Kann ich Ihnen helfen?", "Can I help you?", "sie", true],
      ["Suchen Sie etwas Bestimmtes?", "Are you looking for something in particular?", "sie"],
      ["Ja, gern. Ich suche einen Schrank.", "Yes, please. I'm looking for a wardrobe.", "std", true],
      ["Nein, danke. Ich schaue nur.", "No, thanks. I'm just looking.", "std", true]
    ] }
  ],
  flow: { type: "flow", title: "🗺️ Conversation map · at the flea market", lanes: ["Kundin", "Verkäufer"], av: ["f4", "m4"], steps: [
    { s: 0, fr: "Entschuldigung, was kostet die Lampe?", en: "Excuse me, how much is the lamp?" },
    { s: 1, fr: "Sie kostet fünfzehn Euro.", en: "It's fifteen euros." },
    { s: 0, fr: "Fünfzehn? Das ist zu teuer. Zehn Euro?", en: "Fifteen? That's too expensive. Ten euros?" },
    { s: 1, fr: "Zwölf Euro. Okay?", en: "Twelve euros. OK?", alt: ["Na gut, zehn Euro."] },
    { s: 0, fr: "Okay, ich nehme sie!", en: "OK, I'll take it!" }
  ] },

  sounds: {
    intro: "German vowels can be <b>long</b> or <b>short</b>, and it changes the meaning. A vowel is usually <b>long</b> before one consonant or an <b>h</b> ([[Stuhl]], [[Sofa]]) and <b>short</b> before two consonants ([[Bett]], [[Tisch]]).",
    letters: [
      { l: "a · e · i · o · u (lang)", name: "long vowels", tip: "Hold the vowel: before one consonant ([[das Sofa]], [[das Regal]], [[der Name]]) or before h ([[der Stuhl]], [[ihn]]). Double vowels are long too: [[der Tee]].", ex: ["der Stuhl", "das Sofa", "das Regal", "der Name"] },
      { l: "a · e · i · o · u (kurz)", name: "short vowels", tip: "Quick and crisp, before a double consonant: [[das Bett]], [[der Tisch]], [[der Schrank]], [[die Lampe]], [[hell]].", ex: ["das Bett", "der Tisch", "die Lampe", "hell"] }
    ],
    pairs: [
      { a: ["den", "the (Akk.)"], b: ["denn", "because"], note: "long e / short e" },
      { a: ["die Miete", "the rent"], b: ["die Mitte", "the middle"], note: "long i / short i" },
      { a: ["der Staat", "the state"], b: ["die Stadt", "the town"], note: "long a / short a" },
      { a: ["ihn", "him / it"], b: ["in", "in"], note: "long i / short i" },
      { a: ["fünfzehn Euro", "€15"], b: ["fünfzig Euro", "€50"], note: "-zehn / -zig" },
      { a: ["der Stuhl", "the chair"], b: ["die Stühle", "the chairs"], note: "u / ü" }
    ]
  },
  classify: {
    label: "👂 er, sie oder es?", q: "Listen to the noun. Which pronoun replaces it?",
    options: ["er (der)", "sie (die)", "es (das)"],
    items: [
      { say: "der Schrank", a: 0 }, { say: "die Lampe", a: 1 }, { say: "das Regal", a: 2 }, { say: "der Teppich", a: 0 }, { say: "die Kommode", a: 1 },
      { say: "das Bett", a: 2 }, { say: "der Spiegel", a: 0 }, { say: "die Küche", a: 1 }, { say: "das Bild", a: 2 }
    ]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Der Stuhl kostet fünfundzwanzig Euro.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Amaka bezahlt für den Stuhl und die Lampe …", options: ["30 Euro", "37 Euro", "25 Euro"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Das erste Bett ist zu teuer für Amaka.", ok: true },
    { type: "mcq", tag: "Dialog 2", q: "Das Bett ‘Lund’ kostet …", options: ["159 €", "349 €", "150 €"], answer: 0 },
    { type: "tf", tag: "Dialog 3", s: "Der Teppich kostet fünfzig Euro.", ok: false, explain: "Nur fünfzehn Euro." },
    { type: "tf", tag: "Dialog 4", s: "Tomás' Wohnung hat keine Küche.", ok: true },
    { type: "mcq", tag: "Dialog 5", q: "Emre findet das Regal …", options: ["zu groß", "zu teuer", "hässlich"], answer: 0 },
    { type: "fill", tag: "der / die / das", sentence: "___ Sofa ist bequem.", options: ["Das", "Der", "Die"], answer: 0 },
    { type: "fill", tag: "der / die / das", sentence: "___ Lampe ist hell.", options: ["Die", "Der", "Das"], answer: 0 },
    { type: "fill", tag: "der / die / das", sentence: "___ Schrank ist zu groß.", options: ["Der", "Die", "Das"], answer: 0 },
    { type: "fill", tag: "der / die / das", sentence: "___ Stühle sind alt.", options: ["Die", "Der", "Das"], answer: 0, explain: "Plural → always die." },
    { type: "fill", tag: "er / es / sie", sentence: "Der Teppich? ___ kostet 15 Euro.", options: ["Er", "Es", "Sie"], answer: 0 },
    { type: "fill", tag: "er / es / sie", sentence: "Das Regal? ___ ist praktisch.", options: ["Es", "Er", "Sie"], answer: 0 },
    { type: "fill", tag: "er / es / sie", sentence: "Die Kommode? ___ ist sehr schön.", options: ["Sie", "Er", "Es"], answer: 0 },
    { type: "fill", tag: "er / es / sie", sentence: "Die Betten? ___ kosten 200 Euro.", options: ["Sie", "Es", "Er"], answer: 0 },
    { type: "fill", tag: "finden", sentence: "Wie ___ du die Wohnung?", options: ["findest", "findst", "finden"], answer: 0 },
    { type: "type", tag: "Plural", q: "Plural: der Stuhl → die …", answers: ["Stühle", "die Stühle"] },
    { type: "type", tag: "Plural", q: "Plural: das Bett → die …", answers: ["Betten", "die Betten"] },
    { type: "mcq", tag: "Zahlen", q: "« dreihundertneunundvierzig » = ?", options: ["349", "394", "943"], answer: 0 },
    { type: "mcq", tag: "Zahlen", q: "1.200 € = ?", options: ["tausendzweihundert Euro", "eins Komma zwei Euro", "zwölfhundert Euro, the only way"], answer: 0, explain: "Zwölfhundert is also heard, but tausendzweihundert is standard." },
    { type: "listen", tag: "Preise", q: "How much is it?", say: "Neunundsiebzig Euro neunzig.", options: ["79,90 €", "97,90 €", "79,19 €"], answer: 0 },
    { type: "listen", tag: "Preise", q: "How much is it?", say: "Das kostet hundertneunundfünfzig Euro.", options: ["159 €", "195 €", "1.059 €"], answer: 0 },
    { type: "mcq", tag: "Gegenteil", q: "Das Gegenteil von « teuer » ist …", options: ["billig", "hässlich", "klein"], answer: 0 },
    { type: "mcq", tag: "Gegenteil", q: "Das Gegenteil von « hell » ist …", options: ["dunkel", "neu", "bequem"], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Kann ich Ihnen helfen?", options: ["Ja, gern. Ich suche ein Sofa.", "Er kostet 20 Euro.", "Ich finde es hässlich."], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Wie findest du den Sessel?", options: ["Ich finde ihn sehr bequem.", "Er kostet sehr bequem.", "Ja, gern."], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Suchen Sie etwas Bestimmtes?", options: ["Nein, danke. Ich schaue nur.", "Ja, das ist billig.", "Sie ist schön."], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "How much is the shelf?", words: ["Was", "kostet", "das", "Regal?"] },
    { type: "order", tag: "Bilden Sie den Satz", en: "The bed is too expensive for me.", words: ["Das", "Bett", "ist", "zu", "teuer", "für", "mich."] },
    { type: "mcq", tag: "Wortschatz", q: "Was passt nicht?", options: ["der Flohmarkt", "der Tisch", "das Sofa", "der Schrank"], answer: 0, explain: "der Flohmarkt is a place, not furniture." }
  ],

  roleplays: [
    { title: "🧺 Auf dem Flohmarkt", brief: "You're at a flea market and want a mirror. Ask the price and bargain a little.", memo: ["Was kostet…?", "Das ist zu teuer.", "… Euro?", "Ich nehme ihn / sie / es."], partner: "m4", you: "f2",
      turns: [
        { them: "Guten Tag! Suchen Sie etwas?", themEn: "Hello! Are you looking for something?", hint: "Ask how much the mirror (der Spiegel) costs.", you: "Ja. Was kostet der Spiegel?", youEn: "Yes. How much is the mirror?" },
        { them: "Er kostet vierzig Euro. Er ist sehr alt!", themEn: "It's forty euros. It's very old!", hint: "Too expensive. Offer 25 euros.", you: "Das ist zu teuer. Fünfundzwanzig Euro?", youEn: "That's too expensive. Twenty-five euros?" },
        { them: "Hm … dreißig Euro. Okay?", themEn: "Hm … thirty euros. OK?", hint: "Accept: you'll take it.", you: "Okay, dreißig Euro. Ich nehme ihn!", youEn: "OK, thirty euros. I'll take it!" }
      ] },
    { title: "🏬 Im Möbelhaus", brief: "A shop assistant offers help. You need a sofa, but not too expensive.", memo: ["Ich suche…", "Was kostet es?", "Ich finde es…", "Haben Sie auch…?"], partner: "f5", you: "m1",
      turns: [
        { them: "Kann ich Ihnen helfen?", themEn: "Can I help you?", hint: "Yes please: you're looking for a sofa.", you: "Ja, gern. Ich suche ein Sofa.", youEn: "Yes, please. I'm looking for a sofa." },
        { them: "Wie finden Sie das Sofa hier? Es ist sehr modern.", themEn: "What do you think of this sofa? It's very modern.", hint: "It's nice. Ask the price.", you: "Es ist schön. Was kostet es?", youEn: "It's nice. How much is it?" },
        { them: "Achthundertneunzig Euro.", themEn: "Eight hundred and ninety euros.", hint: "Too expensive! Ask if they have one for about 400.", you: "Oh, das ist zu teuer. Haben Sie auch ein Sofa für vierhundert Euro?", youEn: "Oh, that's too expensive. Have you got a sofa for 400 euros too?" }
      ] },
    { title: "🛋️ Bei Freunden · Wie findest du …?", brief: "A friend shows you her new flat and asks your opinion. Be honest but kind.", memo: ["Ich finde ihn / sie / es…", "Er / Sie / Es ist…", "sehr / ein bisschen / zu…"], partner: "f4", you: "f1",
      turns: [
        { them: "Wie findest du die Wohnung?", themEn: "What do you think of the flat?", hint: "Great and bright.", you: "Toll! Sie ist sehr hell.", youEn: "Great! It's very bright." },
        { them: "Und der Teppich?", themEn: "And the rug?", hint: "It's colourful, nice.", you: "Er ist bunt. Ich finde ihn schön.", youEn: "It's colourful. I think it's nice." },
        { them: "Und das Sofa?", themEn: "And the sofa?", hint: "A bit old, but comfortable.", you: "Es ist ein bisschen alt, aber bequem.", youEn: "It's a bit old, but comfortable." }
      ] }
  ],

  projekte: [
    { title: "Projekt · Meine Traumwohnung für 2.000 Euro", intro: "You have exactly 2.000 euros to furnish an empty flat. Choose furniture (from a furniture store website, a flea market or a classifieds site) and present your shopping list.",
      steps: [["Vorbereitung", ["List what you need: Bett, Schrank, Tisch, Stühle, Sofa, Lampe…", "Find prices online or invent them. Write each item with its article."]], ["Durchführung", ["Make a shopping list with prices, then add them up. Is it under 2.000 €?", "Write one opinion for each item: [[Das Sofa ist bequem.]]"]], ["Präsentation", ["Present your flat: [[Das Bett kostet… Es ist…]]", "The class votes: whose flat is the nicest? whose is the cheapest?"]]],
      phrases: ["Ich brauche …", "Der / Die / Das … kostet …", "Er / Sie / Es ist …", "Zusammen kostet das …"],
      model: { type: "card", style: "receipt", caption: "🧾 Amaka's shopping list · tap a line", title: "MEINE WOHNUNG", sub: "Budget: 2.000 €", rows: [["das Bett ‘Lund’", "159,00 €", "das Bett: hundertneunundfünfzig Euro"], ["der Schrank", "249,00 €", "der Schrank: zweihundertneunundvierzig Euro"], ["der Stuhl (Flohmarkt)", "25,00 €", "der Stuhl: fünfundzwanzig Euro"], ["die Lampe (Flohmarkt)", "5,00 €", "die Lampe: fünf Euro"], ["der Teppich", "15,00 €", "der Teppich: fünfzehn Euro"], ["die Küche (Vormieter)", "1.200,00 €", "die Küche: tausendzweihundert Euro"], ["Zusammen", "1.653,00 €", "Zusammen: tausendsechshundertdreiundfünfzig Euro"]], foot: "Rest: 347 € 🎉" } }
  ],
  pruefung: {
    skill: "Hören, Teil 1", title: "Goethe A1 listening part 1: short everyday dialogues",
    about: "In <b>Hören Teil 1</b> you hear six short everyday conversations (in a shop, at the station, on the phone…) and choose <b>a, b or c</b>: often a <b>price</b>, a <b>time</b>, a <b>number</b> or a <b>place</b>. You hear each text <b>twice</b>.",
    tips: ["Read the question and the three options <b>before</b> you listen.", "All three numbers are often mentioned! Listen for the final, correct one (e.g. after a discount).", "Remember: 21–99 backwards. Write the digits as you hear them.", "Second listening: check, don't change your answer without a reason."],
    items: [
      { type: "listen", q: "Was kostet der Sessel jetzt?", say: "Der Sessel kostet normalerweise hundertzwanzig Euro. Aber heute ist er im Angebot: nur neunzig Euro.", options: ["90 €", "120 €", "19 €"], answer: 0 },
      { type: "listen", q: "Was sucht die Frau?", say: "Guten Tag, ich suche eine Lampe für mein Schlafzimmer. Haben Sie auch kleine Lampen?", options: ["eine Lampe", "ein Bett", "einen Schrank"], answer: 0 },
      { type: "listen", q: "Wie viel bezahlt der Mann?", say: "Die drei Stühle kosten zusammen fünfundsiebzig Euro. Und der Tisch kostet sechzig. Zusammen hundertfünfunddreißig Euro, bitte.", options: ["135 €", "75 €", "60 €"], answer: 0 },
      { type: "listen", q: "Wie findet die Frau das Sofa?", say: "Das Sofa ist schön, aber es ist zu groß für meine Wohnung.", options: ["zu groß", "zu teuer", "unbequem"], answer: 0 },
      { type: "listen", q: "Wo ist das Regal?", say: "Die Regale finden Sie im ersten Stock, gleich neben den Betten.", options: ["im ersten Stock", "im Erdgeschoss", "im Keller"], answer: 0 }
    ]
  },
  spiel: {
    title: "Der, die oder das? · speed round",
    intro: "Quick! Choose the article. Tip: -e and -ung words are often die.",
    items: [
      { type: "mcq", q: "… Spiegel", options: ["der", "die", "das"], answer: 0, keepOrder: true },
      { type: "mcq", q: "… Wohnung", options: ["der", "die", "das"], answer: 1, keepOrder: true },
      { type: "mcq", q: "… Regal", options: ["der", "die", "das"], answer: 2, keepOrder: true },
      { type: "mcq", q: "… Kommode", options: ["der", "die", "das"], answer: 1, keepOrder: true },
      { type: "mcq", q: "… Teppich", options: ["der", "die", "das"], answer: 0, keepOrder: true },
      { type: "mcq", q: "… Bild", options: ["der", "die", "das"], answer: 2, keepOrder: true },
      { type: "mcq", q: "… Waschmaschine", options: ["der", "die", "das"], answer: 1, keepOrder: true },
      { type: "mcq", q: "… Sofa", options: ["der", "die", "das"], answer: 2, keepOrder: true }
    ]
  },

  cultureInfo: [
    { type: "card", style: "board", caption: "🧺 A night flea market · tap a line", title: "NACHTFLOHMARKT", sub: "Samstag · 18 bis 24 Uhr · in a big market hall", rows: [
      ["Was?", "Möbel, Lampen, Bücher, Kleidung, Platten", "Es gibt Möbel, Lampen, Bücher, Kleidung und Schallplatten."], ["Wann?", "abends, im Licht von Lampions", "Der Markt ist abends."], ["Eintritt", "3 Euro, Kinder frei", "Der Eintritt kostet drei Euro."], ["Tipp", "Handeln ist erlaubt!", "Handeln ist erlaubt!"]
    ], foot: "Night flea markets are popular in many German cities." }
  ],
  culture: [
    { icon: "🍳", kind: "Landeskunde", t: "Flats without kitchens", d: "In Germany, rented flats are often let <b>without a fitted kitchen</b> (ohne Einbauküche). Tenants bring their own kitchen when they move, or buy it from the previous tenant (<b>Vormieter</b>)." },
    { icon: "🧺", kind: "Landeskunde", t: "Flohmarkt", d: "Flea markets are a weekend tradition: in parks, car parks and market halls. Bargaining (<b>handeln</b>) is normal: [[Geht das auch für zehn Euro?]]" },
    { icon: "🔢", kind: "Sprache", t: "1.200,50 €", d: "Germans write <b>1.200,50</b> where English writes 1,200.50: dot for thousands, comma for decimals. On price tags you'll often see <b>9,99 €</b> or <b>9,– €</b>." },
    { icon: "♻️", kind: "D-A-CH", t: "Sperrmüll and Zu verschenken", d: "Old furniture is collected as <b>Sperrmüll</b> (bulky waste) on fixed days. Often people put things on the pavement with a sign <b>Zu verschenken</b> (free to take)." },
    { icon: "🙃", kind: "Klischee?", t: "« Everyone buys their furniture at the same Swedish store. »", d: "It's very popular, but second-hand furniture, online classifieds and flea markets are just as common, especially for students." }
  ],
  tips: [
    { icon: "🧠", t: "Learn the article with the noun", d: "Write nouns in colour: <span class='g-m'>blue der</span>, <span class='g-f'>red die</span>, <span class='g-n'>green das</span>. Your memory keeps the colour!" },
    { icon: "🔁", t: "der → er, das → es, die → sie", d: "Look at the last letter of the article." },
    { icon: "💶", t: "Euro has no -s", d: "[[zwanzig Euro]], [[fünfzig Cent]]." }
  ],
  mistakes: [
    ["Der Lampe ist schön.", "Die Lampe ist schön.", "die Lampe"],
    ["Das Tisch kostet 80 Euro.", "Der Tisch kostet 80 Euro.", "der Tisch"],
    ["Der Stuhl? Es kostet 25 Euro.", "Der Stuhl? Er kostet 25 Euro.", "der → er"],
    ["Die Stühle kostet 50 Euro.", "Die Stühle kosten 50 Euro.", "plural verb"],
    ["Das kostet zwanzig Euros.", "Das kostet zwanzig Euro.", "no plural -s"],
    ["Wie findst du das?", "Wie findest du das?", "find-e-st"],
    ["tisch", "der Tisch", "capital letter + article"],
    ["Das Bett ist bequemes.", "Das Bett ist bequem.", "no ending after sein"]
  ]
});
