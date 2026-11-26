// Lektion 14 · Wie findest du die Wohnung? (Menschen A1, Modul 5, book pp. 79–82: Wohnen)
// Topic: flats and houses · describing and rating a home · flat adverts · an e-mail about a new home
// Grammar: possessive articles sein / ihr (and the whole set) · Genitiv -s with names (Lisas Wohnung)
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l14", rubrique: 5, num: 14,
  title: "What do you think of the flat?",
  titleFr: "Wie findest du die Wohnung?",
  pages: "Book pp. 79–82 · Wohnen",
  opener: { fr: "Wie findest du Jonas' Wohnung? — Sie ist hell und gemütlich, aber sein Balkon ist sehr klein.", en: "What do you think of Jonas's flat? — It's bright and cosy, but his balcony is very small." },
  hero: { scene: "appartement", people: { "Jonas": "m5", "Lisa": "f1" } },
  situations: [
    ["🏠", "Wohnungen und Häuser", "[[die Wohnung]], [[das Haus]], [[das Zimmer]], [[die Küche]], [[das Bad]], [[der Balkon]], [[der Garten]]…"],
    ["⭐", "Bewerten", "rating: [[Wie findest du …?]] · [[Ich finde die Wohnung schön / zu teuer.]]"],
    ["📰", "Wohnungsanzeigen", "flat ads: [[3 Zi., 75 m², Miete 690 € + NK]]"],
    ["👫", "Sein oder ihr?", "[[Das ist Jonas. Das ist sein Balkon.]] · [[Das ist Lisa. Das ist ihre Küche.]]"],
    ["🧩", "Genitiv bei Namen", "[[Ottos Haus]] · [[Lisas Wohnung]] · [[Jonas' Zimmer]]"]
  ],
  goals: [
    "Name rooms and parts of a home: [[das Wohnzimmer]], [[das Schlafzimmer]], [[der Flur]], [[der Balkon]], [[der Keller]]…",
    "Describe and rate a home: [[Die Küche ist hell.]] · [[Wie findest du das Bad? — Ich finde es zu klein.]]",
    "Read flat adverts and their abbreviations: [[Zi.]], [[m²]], [[NK]], [[Kaution]], [[ab sofort]]",
    "Use the possessive articles [[sein]] (his / its) and [[ihr]] (her / their): [[sein Balkon]], [[ihre Wohnung]], [[ihr Garten]]",
    "Show ownership with a name + -s: [[Ottos Haus]], [[Lisas Zimmer]] (after -s / -x / -z: [[Jonas' Wohnung]])",
    "Write a short e-mail about your new home"
  ],
  glance: [
    ["🗣️", "Kommunikation", "describing and rating a home · flat ads · e-mail"],
    ["🧩", "Grammatik", "Possessivartikel sein / ihr (+ unser, euer, Ihr) · Ottos Haus"],
    ["🗂️", "Wortschatz", "rooms · types of homes · adjectives for homes"],
    ["🔊", "Aussprache", "the long and short ü / u: Küche, Flur · sein / ihr"],
    ["⭐", "The phrase to learn first", "[[Wie findest du die Wohnung? — Ich finde sie schön, aber zu teuer.]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "Jonas's new flat", titleFr: "Bei Jonas · Wie findest du meine Wohnung?",
      note: "Jonas shows Lisa his new flat. Listen to [[Wie findest du …?]] and to adjectives: [[hell]], [[gemütlich]], [[klein]], [[ruhig]].",
      scene: "appartement", people: { "Jonas": "m5", "Lisa": "f1" },
      lines: [
        ["Jonas", "Komm rein! Das ist meine neue Wohnung. Wie findest du sie?", "Come in! This is my new flat. What do you think of it?"],
        ["Lisa", "Wow, das Wohnzimmer ist aber hell! Und so groß!", "Wow, the living room is really bright! And so big!"],
        ["Jonas", "Ja, es hat zwei Fenster. Hier ist die Küche. Sie ist leider sehr klein.", "Yes, it has two windows. Here's the kitchen. Unfortunately it's very small."],
        ["Lisa", "Ach, das macht nichts. Du kochst ja nicht so oft. Und hast du einen Balkon?", "Oh, never mind. You don't cook that often anyway. And have you got a balcony?"],
        ["Jonas", "Ja, hier, vom Schlafzimmer. Er ist klein, aber sehr ruhig. Er geht nach hinten, zum Hof.", "Yes, here, off the bedroom. It's small but very quiet. It faces the back, the courtyard."],
        ["Lisa", "Ich finde die Wohnung toll! Richtig gemütlich.", "I think the flat's great! Really cosy."]
      ],
      glossary: [["Wie findest du …?", "What do you think of …?"], ["hell", "bright"], ["leider", "unfortunately"], ["Das macht nichts.", "Never mind."], ["ruhig", "quiet"], ["gemütlich", "cosy"]]
    },
    {
      id: "d2", n: 2, title: "Viewing a flat", titleFr: "Wohnungsbesichtigung · Wie hoch ist die Miete?",
      note: "Amaka and Yuki look at a bigger flat. Listen to rent words: [[die Miete]], [[die Nebenkosten]], [[die Kaution]], and to [[ihr]] (= their).",
      scene: "appartement", staff: "Herr Krüger", people: { "Herr Krüger": "m6", "Amaka": "f4", "Yuki": "f2" },
      lines: [
        ["Herr Krüger", "Guten Tag! Kommen Sie rein. Die Wohnung hat drei Zimmer, Küche, Bad und einen Balkon.", "Hello! Come in. The flat has three rooms, a kitchen, a bathroom and a balcony."],
        ["Amaka", "Wie groß ist die Wohnung?", "How big is the flat?"],
        ["Herr Krüger", "Achtzig Quadratmeter. Die Zimmer sind alle hell, und das Bad ist neu.", "Eighty square metres. The rooms are all bright, and the bathroom is new."],
        ["Yuki", "Und wie hoch ist die Miete?", "And how much is the rent?"],
        ["Herr Krüger", "Siebenhundertzwanzig Euro kalt, plus hundertachtzig Euro Nebenkosten.", "Seven hundred and twenty euros without bills, plus a hundred and eighty euros for service charges."],
        ["Amaka", "Hm, das ist nicht billig. Gibt es auch einen Keller?", "Hm, that's not cheap. Is there a cellar too?"],
        ["Herr Krüger", "Ja, und die Mieter dürfen auch den Garten benutzen. Ihr Garten ist sehr schön!", "Yes, and the tenants can use the garden too. Their garden is very nice!"],
        ["Yuki", "Wir überlegen es uns. Vielen Dank!", "We'll think about it. Thank you very much!"]
      ],
      glossary: [["die Miete", "the rent"], ["der Quadratmeter (m²)", "the square metre"], ["kalt / warm", "without / including heating and bills"], ["die Nebenkosten", "service charges, bills"], ["billig ↔ teuer", "cheap ↔ expensive"], ["der Keller", "the cellar"]]
    },
    {
      id: "d3", n: 3, title: "Whose bike is this?", titleFr: "Im Hausflur · Ist das sein Fahrrad?",
      note: "Malte helps Amaka carry boxes and meets a neighbour. Listen to [[sein]] (his) and [[ihr]] (her): the owner decides!",
      scene: "maison", people: { "Malte": "m2", "Frau Kaya": "f5", "Amaka": "f4" },
      lines: [
        ["Malte", "Entschuldigung, wem gehört das Fahrrad hier im Flur? Wir können nicht durch.", "Excuse me, whose bike is this in the hallway? We can't get through."],
        ["Frau Kaya", "Das ist Herrn Bauers Fahrrad. Sein Fahrrad steht immer hier.", "That's Mr Bauer's bike. His bike's always here."],
        ["Amaka", "Und der Kinderwagen?", "And the pram?"],
        ["Frau Kaya", "Das ist meiner. Oh, Entschuldigung! Ich stelle ihn in den Keller.", "That's mine. Oh, sorry! I'll put it in the cellar."],
        ["Malte", "Kein Problem. Wohnen Sie auch hier im dritten Stock?", "No problem. Do you live on the third floor too?"],
        ["Frau Kaya", "Nein, im zweiten. Meine Tochter Selin und ihr Hund wohnen mit mir. Herzlich willkommen im Haus!", "No, on the second. My daughter Selin and her dog live with me. A warm welcome to the building!"]
      ],
      glossary: [["Wem gehört …?", "Whose is …?"], ["der Flur", "the hallway"], ["Herrn Bauers Fahrrad", "Mr Bauer's bike"], ["sein Fahrrad", "his bike"], ["ihr Hund", "her dog"], ["Herzlich willkommen!", "Welcome!"]]
    },
    {
      id: "d4", n: 4, title: "Tomás's shared flat", titleFr: "Im Kurs · Wie wohnst du?",
      note: "Frau Lorenz asks the students how they live. Listen to types of homes: [[die WG]], [[das Hochhaus]], [[das Einfamilienhaus]], and to [[unser]].",
      scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Tomás": "m1", "Emre": "m3" },
      lines: [
        ["Frau Lorenz", "Tomás, wie wohnen Sie?", "Tomás, how do you live?"],
        ["Tomás", "Ich wohne in einer WG, mit drei Studenten. Jeder hat sein Zimmer, aber wir haben eine Küche und ein Bad zusammen.", "I live in a shared flat with three students. Everyone has their own room, but we share a kitchen and a bathroom."],
        ["Frau Lorenz", "Und funktioniert das gut?", "And does that work well?"],
        ["Tomás", "Meistens. Aber unser Bad ist oft besetzt! Und unsere Küche ist nie sauber.", "Mostly. But our bathroom is often occupied! And our kitchen is never clean."],
        ["Emre", "Ich wohne mit meiner Familie in einem Hochhaus, im neunten Stock. Wir haben einen tollen Blick über die Stadt.", "I live with my family in a tower block, on the ninth floor. We have a great view over the city."],
        ["Frau Lorenz", "Schön! Und gibt es einen Aufzug?", "Nice! And is there a lift?"],
        ["Emre", "Ja, zum Glück! Aber er ist manchmal kaputt.", "Yes, luckily! But it's sometimes broken."]
      ],
      glossary: [["die WG (Wohngemeinschaft)", "the shared flat"], ["besetzt", "occupied"], ["sauber ↔ schmutzig", "clean ↔ dirty"], ["das Hochhaus", "the tower block"], ["der Blick", "the view"], ["der Aufzug", "the lift, elevator"]]
    },
    {
      id: "d5", n: 5, title: "My dream house", titleFr: "Am Telefon · Mein Traumhaus",
      note: "Tomás tells his mother about Otto, his teacher's friend, and his amazing house. Listen to [[Ottos Haus]] and the compound nouns.",
      scene: "maison", people: { "Tomás": "m1", "Mamá": "f6" }, phone: ["Tomás", "Mamá"],
      lines: [
        ["Mamá", "Und, Tomás? Was hast du am Wochenende gemacht?", "So, Tomás? What did you do at the weekend?"],
        ["Tomás", "Ich war bei Otto, einem Freund von Frau Lorenz. Ottos Haus ist ein Traum, Mama!", "I was at Otto's, a friend of Frau Lorenz's. Otto's house is a dream, Mum!"],
        ["Mamá", "Wirklich? Wie ist es denn?", "Really? What's it like, then?"],
        ["Tomás", "Es ist alt, aus Holz, mitten im Wald. Es hat einen großen Garten mit Obstbäumen und eine Terrasse.", "It's old, made of wood, in the middle of the forest. It has a big garden with fruit trees and a terrace."],
        ["Mamá", "Und innen?", "And inside?"],
        ["Tomás", "Das Wohnzimmer hat einen Kamin, und die Küche ist riesig. Mein Traumhaus!", "The living room has a fireplace, and the kitchen is huge. My dream house!"]
      ],
      glossary: [["Ottos Haus", "Otto's house"], ["der Traum", "the dream"], ["aus Holz", "made of wood"], ["mitten im Wald", "in the middle of the forest"], ["der Kamin", "the fireplace"], ["riesig", "huge"]]
    }
  ],

  vocab: [
    { t: "die Wohnung", pl: "die Wohnungen", g: "f", en: "the flat, apartment", pic: "🏢", cat: "Wohnen" },
    { t: "das Haus", pl: "die Häuser", g: "n", en: "the house; building", pic: "🏠", cat: "Wohnen" },
    { t: "das Hochhaus", pl: "die Hochhäuser", g: "n", en: "the tower block", pic: "🏙️", cat: "Wohnen" },
    { t: "die WG", pl: "die WGs", g: "f", en: "the shared flat", pic: "👥", cat: "Wohnen", note: "= [[die Wohngemeinschaft]]" },
    { t: "die Miete", pl: "die Mieten", g: "f", en: "the rent", pic: "💶", cat: "Wohnen" },
    { t: "die Nebenkosten", g: "pl", en: "service charges, bills", pic: "🧾", cat: "Wohnen", note: "abbrev. [[NK]]" },
    { t: "der Vermieter", pl: "die Vermieter", g: "m", en: "the landlord", pic: "🔑", cat: "Wohnen", note: "[[die Vermieterin]]" },
    { t: "der Mieter", pl: "die Mieter", g: "m", en: "the tenant", pic: "🧍", cat: "Wohnen" },
    { t: "der Nachbar", pl: "die Nachbarn", g: "m", en: "the neighbour", pic: "👋", cat: "Wohnen", note: "[[die Nachbarin]]" },
    { t: "das Zimmer", pl: "die Zimmer", g: "n", en: "the room", pic: "🚪", cat: "Räume" },
    { t: "das Wohnzimmer", pl: "die Wohnzimmer", g: "n", en: "the living room", pic: "🛋️", cat: "Räume" },
    { t: "das Schlafzimmer", pl: "die Schlafzimmer", g: "n", en: "the bedroom", pic: "🛏️", cat: "Räume" },
    { t: "das Kinderzimmer", pl: "die Kinderzimmer", g: "n", en: "the children's room", pic: "🧸", cat: "Räume" },
    { t: "die Küche", pl: "die Küchen", g: "f", en: "the kitchen", pic: "🍳", cat: "Räume" },
    { t: "das Bad", pl: "die Bäder", g: "n", en: "the bathroom", pic: "🛁", cat: "Räume", note: "also [[das Badezimmer]]" },
    { t: "die Toilette", pl: "die Toiletten", g: "f", en: "the toilet", pic: "🚽", cat: "Räume", note: "also [[das WC]]" },
    { t: "der Flur", pl: "die Flure", g: "m", en: "the hallway", pic: "🚶", cat: "Räume" },
    { t: "der Balkon", pl: "die Balkone", g: "m", en: "the balcony", pic: "🌿", cat: "Räume" },
    { t: "die Terrasse", pl: "die Terrassen", g: "f", en: "the terrace", pic: "☀️", cat: "Räume" },
    { t: "der Garten", pl: "die Gärten", g: "m", en: "the garden", pic: "🌷", cat: "Räume" },
    { t: "der Keller", pl: "die Keller", g: "m", en: "the cellar", pic: "📦", cat: "Räume" },
    { t: "der Aufzug", pl: "die Aufzüge", g: "m", en: "the lift", pic: "🛗", cat: "Räume" },
    { t: "das Fenster", pl: "die Fenster", g: "n", en: "the window", pic: "🪟", cat: "Räume" },
    { t: "hell", en: "bright, light", pic: "☀️", cat: "Adjektive", note: "↔ [[dunkel]]" },
    { t: "dunkel", en: "dark", pic: "🌑", cat: "Adjektive" },
    { t: "ruhig", en: "quiet", pic: "🤫", cat: "Adjektive", note: "↔ [[laut]]" },
    { t: "laut", en: "loud, noisy", pic: "📢", cat: "Adjektive" },
    { t: "gemütlich", en: "cosy", pic: "🕯️", cat: "Adjektive" },
    { t: "billig", en: "cheap", pic: "🏷️", cat: "Adjektive", note: "↔ [[teuer]]" },
    { t: "teuer", en: "expensive", pic: "💰", cat: "Adjektive" },
    { t: "sauber", en: "clean", pic: "✨", cat: "Adjektive", note: "↔ [[schmutzig]]" },
    { t: "zentral", en: "central", pic: "📍", cat: "Adjektive" },
    { t: "modern", en: "modern", pic: "🆕", cat: "Adjektive" },
    { t: "finden", en: "to find; to think (opinion)", pic: "🤔", cat: "Verben", note: "[[Ich finde die Küche schön.]]" },
    { t: "mieten", en: "to rent", pic: "📝", cat: "Verben" },
    { t: "umziehen", en: "to move (house)", pic: "📦", cat: "Verben", note: "Perfekt: [[ist umgezogen]]" }
  ],

  grammar: [
    {
      id: "g-wohnung",
      title: "Describing a home: rooms, size and opinion",
      body: [
        "Rooms are compound nouns: [[wohnen]] + [[das Zimmer]] = [[das Wohnzimmer]], [[schlafen]] + [[das Zimmer]] = [[das Schlafzimmer]]. Size in square metres: [[Die Wohnung hat 75 Quadratmeter.]] ([[75 m²]]).",
        "Give your opinion with [[finden]] + noun (Akkusativ) + adjective: [[Ich finde die Küche zu klein.]] · [[Wie findest du den Balkon?]] Replace with a pronoun: [[Ich finde ihn super.]] (der → ihn), [[Ich finde sie schön.]] (die), [[Ich finde es zu teuer.]] (das).",
        "Make adjectives stronger or weaker: [[sehr hell]] · [[ziemlich groß]] · [[nicht so ruhig]] · [[zu teuer]] (too: negative!)."
      ],
      info: [
        { type: "floorplan", title: "🏠 Jonas's flat · tap a room or object · then play", plan: {
          rooms: [{ x: 10, y: 10, w: 190, h: 130, name: "Wohnzimmer", m2: 22, c: "#fff8ee" }, { x: 200, y: 10, w: 140, h: 130, name: "Schlafzimmer", m2: 14, c: "#eef6ff" }, { x: 340, y: 10, w: 50, h: 130, name: "Balkon", c: "#e6f5d8" }, { x: 10, y: 140, w: 110, h: 110, name: "Küche", m2: 7, c: "#f4fbe9" }, { x: 120, y: 140, w: 170, h: 110, name: "Flur", m2: 8, c: "#f6f1e7" }, { x: 290, y: 140, w: 100, h: 110, name: "Bad", m2: 5, c: "#f0f0f6" }],
          doors: [[95, 132, 34, 16], [230, 132, 34, 16], [112, 180, 16, 34], [282, 180, 16, 34], [333, 50, 14, 30], [190, 230, 40, 26]],
          windows: [[40, 6, 50, 8], [120, 6, 50, 8], [240, 6, 50, 8], [20, 246, 60, 8]],
          items: [{ id: "sofa", x: 60, y: 70, pic: "🛋️", name: "das Sofa", say: "das Sofa im Wohnzimmer" }, { id: "regal", x: 160, y: 50, pic: "📚", name: "das Regal" }, { id: "bett", x: 260, y: 70, pic: "🛏️", name: "das Bett", say: "das Bett im Schlafzimmer" }, { id: "pflanze", x: 365, y: 70, pic: "🪴", name: "die Pflanze", say: "die Pflanze auf dem Balkon" },
            { id: "herd", x: 60, y: 190, pic: "🍳", name: "der Herd", say: "der Herd in der Küche" }, { id: "garderobe", x: 190, y: 180, pic: "🧥", name: "die Garderobe", say: "die Garderobe im Flur" }, { id: "dusche", x: 340, y: 190, pic: "🚿", name: "die Dusche", say: "die Dusche im Bad" }] },
          quiz: [{ say: "Sie steht auf dem Balkon. Sie ist grün.", answer: "pflanze", en: "It's on the balcony. It's green." }, { say: "Er ist in der Küche. Man kocht da.", answer: "herd", en: "It's in the kitchen. You cook on it." }, { say: "Es steht im Schlafzimmer. Man schläft da.", answer: "bett", en: "It's in the bedroom. You sleep in it." }, { say: "Sie ist im Bad. Man duscht da.", answer: "dusche", en: "It's in the bathroom." }, { say: "Sie ist im Flur. Da hängen die Jacken.", answer: "garderobe", en: "It's in the hallway. Coats hang there." }, { say: "Es steht im Wohnzimmer, neben dem Fenster. Da stehen Bücher.", answer: "regal", en: "It's in the living room. Books are on it." }],
          note: "2 Zimmer, Küche, Bad, Balkon · 56 m² · Remember: [[im]] Wohnzimmer (das), [[in der]] Küche (die), [[auf dem]] Balkon." },
        { type: "scale", title: "🌡️ How strong? · zu means too (negative)", colors: ["#dcf2ee", "#d0263d"], items: [
          { v: 6, fr: "nicht so groß", en: "not so big", pic: "🤏" }, { v: 30, fr: "ziemlich groß", en: "quite big", pic: "🙂" }, { v: 58, fr: "sehr groß", en: "very big", pic: "😃" }, { v: 82, fr: "wirklich riesig!", en: "really huge!", pic: "🤩" }, { v: 97, fr: "zu groß", en: "too big", pic: "😩" }
        ], ends: ["schwach", "stark"] }
      ],
      widget: {
        type: "combo", label: "Wie findest du …? · pick a room and an opinion",
        rows: [{ k: "kueche", label: "🍳 die Küche" }, { k: "balkon", label: "🌿 der Balkon" }, { k: "bad", label: "🛁 das Bad" }],
        cols: [{ k: "toll", label: "😍 toll" }, { k: "klein", label: "😕 zu klein" }, { k: "hell", label: "☀️ sehr hell" }],
        out: {
          "kueche|toll": ["Ich finde die Küche toll. Ich finde sie toll.", "I think the kitchen is great.", "die Küche → <b>sie</b>"], "kueche|klein": ["Ich finde die Küche zu klein.", "I think the kitchen is too small."], "kueche|hell": ["Ich finde die Küche sehr hell.", "I think the kitchen is very bright."],
          "balkon|toll": ["Ich finde den Balkon toll. Ich finde ihn toll.", "I think the balcony is great.", "der → <b>den</b> / <b>ihn</b> (Akkusativ)"], "balkon|klein": ["Ich finde den Balkon zu klein.", "I think the balcony is too small."], "balkon|hell": ["Ich finde den Balkon sehr hell.", "I think the balcony is very bright."],
          "bad|toll": ["Ich finde das Bad toll. Ich finde es toll.", "I think the bathroom is great.", "das Bad → <b>es</b>"], "bad|klein": ["Ich finde das Bad zu klein.", "I think the bathroom is too small."], "bad|hell": ["Ich finde das Bad sehr hell.", "I think the bathroom is very bright."]
        }
      }
    },
    {
      id: "g-sein-ihr",
      title: "Possessive articles: [[sein]] (his) and [[ihr]] (her / their)",
      body: [
        "You know [[mein]] and [[dein]] (Lektion 3). The <b>owner</b> decides which word: a man or a der/das noun → [[sein]]; a woman or a die noun → [[ihr]]; several people → [[ihr]] too: [[Jonas und sein Balkon]] · [[Lisa und ihr Balkon]] · [[Die Kinder und ihr Zimmer]].",
        "The <b>thing</b> decides the ending (like [[ein]] / [[eine]]): [[sein Balkon]] (der), [[seine Küche]] (die), [[sein Bad]] (das), [[seine Zimmer]] (Pl.) · [[ihr Balkon]], [[ihre Küche]], [[ihr Bad]], [[ihre Zimmer]].",
        "The whole family: [[mein]], [[dein]], [[sein]] / [[ihr]] / [[sein]], [[unser]], [[euer]], [[ihr]], [[Ihr]] (formal). In the Akkusativ the masculine gets <b>-en</b>: [[Ich finde seinen Balkon toll.]]"
      ],
      info: [
        { type: "compare", title: "👨 sein or 👩 ihr? The owner decides", cols: [
          { head: "Jonas → sein", en: "his", color: "#2f6db5", mini: null, pic: "👨", lines: [["sein Balkon", "his balcony"], ["seine Küche", "his kitchen"], ["sein Bad", "his bathroom"], ["seine Zimmer", "his rooms"]] },
          { head: "Lisa → ihr", en: "her", color: "#d0263d", pic: "👩", lines: [["ihr Balkon", "her balcony"], ["ihre Küche", "her kitchen"], ["ihr Bad", "her bathroom"], ["ihre Zimmer", "her rooms"]] },
          { head: "Amaka & Yuki → ihr", en: "their", color: "#7b4fb5", pic: "👩👩", lines: [["ihr Balkon", "their balcony"], ["ihre Küche", "their kitchen"], ["ihr Bad", "their bathroom"], ["ihre Zimmer", "their rooms"]] }
        ], note: "English uses ‘its’ for things: [[Das Haus und sein Garten]] (das Haus → sein) · [[Die Stadt und ihr Rathaus]] (die Stadt → ihr)." },
        { type: "pattern", title: "📋 All possessive articles · owner + ending", rows: [
          ["ich →", { opts: ["mein"] }, "· du →", { opts: ["dein"] }, "· er / es →", { opts: ["sein"] }, "· sie →", { opts: ["ihr"] }],
          ["wir →", { opts: ["unser"] }, "· ihr →", { opts: ["euer"] }, "· sie →", { opts: ["ihr"] }, "· Sie →", { opts: ["Ihr"] }],
          ["+ ending:", { opts: ["sein Balkon (der)", "sein Bad (das)"], g: "m" }, { opts: ["seine Küche (die)", "seine Zimmer (Pl.)"], g: "f" }]
        ], note: "[[euer]] loses its e with an ending: [[eure Wohnung]]." }
      ],
      widget: {
        type: "combo", label: "Whose? · pick an owner and a thing",
        rows: [{ k: "jonas", label: "👨 Jonas" }, { k: "lisa", label: "👩 Lisa" }, { k: "wir", label: "👫 wir" }, { k: "sie", label: "👩👩 Amaka & Yuki" }],
        cols: [{ k: "balkon", label: "🌿 der Balkon" }, { k: "kueche", label: "🍳 die Küche" }, { k: "bad", label: "🛁 das Bad" }],
        out: {
          "jonas|balkon": ["Das ist sein Balkon.", "That's his balcony.", "Jonas → sein · der → –"], "jonas|kueche": ["Das ist seine Küche.", "That's his kitchen.", "die → seine"], "jonas|bad": ["Das ist sein Bad.", "That's his bathroom."],
          "lisa|balkon": ["Das ist ihr Balkon.", "That's her balcony.", "Lisa → ihr"], "lisa|kueche": ["Das ist ihre Küche.", "That's her kitchen.", "die → ihre"], "lisa|bad": ["Das ist ihr Bad.", "That's her bathroom."],
          "wir|balkon": ["Das ist unser Balkon.", "That's our balcony."], "wir|kueche": ["Das ist unsere Küche.", "That's our kitchen."], "wir|bad": ["Das ist unser Bad.", "That's our bathroom."],
          "sie|balkon": ["Das ist ihr Balkon.", "That's their balcony.", "two women → ihr (their)"], "sie|kueche": ["Das ist ihre Küche.", "That's their kitchen."], "sie|bad": ["Das ist ihr Bad.", "That's their bathroom."]
        }
      }
    },
    {
      id: "g-genitiv",
      title: "Names + -s: [[Ottos Haus]] · [[Lisas Wohnung]] · [[Jonas' Zimmer]]",
      body: [
        "To say whose something is, add <b>-s</b> to a name (<b>no apostrophe</b>, unlike English!): [[Ottos Haus]], [[Lisas Balkon]], [[Amakas Geburtstag]], [[Deutschlands Hauptstadt]].",
        "Names ending in <b>-s, -ß, -x, -z</b> just get an apostrophe: [[Jonas' Wohnung]], [[Max' Fahrrad]], [[Moritz' Zimmer]].",
        "In everyday speech you'll also hear [[von]] + name: [[das Haus von Otto]], [[die Wohnung von Jonas]], and the question [[Wem gehört …?]] / [[Wessen …?]]."
      ],
      info: [
        { type: "merge", title: "🧩 Name + s = owner", rows: [
          { a: "Otto", b: "s", r: "Ottos", ex: "Ottos Haus", en: "Otto's house" },
          { a: "Lisa", b: "s", r: "Lisas", ex: "Lisas Wohnung", en: "Lisa's flat" },
          { a: "Amaka", b: "s", r: "Amakas", ex: "Amakas Geburtstag", en: "Amaka's birthday" },
          { a: "Jonas", b: "'", r: "Jonas'", ex: "Jonas' Zimmer", en: "Jonas's room" },
          { a: "Frau Kaya", b: "s", r: "Frau Kayas", ex: "Frau Kayas Hund", en: "Mrs Kaya's dog" }
        ], note: "No apostrophe before the s: <b>Lisas</b>, not <i>Lisa's</i> (though you'll see it on shop signs!)." }
      ],
      widget: {
        type: "sort", label: "Correct or wrong?",
        cols: [{ k: "ok", label: "✅ richtig", color: "#1f8a4c" }, { k: "no", label: "❌ falsch", color: "#d0263d" }],
        items: [{ t: "Ottos Haus", k: "ok" }, { t: "Otto's Haus", k: "no" }, { t: "Jonas' Wohnung", k: "ok" }, { t: "Jonass Wohnung", k: "no" }, { t: "das Haus von Otto", k: "ok" }, { t: "das Otto Haus", k: "no" }, { t: "Lisas Balkon", k: "ok" }, { t: "Balkon Lisa", k: "no" }]
      }
    }
  ],

  expressions: [
    { fn: "Eine Wohnung beschreiben", fnEn: "describing a home", icon: "🏠", items: [
      ["Die Wohnung hat drei Zimmer, Küche und Bad.", "The flat has three rooms, a kitchen and a bathroom.", "std", true],
      ["Sie ist 75 Quadratmeter groß.", "It's 75 square metres.", "std"],
      ["Das Wohnzimmer ist hell und ruhig.", "The living room is bright and quiet.", "std", true],
      ["Es gibt einen Balkon / einen Garten.", "There's a balcony / a garden.", "std", true]
    ] },
    { fn: "Bewerten", fnEn: "giving an opinion", icon: "⭐", items: [
      ["Wie findest du die Wohnung / den Balkon?", "What do you think of the flat / the balcony?", "du", true],
      ["Wie finden Sie …?", "What do you think of …?", "sie"],
      ["Ich finde sie toll / gemütlich / zu teuer.", "I think it's great / cosy / too expensive.", "std", true],
      ["Das macht nichts.", "Never mind. / That doesn't matter.", "std"]
    ] },
    { fn: "Bei der Besichtigung", fnEn: "at a viewing", icon: "🔍", items: [
      ["Wie hoch ist die Miete?", "How much is the rent?", "std", true],
      ["Sind die Nebenkosten inklusive?", "Are the bills included?", "std"],
      ["Ab wann ist die Wohnung frei?", "From when is the flat free?", "std", true],
      ["Wir überlegen es uns.", "We'll think about it.", "std"]
    ] }
  ],

  sounds: {
    intro: "<b>ü</b> and <b>u</b> change meaning: [[die Küche]] (kitchen) vs [[der Kuchen]] (cake)! And listen to <b>sein</b> [zaɪn] (s like z) vs <b>ihr</b> [iːɐ] (long ee).",
    letters: [
      { l: "ü", name: "[ʏ] · Küche", tip: "Say ‘i’ and round your lips: [[die Küche]], [[die Tür]], [[der Aufzug]] → [[die Aufzüge]].", ex: ["die Küche", "die Tür", "die Aufzüge", "gemütlich"] },
      { l: "s- + vowel", name: "[z] · sein", tip: "At the start before a vowel, s sounds like English z: [[sein]], [[sauber]], [[das Sofa]].", ex: ["sein Balkon", "sauber", "das Sofa", "seine Küche"] },
      { l: "ihr", name: "[iːɐ]", tip: "Long ‘ee’ + a short ‘a’ sound: [[ihr]], [[ihre Wohnung]], [[Ihr Zimmer]].", ex: ["ihr", "ihre Küche", "Ihr Zimmer", "hier"] }
    ],
    pairs: [
      { a: ["die Küche", "the kitchen"], b: ["der Kuchen", "the cake"], note: "ü / u" },
      { a: ["sein Balkon", "his balcony"], b: ["ihr Balkon", "her balcony"], note: "sein / ihr" },
      { a: ["seine Küche", "his kitchen"], b: ["sein Bad", "his bathroom"], note: "-e / –" },
      { a: ["hell", "bright"], b: ["hält", "holds"], note: "" },
      { a: ["Lisas Haus", "Lisa's house"], b: ["Lisa ist zu Haus", "Lisa is at home"], note: "-s" }
    ]
  },
  classify: {
    label: "👂 his or her?", q: "Listen: whose is it — his (sein) or her (ihr)?",
    options: ["👨 his · sein", "👩 her · ihr"],
    items: [{ say: "Das ist sein Zimmer.", a: 0 }, { say: "Das ist ihre Küche.", a: 1 }, { say: "Seine Wohnung ist groß.", a: 0 }, { say: "Ihr Balkon ist klein.", a: 1 }, { say: "Ich finde seinen Garten toll.", a: 0 }, { say: "Ihre Nachbarn sind nett.", a: 1 }, { say: "Sein Bad ist neu.", a: 0 }, { say: "Ihr Hund ist laut.", a: 1 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Jonas' Küche ist sehr groß.", ok: false, explain: "« Sie ist leider sehr klein. »" },
    { type: "mcq", tag: "Dialog 1", q: "Wie ist der Balkon?", options: ["klein, aber ruhig", "groß und laut", "hell und groß"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Die Wohnung hat achtzig Quadratmeter.", ok: true },
    { type: "mcq", tag: "Dialog 2", q: "Wie hoch sind die Nebenkosten?", options: ["180 Euro", "720 Euro", "80 Euro"], answer: 0 },
    { type: "tf", tag: "Dialog 3", s: "Das Fahrrad im Flur gehört Frau Kaya.", ok: false, explain: "Es ist Herrn Bauers Fahrrad." },
    { type: "tf", tag: "Dialog 4", s: "Emre wohnt im neunten Stock.", ok: true },
    { type: "mcq", tag: "Dialog 5", q: "Wo ist Ottos Haus?", options: ["mitten im Wald", "im Zentrum", "am Meer"], answer: 0 },
    { type: "fill", tag: "sein / ihr", sentence: "Lisa wohnt in Leipzig. ___ Wohnung ist hell.", options: ["Ihre", "Seine", "Ihr"], answer: 0 },
    { type: "fill", tag: "sein / ihr", sentence: "Jonas hat einen Balkon. ___ Balkon ist klein.", options: ["Sein", "Seine", "Ihr"], answer: 0 },
    { type: "fill", tag: "sein / ihr", sentence: "Tomás findet ___ Küche schmutzig.", options: ["seine", "sein", "ihre"], answer: 0 },
    { type: "fill", tag: "sein / ihr", sentence: "Amaka und Yuki suchen eine Wohnung. ___ Wohnung ist zu klein.", options: ["Ihre", "Seine", "Unsere"], answer: 0 },
    { type: "fill", tag: "unser / euer", sentence: "Wir haben einen Garten. ___ Garten ist schön.", options: ["Unser", "Unsere", "Euer"], answer: 0 },
    { type: "fill", tag: "Akkusativ", sentence: "Ich finde ___ Balkon super.", options: ["seinen", "sein", "seine"], answer: 0 },
    { type: "fill", tag: "finden", sentence: "Wie findest du die Küche? — Ich finde ___ zu klein.", options: ["sie", "ihn", "es"], answer: 0 },
    { type: "fill", tag: "finden", sentence: "Wie findest du das Bad? — Ich finde ___ modern.", options: ["es", "sie", "ihn"], answer: 0 },
    { type: "type", tag: "Genitiv", q: "the flat of Lisa → ___ Wohnung", answers: ["Lisas", "Lisas Wohnung"] },
    { type: "type", tag: "Genitiv", q: "the room of Jonas → ___ Zimmer", answers: ["Jonas'", "Jonas' Zimmer", "Jonas’", "Jonas’ Zimmer"] },
    { type: "reply", tag: "Bewerten", prompt: "Wie findest du meine Wohnung?", options: ["Ich finde sie sehr gemütlich!", "Ich finde sie im dritten Stock.", "Sie findet mich toll."], answer: 0 },
    { type: "reply", tag: "Besichtigung", prompt: "Die Miete ist 900 Euro warm.", options: ["Hm, das ist ziemlich teuer.", "Das macht nichts, gern geschehen.", "Ich bin warm."], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "The flat has two rooms and a balcony.", words: ["Die", "Wohnung", "hat", "zwei", "Zimmer", "und", "einen", "Balkon."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "I think his kitchen is too small.", words: ["Ich", "finde", "seine", "Küche", "zu", "klein."] },
    { type: "mcq", tag: "Wortschatz", q: "Wo schläft man?", options: ["im Schlafzimmer", "im Flur", "im Keller"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "Das Gegenteil von « laut » ist …", options: ["ruhig", "hell", "billig"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "Plural: der Garten → die …", options: ["Gärten", "Gartens", "Gartenen"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What's the problem with the flat?", say: "Die Wohnung ist hell und schön, aber sie ist sehr laut. Sie liegt an einer großen Straße.", options: ["It's noisy.", "It's dark.", "It's too small."], answer: 0 },
    { type: "listen", tag: "Hören", q: "How much is the rent?", say: "Die Miete ist fünfhundertsechzig Euro, die Nebenkosten sind hundertzwanzig Euro.", options: ["560 €", "650 €", "120 €"], answer: 0 }
  ],

  roleplays: [
    { title: "🔍 Wohnungsbesichtigung", brief: "You're viewing a flat. Ask the landlord about it.", memo: ["Wie groß ist …?", "Wie hoch ist die Miete?", "Gibt es einen …?", "Ab wann …?"], partner: "m6", you: "f4",
      turns: [
        { them: "Guten Tag! Das ist die Wohnung. Bitte, kommen Sie rein.", themEn: "Hello! This is the flat. Please come in.", hint: "Ask how big the flat is.", you: "Guten Tag! Wie groß ist die Wohnung?", youEn: "Hello! How big is the flat?" },
        { them: "Sechzig Quadratmeter, zwei Zimmer.", themEn: "Sixty square metres, two rooms.", hint: "Ask about the rent.", you: "Und wie hoch ist die Miete?", youEn: "And how much is the rent?" },
        { them: "Sechshundert Euro warm.", themEn: "Six hundred euros including bills.", hint: "Ask if there's a balcony.", you: "Gibt es einen Balkon?", youEn: "Is there a balcony?" },
        { them: "Nein, leider nicht. Aber es gibt einen Garten.", themEn: "No, unfortunately not. But there's a garden.", hint: "Ask from when the flat is free.", you: "Ab wann ist die Wohnung frei?", youEn: "From when is the flat free?" }
      ] },
    { title: "🏠 Wie findest du …?", brief: "A friend shows you their new flat. Give your opinion.", memo: ["Ich finde … toll / gemütlich / zu klein", "Das macht nichts."], partner: "m5", you: "m3",
      turns: [
        { them: "Das ist mein Wohnzimmer. Wie findest du es?", themEn: "This is my living room. What do you think of it?", hint: "Very bright and cosy.", you: "Ich finde es sehr hell und gemütlich!", youEn: "I think it's very bright and cosy!" },
        { them: "Und hier ist die Küche. Sie ist ein bisschen klein.", themEn: "And here's the kitchen. It's a bit small.", hint: "Say it doesn't matter.", you: "Das macht nichts. Sie ist sehr modern.", youEn: "Never mind. It's very modern." },
        { them: "Und der Balkon?", themEn: "And the balcony?", hint: "You think it's great.", you: "Ich finde ihn toll!", youEn: "I think it's great!" }
      ] }
  ],

  projekte: [
    { title: "Projekt · Wohnungsanzeigen", intro: "Write an advert for your own flat (or a dream flat) and compare flats in class.",
      steps: [["Vorbereitung", ["Collect real or invented details: rooms, m², rent, Nebenkosten, balcony, floor, area.", "Learn the abbreviations: Zi., m², NK, EG, OG, ab sofort."]], ["Durchführung", ["Write an ad like the model (with abbreviations), then write it out in full sentences.", "Draw a small floor plan."]], ["Präsentation", ["Present your flat: [[Meine Wohnung hat … Zimmer. Sie ist … groß. Ich finde sie …]]", "The class votes for the best flat for a student, a family and a dog owner."]]],
      phrases: ["Die Wohnung hat …", "Sie ist … m² groß.", "Die Miete ist …", "Ich finde …"],
      model: { type: "card", style: "label", caption: "📰 A flat advert · tap a line to hear it in full", title: "SCHÖNE 3-ZI.-WHG. IN LEIPZIG-SÜD", sub: "ab sofort frei", rows: [["3 Zi., Kü., Bad, Balkon", "80 m²", "Drei Zimmer, Küche, Bad und Balkon, achtzig Quadratmeter"], ["2. OG, Aufzug", "", "im zweiten Obergeschoss, mit Aufzug"], ["Miete", "720 € + 180 € NK", "Die Miete ist siebenhundertzwanzig Euro plus hundertachtzig Euro Nebenkosten."], ["Kaution", "2 Monatsmieten", "Die Kaution ist zwei Monatsmieten."], ["Lage", "ruhig, zentral, nah am Park", "Die Wohnung liegt ruhig und zentral, nah am Park."]], foot: "Tel. 0341 / 55 66 77 · Herr Krüger" } }
  ],
  pruefung: {
    skill: "Lesen, Teil 2", title: "Goethe A1 reading part 2: adverts and web pages",
    about: "In <b>Lesen Teil 2</b> you read <b>two short adverts or web pages</b> and choose the one that fits a person's situation (a or b). For flats, check: <b>number of rooms, price, area, pets, date</b>.",
    tips: ["Underline the key need in the task (e.g. ‘with a garden’, ‘under 600 €’).", "Look for the abbreviations: [[NK]], [[warm]], [[kalt]], [[ab sofort]], [[Haustiere erlaubt]].", "Watch out for [[nicht]] / [[kein]] / [[nur]] in the adverts."],
    docs: [{ type: "card", style: "label", caption: "🏠 Two adverts", title: "WOHNUNGEN", sub: "a) und b)", rows: [["a) 2 Zi., 55 m²", "590 € warm, Balkon, keine Haustiere, ab 1. März"], ["b) 2 Zi., 60 m²", "650 € warm, Garten, Hunde erlaubt, ab sofort"]] }],
    items: [
      { type: "mcq", q: "Selin's mother has a dog. Which flat?", options: ["b", "a"], answer: 0, keepOrder: true, explain: "b: Hunde erlaubt" },
      { type: "mcq", q: "Yuki wants to pay under 600 €. Which flat?", options: ["a", "b"], answer: 0, keepOrder: true, explain: "a: 590 € warm" },
      { type: "mcq", q: "Tomás needs a flat now. Which one?", options: ["b", "a"], answer: 0, keepOrder: true, explain: "b: ab sofort" },
      { type: "mcq", q: "Jonas wants a garden. Which one?", options: ["b", "a"], answer: 0, keepOrder: true }
    ]
  },
  spiel: {
    title: "Wem gehört das? · whose is it?",
    intro: "Read the clue and choose the right possessive.",
    items: [
      { type: "mcq", q: "Lisa has a cat. It's ___ Katze.", options: ["ihre", "seine", "ihr"], answer: 0 },
      { type: "mcq", q: "Emre has a car. It's ___ Auto.", options: ["sein", "seine", "ihr"], answer: 0 },
      { type: "mcq", q: "The children have a room. It's ___ Zimmer.", options: ["ihr", "sein", "ihre"], answer: 0 },
      { type: "mcq", q: "We have a garden. It's ___ Garten.", options: ["unser", "unsere", "euer"], answer: 0 },
      { type: "mcq", q: "Otto has a house. It's ___ Haus.", options: ["Ottos", "Otto's", "Ottos'"], answer: 0 },
      { type: "mcq", q: "Herr Bauer has a bike. It's ___ Fahrrad.", options: ["sein", "ihr", "seine"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "bars", title: "📊 Renting or owning? Share of households that rent (approx.)", unit: " %", items: [
      { fr: "die Schweiz", en: "Switzerland", v: 58, pic: "🇨🇭" }, { fr: "Deutschland", en: "Germany", v: 53, pic: "🇩🇪" }, { fr: "Österreich", en: "Austria", v: 45, pic: "🇦🇹" }, { fr: "EU-Durchschnitt", en: "EU average", v: 31, pic: "🇪🇺" }
    ], source: "Rounded, approximate figures; exact values vary by survey and year.", note: "Germany and Switzerland are countries of renters: [[Die meisten Leute wohnen zur Miete.]]" }
  ],
  culture: [
    { icon: "🏢", kind: "Landeskunde", t: "Zur Miete wohnen", d: "In Germany and Switzerland, more than half of all households rent. Flats often come <b>without a kitchen</b>: tenants bring their own and take it with them when they move! Rent is given <b>kalt</b> (without heating and bills) or <b>warm</b> (with)." },
    { icon: "👥", kind: "Landeskunde", t: "Die WG", d: "Students and young professionals often live in a <b>WG</b> (Wohngemeinschaft). There's usually a <b>Putzplan</b> (cleaning rota) on the fridge. To get a room, you go to a <b>WG-Casting</b>: an interview with the flatmates!" },
    { icon: "🤫", kind: "Übrigens", t: "Die Hausordnung", d: "Many buildings have house rules: <b>Ruhezeit</b> (quiet time, often 10 p.m.–6 a.m. and on Sundays), when to clean the stairs, how to sort the rubbish. Neighbours take them seriously!" },
    { icon: "🇦🇹", kind: "D-A-CH", t: "Wien und der Gemeindebau", d: "In Vienna, a very large share of people live in city-owned or subsidised flats (<b>Gemeindebau</b>), which keeps rents relatively low. Switzerland says <b>die Wohnung</b> too, but rooms are counted with the kitchen differently: a <b>3,5-Zimmer-Wohnung</b> is common!" },
    { icon: "🙃", kind: "Klischee?", t: "« Every German owns a house with a garden. »", d: "No: Germany has one of the lowest home-ownership rates in Europe. In big cities like Berlin, Leipzig or Munich most people rent a flat in a <b>Mehrfamilienhaus</b>." }
  ],
  tips: [
    { icon: "👫", t: "Owner → word, thing → ending", d: "Owner: he → [[sein]], she / they → [[ihr]]. Thing: die / plural → add -e: [[seine Küche]], [[ihre Zimmer]]." },
    { icon: "✍️", t: "No apostrophe", d: "[[Lisas Wohnung]], not Lisa's. Only after s / x / z: [[Jonas' Zimmer]]." },
    { icon: "🔑", t: "kalt or warm?", d: "In ads, [[Miete kalt]] excludes heating and bills; [[warm]] includes them." }
  ],
  mistakes: [
    ["Lisa und sein Balkon", "Lisa und ihr Balkon", "owner female → ihr"],
    ["Jonas und ihre Küche", "Jonas und seine Küche", "owner male → sein"],
    ["Das ist seine Bad.", "Das ist sein Bad.", "das Bad → sein"],
    ["Lisa's Wohnung", "Lisas Wohnung", "no apostrophe"],
    ["Ich finde der Balkon toll.", "Ich finde den Balkon toll.", "finden + Akkusativ"],
    ["Wie findest du die Küche? — Ich finde es klein.", "Ich finde sie klein.", "die Küche → sie"],
    ["Die Wohnung hat 60 Meter.", "Die Wohnung hat 60 Quadratmeter.", "m² = Quadratmeter"],
    ["euere Wohnung", "eure Wohnung", "euer + -e → eure"]
  ]
});
