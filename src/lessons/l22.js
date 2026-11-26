// Lektion 22 · Die Jacke ist schöner! (Menschen A1, Modul 8, book pp. 123–126: Kleidung)
// Topic: clothes · shopping for clothes · rating clothes · intensifying statements · forum posts
// Grammar: comparative and superlative (schön – schöner – am schönsten) · comparisons with als and wie
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l22", rubrique: 8, num: 22,
  title: "The jacket is nicer!",
  titleFr: "Die Jacke ist schöner!",
  pages: "Book pp. 123–126 · Kleidung",
  opener: { fr: "Welche Jacke findest du besser? — Die blaue ist schöner als die schwarze, aber die grüne ist am schönsten!", en: "Which jacket do you think is better? — The blue one is nicer than the black one, but the green one is the nicest!" },
  hero: { scene: "vetements", staff: "Verkäuferin", people: { "Verkäuferin": "f7", "Lisa": "f1", "Yuki": "f2" } },
  situations: [
    ["👗", "Kleidung", "clothes: [[die Hose]], [[das Kleid]], [[der Rock]], [[das Hemd]], [[die Jacke]], [[der Mantel]], [[die Schuhe]]…"],
    ["🛍️", "Im Geschäft", "shopping: [[Kann ich das anprobieren?]] · [[Haben Sie das eine Nummer größer?]] · [[Ich nehme es.]]"],
    ["⭐", "Bewerten", "rating: [[Das steht dir gut!]] · [[Die Farbe passt zu dir.]] · [[Die Hose ist zu eng.]]"],
    ["📈", "Vergleichen", "comparing: [[schöner als]] · [[so teuer wie]] · [[am billigsten]]"],
    ["💥", "Verstärken", "intensifying: [[total]], [[echt]], [[wirklich]], [[super]], [[ganz]]"]
  ],
  goals: [
    "Name clothes with their articles and plurals, and talk about colours and sizes",
    "Shop for clothes: ask for sizes, try things on, decide: [[Ich hätte gern …]] · [[Die Umkleide ist da hinten.]]",
    "Say what suits someone: [[Das steht dir!]] · [[Die Farbe passt (nicht) zu dir.]]",
    "Compare things: [[schön]] → [[schöner]] → [[am schönsten]] · irregular [[gut – besser – am besten]], [[gern – lieber – am liebsten]], [[viel – mehr – am meisten]]",
    "Use [[als]] (different) and [[so … wie]] (equal): [[Die Jacke ist teurer als der Mantel.]] · [[Sie ist so groß wie ich.]]",
    "Make statements stronger: [[total schön]], [[echt teuer]], [[wirklich super]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "shopping for clothes · rating clothes · comparing · intensifying"],
    ["🧩", "Grammatik", "Komparativ und Superlativ · als / wie · gut – besser – am besten"],
    ["🗂️", "Wortschatz", "clothes · accessories · colours · sizes"],
    ["🔊", "Aussprache", "umlaut in comparatives: alt → älter, groß → größer · the -st of am schönsten"],
    ["⭐", "The phrase to learn first", "[[Die Jacke steht dir super! Sie ist schöner als die andere.]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "Which jacket?", titleFr: "Im Kleidungsgeschäft · Welche Jacke ist schöner?",
      note: "Lisa needs a new jacket for autumn; Yuki helps her decide. Listen to comparatives: [[schöner]], [[wärmer]], [[teurer]] + [[als]].",
      scene: "vetements", people: { "Lisa": "f1", "Yuki": "f2" },
      lines: [
        ["Lisa", "Yuki, welche Jacke findest du besser: die blaue oder die schwarze?", "Yuki, which jacket do you think is better: the blue one or the black one?"],
        ["Yuki", "Die blaue ist schöner. Die Farbe passt total gut zu deinen Haaren.", "The blue one's nicer. The colour really goes with your hair."],
        ["Lisa", "Aber die schwarze ist wärmer. Und sie ist praktischer.", "But the black one is warmer. And it's more practical."],
        ["Yuki", "Und was kosten sie?", "And how much are they?"],
        ["Lisa", "Die blaue kostet neunundachtzig Euro, die schwarze hundertzwanzig. Sie ist viel teurer als die blaue.", "The blue one costs 89 euros, the black one 120. It's much more expensive than the blue one."],
        ["Yuki", "Dann nimm die blaue! Sie ist billiger und schöner. Und mit einem dicken Pullover ist sie auch warm.", "Then take the blue one! It's cheaper and nicer. And with a thick jumper it's warm too."]
      ],
      glossary: [["Welche … findest du besser?", "Which … do you think is better?"], ["schöner (schön)", "nicer"], ["passen zu", "to go with"], ["wärmer (warm)", "warmer"], ["teurer als (teuer)", "more expensive than"], ["billiger (billig)", "cheaper"]]
    },
    {
      id: "d2", n: 2, title: "Can I try it on?", titleFr: "Im Geschäft · Kann ich das anprobieren?",
      note: "Lisa asks the shop assistant about sizes. Listen to shopping phrases: [[anprobieren]], [[die Größe]], [[eine Nummer größer]].",
      scene: "vetements", staff: "Verkäuferin", people: { "Verkäuferin": "f7", "Lisa": "f1" },
      lines: [
        ["Verkäuferin", "Kann ich Ihnen helfen?", "Can I help you?"],
        ["Lisa", "Ja, ich möchte die blaue Jacke anprobieren. Haben Sie sie in Größe achtunddreißig?", "Yes, I'd like to try on the blue jacket. Do you have it in size 38?"],
        ["Verkäuferin", "Moment … ja, hier. Die Umkleidekabine ist da hinten links.", "Just a moment … yes, here. The fitting room is at the back on the left."],
        ["Lisa", "Hm, sie ist ein bisschen zu eng. Haben Sie sie eine Nummer größer?", "Hm, it's a bit too tight. Do you have it one size bigger?"],
        ["Verkäuferin", "In Größe vierzig, ja. Bitte schön. … Und? Passt sie?", "In size 40, yes. Here you are. … So? Does it fit?"],
        ["Lisa", "Ja, perfekt! Die nehme ich.", "Yes, perfect! I'll take it."],
        ["Verkäuferin", "Sie steht Ihnen wirklich gut! Zahlen Sie bar oder mit Karte?", "It really suits you! Are you paying cash or by card?"]
      ],
      glossary: [["anprobieren", "to try on"], ["die Größe", "the size"], ["die Umkleidekabine", "the fitting room"], ["eng ↔ weit", "tight ↔ loose"], ["eine Nummer größer", "one size bigger"], ["Sie steht Ihnen gut.", "It suits you."]]
    },
    {
      id: "d3", n: 3, title: "Best dressed", titleFr: "Auf der Hochzeit · Wer ist am schicksten?",
      note: "Malte and Amaka are at a friend's wedding. Listen to superlatives with [[am …sten]] and to intensifiers: [[total]], [[echt]].",
      scene: "fete", people: { "Amaka": "f4", "Malte": "m2" },
      lines: [
        ["Amaka", "Schau mal, die Braut! Ihr Kleid ist total schön.", "Look, the bride! Her dress is gorgeous."],
        ["Malte", "Ja, echt toll. Aber am schicksten ist der Opa da drüben. Mit Hut und Fliege!", "Yes, really great. But the grandad over there is the smartest. With a hat and bow tie!"],
        ["Amaka", "Ha, stimmt! Und du? Dein Anzug ist ja ganz neu.", "Ha, true! And you? Your suit is brand new."],
        ["Malte", "Ja, aber die Schuhe sind zu klein. Meine Füße tun total weh!", "Yes, but the shoes are too small. My feet really hurt!"],
        ["Amaka", "Am besten ziehst du sie zum Tanzen aus.", "Best take them off for the dancing."],
        ["Malte", "Gute Idee! Barfuß tanze ich sowieso am liebsten.", "Good idea! I like dancing barefoot best anyway."]
      ],
      glossary: [["die Braut", "the bride"], ["total / echt", "really, totally"], ["am schicksten", "the smartest"], ["der Anzug", "the suit"], ["ausziehen", "to take off (clothes)"], ["am liebsten", "best of all (like)"]]
    },
    {
      id: "d4", n: 4, title: "Shopping online", titleFr: "Im Forum · Online oder im Laden?",
      note: "Jonas and Tomás read forum posts about online shopping. Listen to [[mehr]], [[lieber]], [[besser]] and to [[so … wie]].",
      scene: "bureau", people: { "Jonas": "m5", "Tomás": "m1" },
      lines: [
        ["Jonas", "Hör mal, im Forum diskutieren sie: Kauft man Kleidung lieber online oder im Laden?", "Listen, in the forum they're discussing: do you prefer buying clothes online or in a shop?"],
        ["Tomás", "Ich kaufe lieber im Laden. Da kann ich alles anprobieren.", "I prefer buying in the shop. There I can try everything on."],
        ["Jonas", "Ich kaufe fast alles online. Es ist schneller und oft billiger als im Geschäft.", "I buy almost everything online. It's quicker and often cheaper than in the shop."],
        ["Tomás", "Aber dann musst du so viel zurückschicken! Das ist nicht so praktisch wie im Laden.", "But then you have to send so much back! That's not as practical as in a shop."],
        ["Jonas", "Stimmt. Letzte Woche habe ich drei Hosen bestellt und zwei zurückgeschickt.", "True. Last week I ordered three pairs of trousers and sent two back."],
        ["Tomás", "Siehst du! Am besten gehen wir am Samstag zusammen einkaufen.", "You see! Best if we go shopping together on Saturday."]
      ],
      glossary: [["lieber (gern)", "rather, prefer"], ["schneller (schnell)", "quicker"], ["zurückschicken", "to send back"], ["nicht so … wie", "not as … as"], ["Siehst du!", "You see!"]]
    },
    {
      id: "d5", n: 5, title: "What shall I wear?", titleFr: "Zu Hause · Was soll ich anziehen?",
      note: "Amaka has a job interview tomorrow. Yuki helps her choose an outfit. Listen to [[anziehen]], [[tragen]] and to comparisons.",
      scene: "appartement", people: { "Amaka": "f4", "Yuki": "f2" },
      lines: [
        ["Amaka", "Morgen habe ich das Vorstellungsgespräch. Was soll ich anziehen? Das Kleid oder den Hosenanzug?", "Tomorrow I have the job interview. What shall I wear? The dress or the trouser suit?"],
        ["Yuki", "Zieh mal den Hosenanzug an! … Oh, der ist eleganter als das Kleid.", "Put on the trouser suit! … Oh, it's more elegant than the dress."],
        ["Amaka", "Findest du? Er ist aber nicht so bequem wie das Kleid.", "Do you think so? But it's not as comfortable as the dress."],
        ["Yuki", "Für ein Vorstellungsgespräch ist elegant wichtiger als bequem. Und dazu die schwarzen Schuhe.", "For a job interview, elegant is more important than comfortable. And with it the black shoes."],
        ["Amaka", "Die mit den hohen Absätzen? Nein, ich trage lieber die flachen. Ich muss ja auch laufen können!", "The ones with high heels? No, I'd rather wear the flat ones. I need to be able to walk!"],
        ["Yuki", "Okay. Du siehst super aus! Viel Glück morgen!", "OK. You look great! Good luck tomorrow!"]
      ],
      glossary: [["das Vorstellungsgespräch", "the job interview"], ["anziehen", "to put on"], ["eleganter (elegant)", "more elegant"], ["bequem", "comfortable"], ["wichtiger (wichtig)", "more important"], ["der Absatz", "the heel"]]
    }
  ],

  vocab: [
    { t: "die Kleidung", g: "f", en: "clothes", pic: "👚", cat: "Kleidung" },
    { t: "die Hose", pl: "die Hosen", g: "f", en: "the trousers", pic: "👖", cat: "Kleidung", note: "singular: [[eine Hose]] = one pair" },
    { t: "die Jeans", pl: "die Jeans", g: "f", en: "the jeans", pic: "👖", cat: "Kleidung" },
    { t: "der Rock", pl: "die Röcke", g: "m", en: "the skirt", pic: "👗", cat: "Kleidung" },
    { t: "das Kleid", pl: "die Kleider", g: "n", en: "the dress", pic: "👗", cat: "Kleidung" },
    { t: "das Hemd", pl: "die Hemden", g: "n", en: "the shirt", pic: "👔", cat: "Kleidung" },
    { t: "die Bluse", pl: "die Blusen", g: "f", en: "the blouse", pic: "👚", cat: "Kleidung" },
    { t: "das T-Shirt", pl: "die T-Shirts", g: "n", en: "the T-shirt", pic: "👕", cat: "Kleidung" },
    { t: "der Pullover", pl: "die Pullover", g: "m", en: "the jumper", pic: "🧶", cat: "Kleidung", note: "short: [[der Pulli]]" },
    { t: "die Jacke", pl: "die Jacken", g: "f", en: "the jacket", pic: "🧥", cat: "Kleidung" },
    { t: "der Mantel", pl: "die Mäntel", g: "m", en: "the coat", pic: "🧥", cat: "Kleidung" },
    { t: "der Anzug", pl: "die Anzüge", g: "m", en: "the suit", pic: "🤵", cat: "Kleidung" },
    { t: "der Schuh", pl: "die Schuhe", g: "m", en: "the shoe", pic: "👞", cat: "Kleidung" },
    { t: "der Stiefel", pl: "die Stiefel", g: "m", en: "the boot", pic: "👢", cat: "Kleidung" },
    { t: "die Socke", pl: "die Socken", g: "f", en: "the sock", pic: "🧦", cat: "Kleidung" },
    { t: "der Hut", pl: "die Hüte", g: "m", en: "the hat", pic: "🎩", cat: "Accessoires" },
    { t: "die Mütze", pl: "die Mützen", g: "f", en: "the cap, woolly hat", pic: "🧢", cat: "Accessoires" },
    { t: "der Schal", pl: "die Schals", g: "m", en: "the scarf", pic: "🧣", cat: "Accessoires" },
    { t: "die Handschuhe", g: "pl", en: "the gloves", pic: "🧤", cat: "Accessoires" },
    { t: "die Tasche", pl: "die Taschen", g: "f", en: "the bag", pic: "👜", cat: "Accessoires" },
    { t: "der Gürtel", pl: "die Gürtel", g: "m", en: "the belt", pic: "➰", cat: "Accessoires" },
    { t: "die Krawatte", pl: "die Krawatten", g: "f", en: "the tie", pic: "👔", cat: "Accessoires" },
    { t: "die Größe", pl: "die Größen", g: "f", en: "the size", pic: "📏", cat: "Im Geschäft", note: "[[Welche Größe haben Sie?]]" },
    { t: "die Umkleidekabine", pl: "die Umkleidekabinen", g: "f", en: "the fitting room", pic: "🚪", cat: "Im Geschäft" },
    { t: "die Kasse", pl: "die Kassen", g: "f", en: "the till", pic: "💳", cat: "Im Geschäft" },
    { t: "anprobieren", en: "to try on", pic: "🪞", cat: "Verben" },
    { t: "anziehen", en: "to put on", pic: "👕", cat: "Verben", note: "↔ [[ausziehen]]" },
    { t: "tragen", en: "to wear", pic: "🧥", cat: "Verben", note: "[[du trägst]], [[er trägt]]" },
    { t: "stehen", en: "to suit", pic: "😍", cat: "Verben", note: "[[Das steht dir.]] (+ Dativ)" },
    { t: "passen", en: "to fit; to go with", pic: "🧩", cat: "Verben", note: "[[passt zu …]]" },
    { t: "eng", en: "tight", pic: "🤏", cat: "Adjektive", note: "↔ [[weit]]" },
    { t: "weit", en: "wide, loose", pic: "↔️", cat: "Adjektive" },
    { t: "bequem", en: "comfortable", pic: "🛋️", cat: "Adjektive" },
    { t: "elegant", en: "elegant", pic: "💃", cat: "Adjektive" },
    { t: "schick", en: "smart, chic", pic: "✨", cat: "Adjektive" },
    { t: "modern", en: "modern, fashionable", pic: "🆕", cat: "Adjektive" },
    { t: "total", en: "totally, really", pic: "💯", cat: "Adjektive", note: "colloquial: [[total schön]]" },
    { t: "echt", en: "really (colloquial)", pic: "‼️", cat: "Adjektive" }
  ],

  grammar: [
    {
      id: "g-komparativ",
      title: "Comparative and superlative: [[schön]] → [[schöner]] → [[am schönsten]]",
      body: [
        "<b>Comparative</b> = adjective + <b>-er</b>: [[billig]] → [[billiger]], [[schnell]] → [[schneller]], [[elegant]] → [[eleganter]]. German never uses ‘mehr’ for this (not *mehr elegant*)!",
        "<b>Superlative</b> = [[am]] + adjective + <b>-sten</b>: [[am billigsten]], [[am schnellsten]], [[am teuersten]]. After -t, -d, -s, -ß, -z add <b>-esten</b> so you can pronounce it: [[alt]] → [[am ältesten]], [[heiß]] → [[am heißesten]], [[kurz]] → [[am kürzesten]].",
        "Short adjectives with a / o / u often take an <b>umlaut</b>: [[alt – älter – am ältesten]], [[groß – größer – am größten]], [[warm – wärmer – am wärmsten]], [[jung – jünger – am jüngsten]], [[kurz – kürzer]], [[lang – länger]]. And [[teuer]] loses an e: [[teurer]]."
      ],
      info: [
        { type: "ladder", title: "📈 Three steps · positive · comparative · superlative", levels: [
          { name: "Positiv", en: "the adjective", color: "#9bb52a", ex: ["schön", "billig", "warm"] },
          { name: "Komparativ", en: "+ -er", color: "#e8a317", ex: ["schöner", "billiger", "wärmer"], note: "+ [[als]]: [[schöner als …]]" },
          { name: "Superlativ", en: "am + -sten", color: "#d0263d", ex: ["am schönsten", "am billigsten", "am wärmsten"] }
        ] },
        { type: "bars", title: "💶 Three jackets compared · tap a bar", unit: " €", items: [
          { fr: "Die grüne Jacke ist am billigsten.", en: "The green jacket is the cheapest.", v: 59, pic: "🟩", c: "#1f8a4c" },
          { fr: "Die blaue Jacke ist teurer als die grüne.", en: "The blue jacket is more expensive than the green one.", v: 89, pic: "🟦", c: "#2f6db5" },
          { fr: "Die schwarze Jacke ist am teuersten.", en: "The black jacket is the most expensive.", v: 120, pic: "⬛", c: "#333" }
        ], note: "[[billig – billiger – am billigsten]] · [[teuer – teurer – am teuersten]]" }
      ],
      widget: {
        type: "combo", label: "Compare · pick an adjective and a step",
        rows: [{ k: "schoen", label: "schön" }, { k: "warm", label: "warm (ä)" }, { k: "teuer", label: "teuer" }, { k: "gross", label: "groß (ö)" }],
        cols: [{ k: "pos", label: "1 · ist …" }, { k: "komp", label: "2 · ist …er als" }, { k: "sup", label: "3 · ist am …sten" }],
        out: {
          "schoen|pos": ["Der Rock ist schön.", "The skirt is nice."], "schoen|komp": ["Das Kleid ist schöner als der Rock.", "The dress is nicer than the skirt.", "-er + <b>als</b>"], "schoen|sup": ["Die Jacke ist am schönsten.", "The jacket is the nicest.", "am …<b>sten</b>"],
          "warm|pos": ["Der Pullover ist warm.", "The jumper is warm."], "warm|komp": ["Die Jacke ist wärmer als der Pullover.", "The jacket is warmer than the jumper.", "a → <b>ä</b>"], "warm|sup": ["Der Mantel ist am wärmsten.", "The coat is the warmest."],
          "teuer|pos": ["Die Schuhe sind teuer.", "The shoes are expensive."], "teuer|komp": ["Die Stiefel sind teurer als die Schuhe.", "The boots are more expensive than the shoes.", "teu<b>r</b>er (no e)"], "teuer|sup": ["Der Anzug ist am teuersten.", "The suit is the most expensive."],
          "gross|pos": ["Die Tasche ist groß.", "The bag is big."], "gross|komp": ["Der Koffer ist größer als die Tasche.", "The suitcase is bigger than the bag.", "o → <b>ö</b>"], "gross|sup": ["Der Schrank ist am größten.", "The wardrobe is the biggest.", "größ<b>t</b>en (no -es-)"]
        }
      }
    },
    {
      id: "g-irregular",
      title: "Irregular: [[gut – besser – am besten]] · [[gern – lieber – am liebsten]] · [[viel – mehr – am meisten]]",
      body: [
        "Learn these four by heart: [[gut]] → [[besser]] → [[am besten]] · [[gern]] → [[lieber]] → [[am liebsten]] · [[viel]] → [[mehr]] → [[am meisten]] · [[hoch]] → [[höher]] → [[am höchsten]].",
        "[[gern]] / [[lieber]] / [[am liebsten]] go with a <b>verb</b> to say what you prefer: [[Ich trage gern Jeans, lieber Röcke, aber am liebsten Kleider.]] · [[Ich kaufe lieber im Laden.]]",
        "[[Am besten …]] also gives advice: [[Am besten ziehst du die Schuhe aus.]] (You'd better …)"
      ],
      info: [
        { type: "compare", title: "⚠️ The irregular four", cols: [
          { head: "gut", color: "#1f8a4c", pic: "👍", lines: [["gut", "good"], ["besser", "better"], ["am besten", "best"]] },
          { head: "gern", color: "#e8a317", pic: "❤️", lines: [["gern", "like doing"], ["lieber", "prefer"], ["am liebsten", "like most"]] },
          { head: "viel", color: "#2f6db5", pic: "➕", lines: [["viel", "much"], ["mehr", "more"], ["am meisten", "most"]] },
          { head: "hoch", color: "#7b4fb5", pic: "🏔️", lines: [["hoch", "high"], ["höher", "higher"], ["am höchsten", "highest"]] }
        ] },
        { type: "scale", title: "❤️ gern · lieber · am liebsten", colors: ["#fff1c7", "#d0263d"], items: [
          { v: 10, fr: "Ich trage gern Jeans.", en: "I like wearing jeans.", pic: "👖" },
          { v: 50, fr: "Ich trage lieber Röcke.", en: "I prefer wearing skirts.", pic: "👗" },
          { v: 92, fr: "Am liebsten trage ich Kleider.", en: "Most of all I like wearing dresses.", pic: "😍" }
        ], ends: ["❤️", "❤️❤️❤️"] }
      ],
      widget: {
        type: "combo", label: "What do you prefer? · pick a topic and a step",
        rows: [{ k: "kauf", label: "🛍️ einkaufen" }, { k: "farbe", label: "🎨 Farben tragen" }, { k: "schuh", label: "👟 Schuhe" }],
        cols: [{ k: "gern", label: "gern" }, { k: "lieber", label: "lieber" }, { k: "liebsten", label: "am liebsten" }],
        out: {
          "kauf|gern": ["Ich kaufe gern online.", "I like shopping online."], "kauf|lieber": ["Ich kaufe lieber im Laden.", "I prefer shopping in a shop."], "kauf|liebsten": ["Am liebsten kaufe ich auf dem Flohmarkt.", "Most of all I like buying at the flea market.", "am liebsten in position 1 → verb next"],
          "farbe|gern": ["Ich trage gern Blau.", "I like wearing blue."], "farbe|lieber": ["Ich trage lieber Schwarz.", "I prefer wearing black."], "farbe|liebsten": ["Am liebsten trage ich Grün.", "Most of all I like wearing green."],
          "schuh|gern": ["Ich trage gern Sneaker.", "I like wearing trainers."], "schuh|lieber": ["Ich trage lieber flache Schuhe.", "I prefer flat shoes."], "schuh|liebsten": ["Am liebsten laufe ich barfuß!", "Most of all I like walking barefoot!"]
        }
      }
    },
    {
      id: "g-als-wie",
      title: "[[als]] (different) and [[so … wie]] (the same): [[teurer als]] · [[so teuer wie]]",
      body: [
        "Different → comparative + <b>[[als]]</b>: [[Der Mantel ist wärmer als die Jacke.]] · [[Online ist es billiger als im Laden.]]",
        "The same → <b>[[so]] + adjective + [[wie]]</b>: [[Die Hose ist so teuer wie der Rock.]] Not the same → [[nicht so … wie]]: [[Der Hosenanzug ist nicht so bequem wie das Kleid.]] Also [[genauso … wie]] (just as).",
        "Intensify: [[viel teurer]] (much), [[ein bisschen größer]] (a bit) · and in speech [[total]], [[echt]], [[wirklich]], [[super]], [[ganz]]: [[Das Kleid ist total schön!]] · [[Die Schuhe sind echt bequem.]]"
      ],
      info: [
        { type: "compare", title: "⚖️ als or wie?", cols: [
          { head: "… -er als", en: "different", color: "#d0263d", pic: "≠", lines: [["Lisa ist größer als Yuki.", "Lisa is taller than Yuki."], ["Die Jacke ist teurer als der Pulli.", "The jacket is dearer than the jumper."]] },
          { head: "so … wie", en: "the same", color: "#1f8a4c", pic: "=", lines: [["Lisa ist so groß wie Jonas.", "Lisa is as tall as Jonas."], ["Die Hose ist so teuer wie der Rock.", "The trousers cost as much as the skirt."]] },
          { head: "nicht so … wie", en: "less", color: "#7b4fb5", pic: "<", lines: [["Yuki ist nicht so groß wie Lisa.", "Yuki isn't as tall as Lisa."], ["Das ist nicht so bequem wie das Kleid.", "That's not as comfortable as the dress."]] }
        ] },
        { type: "scale", title: "💥 Intensifiers · from a little to a lot", colors: ["#dcf2ee", "#d0263d"], items: [
          { v: 6, fr: "ein bisschen teuer", en: "a bit expensive", pic: "🤏" }, { v: 28, fr: "ziemlich teuer", en: "quite expensive", pic: "😐" }, { v: 50, fr: "sehr teuer", en: "very expensive", pic: "😮" },
          { v: 72, fr: "echt teuer", en: "really expensive", pic: "😳" }, { v: 94, fr: "total teuer!", en: "totally expensive!", pic: "🤯" }
        ], ends: ["schwach", "stark"] }
      ],
      widget: {
        type: "sort", label: "als or wie?",
        cols: [{ k: "als", label: "≠ … als", color: "#d0263d" }, { k: "wie", label: "= so … wie", color: "#1f8a4c" }],
        items: [{ t: "Der Mantel ist wärmer ___ die Jacke.", k: "als" }, { t: "Die Bluse ist so schön ___ das Kleid.", k: "wie" }, { t: "Online ist es billiger ___ im Laden.", k: "als" }, { t: "Er ist genauso groß ___ sein Vater.", k: "wie" }, { t: "Lisa trägt lieber Röcke ___ Hosen.", k: "als" }, { t: "Das ist nicht so bequem ___ die Jeans.", k: "wie" }]
      }
    }
  ],

  expressions: [
    { fn: "Im Kleidungsgeschäft", fnEn: "in a clothes shop", icon: "🛍️", items: [
      ["Kann ich das anprobieren?", "Can I try this on?", "std", true],
      ["Haben Sie das in Größe 40 / eine Nummer größer / kleiner?", "Do you have it in size 40 / one size bigger / smaller?", "sie", true],
      ["Wo ist die Umkleidekabine?", "Where's the fitting room?", "std"],
      ["Das passt (nicht). Das ist zu eng / zu weit.", "That fits (doesn't fit). It's too tight / too loose.", "std", true],
      ["Ich nehme es / sie / ihn.", "I'll take it.", "std", true]
    ] },
    { fn: "Kleidung bewerten", fnEn: "rating clothes", icon: "⭐", items: [
      ["Das steht dir / Ihnen (gut)!", "That suits you!", "std", true],
      ["Die Farbe passt (nicht) zu dir.", "The colour (doesn't) suit(s) you.", "du"],
      ["Wie findest du das Kleid?", "What do you think of the dress?", "du", true],
      ["Du siehst super aus!", "You look great!", "du"]
    ] },
    { fn: "Vergleichen", fnEn: "comparing", icon: "📈", items: [
      ["Die Jacke ist schöner als der Mantel.", "The jacket is nicer than the coat.", "std", true],
      ["Sie ist so teuer wie …", "It's as expensive as …", "std"],
      ["Am besten / Am liebsten …", "Best / Most of all …", "std", true],
      ["Ich trage lieber …", "I prefer wearing …", "std"]
    ] },
    { fn: "Aussagen verstärken", fnEn: "intensifying", icon: "💥", items: [
      ["Das ist total / echt / wirklich schön!", "That's totally / really lovely!", "du", true],
      ["Die Schuhe sind viel zu klein.", "The shoes are much too small.", "std"]
    ] }
  ],

  sounds: {
    intro: "Comparatives often add an umlaut: [[alt – älter]], [[groß – größer]], [[jung – jünger]], [[warm – wärmer]]. And the superlative ending <b>-sten</b> needs a clear s-t: [[am schönsten]], [[am billigsten]].",
    letters: [
      { l: "a → ä", name: "warm → wärmer", tip: "Open e-sound: [[alt]] → [[älter]], [[lang]] → [[länger]], [[warm]] → [[wärmer]].", ex: ["älter", "länger", "wärmer", "am kältesten"] },
      { l: "o → ö · u → ü", name: "groß → größer", tip: "Round your lips: [[groß]] → [[größer]], [[hoch]] → [[höher]], [[jung]] → [[jünger]], [[kurz]] → [[kürzer]].", ex: ["größer", "höher", "jünger", "kürzer"] },
      { l: "-sten", name: "am schönsten", tip: "s + t, not sh: [[am schönsten]], [[am besten]], [[am liebsten]], [[am billigsten]].", ex: ["am schönsten", "am besten", "am liebsten", "am billigsten"] }
    ],
    pairs: [
      { a: ["alt", "old"], b: ["älter", "older"], note: "a / ä" },
      { a: ["groß", "big"], b: ["größer", "bigger"], note: "o / ö" },
      { a: ["schöner als", "nicer than"], b: ["so schön wie", "as nice as"], note: "als / wie" },
      { a: ["gern", "like"], b: ["lieber", "prefer"], note: "irregular" },
      { a: ["der Rock", "the skirt"], b: ["die Röcke", "the skirts"], note: "o / ö" }
    ]
  },
  classify: {
    label: "👂 Komparativ oder Superlativ?", q: "Listen: is it a comparative (-er) or a superlative (am …sten)?",
    options: ["📈 Komparativ", "🏆 Superlativ"],
    items: [{ say: "Die Jacke ist schöner.", a: 0 }, { say: "Die Jacke ist am schönsten.", a: 1 }, { say: "Das Kleid ist am teuersten.", a: 1 }, { say: "Die Schuhe sind bequemer.", a: 0 }, { say: "Am liebsten trage ich Jeans.", a: 1 }, { say: "Ich trage lieber Röcke.", a: 0 }, { say: "Er ist älter als ich.", a: 0 }, { say: "Sie ist am jüngsten.", a: 1 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Die schwarze Jacke ist teurer als die blaue.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Welche Jacke soll Lisa nehmen? (Yuki)", options: ["die blaue", "die schwarze", "keine"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Die Jacke in Größe 38 passt perfekt.", ok: false, explain: "Sie ist zu eng; Lisa nimmt Größe 40." },
    { type: "mcq", tag: "Dialog 3", q: "Wer ist am schicksten? (Malte)", options: ["der Opa mit Hut und Fliege", "die Braut", "Malte"], answer: 0 },
    { type: "tf", tag: "Dialog 4", s: "Tomás kauft lieber online.", ok: false, explain: "« Ich kaufe lieber im Laden. »" },
    { type: "mcq", tag: "Dialog 5", q: "Was trägt Amaka zum Vorstellungsgespräch?", options: ["den Hosenanzug und flache Schuhe", "das Kleid und hohe Schuhe", "Jeans"], answer: 0 },
    { type: "fill", tag: "Komparativ", sentence: "Der Mantel ist ___ als die Jacke. (warm)", options: ["wärmer", "warmer", "mehr warm"], answer: 0 },
    { type: "fill", tag: "Komparativ", sentence: "Online ist es oft ___ als im Laden. (billig)", options: ["billiger", "billigster", "mehr billig"], answer: 0 },
    { type: "fill", tag: "Komparativ", sentence: "Die Stiefel sind ___ als die Schuhe. (teuer)", options: ["teurer", "teuerer", "teuer"], answer: 0 },
    { type: "fill", tag: "Superlativ", sentence: "Das rote Kleid ist ___. (schön)", options: ["am schönsten", "am schönste", "das schönsten"], answer: 0 },
    { type: "fill", tag: "irregulär", sentence: "Welche Jacke findest du ___? (gut)", options: ["besser", "guter", "mehr gut"], answer: 0 },
    { type: "fill", tag: "irregulär", sentence: "Ich trage ___ Röcke als Hosen. (gern)", options: ["lieber", "gerner", "am liebsten"], answer: 0 },
    { type: "fill", tag: "irregulär", sentence: "Wer hat ___ Schuhe, du oder deine Schwester? (viel)", options: ["mehr", "vieler", "meisten"], answer: 0 },
    { type: "fill", tag: "als / wie", sentence: "Die Hose ist so teuer ___ der Rock.", options: ["wie", "als", "dann"], answer: 0 },
    { type: "fill", tag: "als / wie", sentence: "Lisa ist größer ___ Yuki.", options: ["als", "wie", "so"], answer: 0 },
    { type: "fill", tag: "Geschäft", sentence: "Kann ich die Hose ___?", options: ["anprobieren", "probieren an", "anziehen probieren"], answer: 0 },
    { type: "type", tag: "Komparativ", q: "alt → ___ (comparative)", answers: ["älter"] },
    { type: "type", tag: "Superlativ", q: "gut → am ___", answers: ["besten", "am besten"] },
    { type: "reply", tag: "Bewerten", prompt: "Wie findest du mein neues Kleid?", options: ["Es steht dir total gut!", "Es steht im Schrank.", "Du stehst dem Kleid."], answer: 0 },
    { type: "reply", tag: "Geschäft", prompt: "Passt die Hose?", options: ["Nein, sie ist zu eng. Haben Sie sie eine Nummer größer?", "Ja, ich passe.", "Nein, ich nehme sie."], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "The blue jacket is cheaper than the black one.", words: ["Die", "blaue", "Jacke", "ist", "billiger", "als", "die", "schwarze."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "Most of all I like wearing jeans.", words: ["Am", "liebsten", "trage", "ich", "Jeans."] },
    { type: "mcq", tag: "Wortschatz", q: "Was trägt man im Winter am Hals?", options: ["einen Schal", "einen Gürtel", "eine Krawatte"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "Plural: der Mantel → die …", options: ["Mäntel", "Mantels", "Mänteln"], answer: 0 },
    { type: "listen", tag: "Hören", q: "Which dress does the woman buy?", say: "Das rote Kleid ist schön, aber das grüne ist billiger und bequemer. Ich nehme das grüne.", options: ["the green one", "the red one", "neither"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What size does the man need?", say: "Größe zweiundvierzig ist zu klein. Haben Sie die Hose auch in vierundvierzig?", options: ["44", "42", "40"], answer: 0 }
  ],

  roleplays: [
    { title: "🛍️ Im Kleidungsgeschäft", brief: "You want to buy a jumper. Talk to the shop assistant.", memo: ["Ich suche …", "Kann ich … anprobieren?", "Haben Sie … eine Nummer größer?", "Ich nehme ihn."], partner: "f7", you: "m3",
      turns: [
        { them: "Guten Tag! Kann ich Ihnen helfen?", themEn: "Hello! Can I help you?", hint: "You're looking for a warm jumper.", you: "Ja, ich suche einen warmen Pullover.", youEn: "Yes, I'm looking for a warm jumper." },
        { them: "Hier haben wir einen in Blau und einen in Grau.", themEn: "Here we have one in blue and one in grey.", hint: "Ask to try on the blue one.", you: "Kann ich den blauen anprobieren?", youEn: "Can I try on the blue one?" },
        { them: "Natürlich. … Und? Passt er?", themEn: "Of course. … So? Does it fit?", hint: "Too small: ask for one size bigger.", you: "Er ist zu klein. Haben Sie ihn eine Nummer größer?", youEn: "It's too small. Do you have it one size bigger?" },
        { them: "Ja, hier, Größe L. Der steht Ihnen gut!", themEn: "Yes, here, size L. It suits you!", hint: "Say it fits perfectly, you'll take it.", you: "Ja, der passt perfekt. Ich nehme ihn!", youEn: "Yes, it fits perfectly. I'll take it!" }
      ] },
    { title: "👗 Was ziehe ich an?", brief: "A friend can't decide what to wear to a party. Compare and advise.", memo: ["… ist schöner / eleganter als …", "nicht so … wie", "Am besten …", "Das steht dir!"], partner: "f4", you: "f2",
      turns: [
        { them: "Das Kleid oder die Jeans mit der Bluse?", themEn: "The dress or the jeans with the blouse?", hint: "The dress is more elegant than the jeans.", you: "Das Kleid ist eleganter als die Jeans.", youEn: "The dress is more elegant than the jeans." },
        { them: "Aber die Jeans sind bequemer!", themEn: "But the jeans are more comfortable!", hint: "True, but for a party the dress is best.", you: "Stimmt, aber für eine Party ist das Kleid am besten.", youEn: "True, but for a party the dress is best." },
        { them: "Okay, ich ziehe das Kleid an. Und?", themEn: "OK, I'll put on the dress. Well?", hint: "Say it really suits her.", you: "Es steht dir total gut!", youEn: "It really suits you!" }
      ] }
  ],

  projekte: [
    { title: "Projekt · Modenschau im Kurs", intro: "Organise a little class fashion show: present an outfit (real, drawn or from a magazine) and compare outfits.",
      steps: [["Vorbereitung", ["Choose an outfit for an occasion: party, job interview, beach, winter walk.", "Note clothes, colours and prices."]], ["Durchführung", ["Write a presenter's text: [[Anna trägt einen roten Rock und …]]", "Compare two outfits with -er als and am …sten."]], ["Präsentation", ["Present the show. The audience votes: [[Am schönsten / elegantesten / bequemsten ist …]]", "Use intensifiers: [[total cool!]]"]]],
      phrases: ["… trägt …", "… ist schöner / eleganter als …", "Am … ist …", "Das ist total / echt …"],
      model: { type: "card", style: "receipt", caption: "🧾 Lisa's shopping receipt · tap a line", title: "MODEHAUS LINDEN", sub: "Leipzig · Kasse 3", rows: [["Jacke, blau, Gr. 40", "89,00 €", "Eine blaue Jacke in Größe vierzig für neunundachtzig Euro."], ["Pullover, grau, Gr. M", "39,95 €", "Ein grauer Pullover in Größe M für neununddreißig Euro fünfundneunzig."], ["Schal, gelb", "14,99 €", "Ein gelber Schal für vierzehn Euro neunundneunzig."], ["Summe", "143,94 €", "Zusammen: hundertdreiundvierzig Euro vierundneunzig."], ["Zahlung", "Karte", "Lisa zahlt mit Karte."]], foot: "Umtausch innerhalb von 14 Tagen mit Kassenbon" } }
  ],
  pruefung: {
    skill: "Lesen, Teil 2", title: "Goethe A1 reading part 2: shop web pages",
    about: "In <b>Lesen Teil 2</b> you often compare <b>two web pages or adverts</b> (shops, courses, offers) and choose the one that fits. Comparatives help: [[billiger]], [[größer]], [[näher]], [[länger geöffnet]].",
    tips: ["Read the need in the task first: price? opening hours? delivery? size?", "Compare the numbers: which is <b>cheaper, earlier, longer</b>?", "Watch out for [[nur]], [[ab]], [[bis]], [[kostenlos]]."],
    docs: [{ type: "card", style: "label", caption: "🛒 Two online shops", title: "KLEIDUNG ONLINE", sub: "a) und b)", rows: [["a) ModeMax", "Versand kostenlos ab 50 €, Rücksendung 30 Tage, Lieferung in 2 Tagen"], ["b) StilPunkt", "Versand 4,95 €, Rücksendung 14 Tage, Lieferung morgen, Größen bis 5XL"]] }],
    items: [
      { type: "mcq", q: "Jonas needs a shirt tomorrow. Which shop?", options: ["b", "a"], answer: 0, keepOrder: true, explain: "b: Lieferung morgen" },
      { type: "mcq", q: "Tomás wants more time to send things back. Which shop?", options: ["a", "b"], answer: 0, keepOrder: true, explain: "a: 30 Tage" },
      { type: "mcq", q: "Emre orders for 80 € and doesn't want to pay delivery. Which shop?", options: ["a", "b"], answer: 0, keepOrder: true, explain: "a: kostenlos ab 50 €" },
      { type: "mcq", q: "Felix (2 m tall) needs very big sizes. Which shop?", options: ["b", "a"], answer: 0, keepOrder: true, explain: "b: Größen bis 5XL" }
    ]
  },
  spiel: {
    title: "Rekorde · the -est game",
    intro: "Choose the correct superlative.",
    items: [
      { type: "mcq", q: "Der Mount Everest ist der … Berg der Welt. (hoch)", options: ["höchste", "hochste", "höchster"], answer: 0 },
      { type: "mcq", q: "Im Winter ist es … . (kalt)", options: ["am kältesten", "am kaltesten", "am kälter"], answer: 0 },
      { type: "mcq", q: "Pizza esse ich … . (gern)", options: ["am liebsten", "am gernsten", "am lieber"], answer: 0 },
      { type: "mcq", q: "Wer hat … Schuhe? (viel)", options: ["die meisten", "die viele", "die vielsten"], answer: 0 },
      { type: "mcq", q: "Diese Jacke ist … . (gut)", options: ["am besten", "am gutesten", "am besser"], answer: 0 },
      { type: "mcq", q: "Mein Opa ist … in der Familie. (alt)", options: ["am ältesten", "am altesten", "am älter"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "card", style: "label", caption: "📏 Clothing sizes compared (women's, approx.) · tap a line", title: "KONFEKTIONSGRÖSSEN", sub: "Deutschland · UK · USA", rows: [["36", "UK 10 · US 6 · S", "Größe sechsunddreißig ist ungefähr UK zehn."], ["38", "UK 12 · US 8 · M", "Größe achtunddreißig ist ungefähr UK zwölf."], ["40", "UK 14 · US 10 · L", "Größe vierzig ist ungefähr UK vierzehn."], ["42", "UK 16 · US 12 · XL", "Größe zweiundvierzig ist ungefähr UK sechzehn."], ["Schuhe 39", "UK 6 · US 8", "Schuhgröße neununddreißig ist ungefähr UK sechs."]], foot: "Sizes vary by brand: always try on!" }
  ],
  culture: [
    { icon: "🛍️", kind: "Landeskunde", t: "Einkaufen und Umtauschen", d: "Shops usually close on Sundays (except special <b>verkaufsoffene Sonntage</b>). Many shops let you exchange items (<b>umtauschen</b>) within 14 or 30 days with the receipt (<b>Kassenbon</b>), but it's voluntary: ask first! Online purchases in the EU have a legal 14-day return right." },
    { icon: "👗", kind: "Landeskunde", t: "Trachten", d: "Traditional clothes (<b>Trachten</b>) are still worn in Bavaria and Austria: <b>Dirndl</b> for women, <b>Lederhosen</b> for men, at festivals, weddings and of course the Oktoberfest." },
    { icon: "🧥", kind: "Übrigens", t: "Funktionskleidung", d: "Outdoor jackets and comfortable shoes are very popular in everyday life in Germany, also in cities. Germans love being prepared for any weather!" },
    { icon: "🇦🇹", kind: "D-A-CH", t: "Sakko, Leiberl, Pulli", d: "Words differ: a jacket for a suit is <b>das Sakko</b>; a T-shirt in Austria can be <b>das Leiberl</b>; in Switzerland a jumper is often <b>der Pulli</b> and trousers are <b>die Hosen</b> (plural)." },
    { icon: "🙃", kind: "Klischee?", t: "« Germans wear socks with sandals. »", d: "Some do (it's comfortable!), and it has even become a fashion joke embraced by designers. But plenty of Germans would never be seen in them." }
  ],
  tips: [
    { icon: "📈", t: "Never mehr + adjective", d: "Always -er: [[eleganter]], [[interessanter]], [[teurer]] (not mehr elegant)." },
    { icon: "⚖️", t: "als ≠, wie =", d: "[[größer als]] (different) · [[so groß wie]] (the same)." },
    { icon: "❤️", t: "gern – lieber – am liebsten", d: "For what you prefer to <b>do</b>: [[Ich trage lieber Röcke.]]" }
  ],
  mistakes: [
    ["Die Jacke ist mehr schön.", "Die Jacke ist schöner.", "comparative: -er"],
    ["Er ist größer wie ich.", "Er ist größer als ich.", "comparative + als"],
    ["Sie ist so groß als ich.", "Sie ist so groß wie ich.", "so … wie"],
    ["Das ist am gutesten.", "Das ist am besten.", "gut – besser – am besten"],
    ["Ich trage gerner Jeans.", "Ich trage lieber Jeans.", "gern – lieber"],
    ["teuerer", "teurer", "teuer loses e"],
    ["Das Kleid steht mich gut.", "Das Kleid steht mir gut.", "stehen + Dativ"],
    ["Ich ziehe an die Jacke.", "Ich ziehe die Jacke an.", "prefix at the end"]
  ]
});
