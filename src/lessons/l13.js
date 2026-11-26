// Lektion 13 · Wie komme ich zum Bahnhof? (Menschen A1, Modul 5, book pp. 75–78: Wege beschreiben)
// Topic: places and institutions in town · asking the way and giving directions · asking for help
// Grammar: local prepositions + Dativ (Wo? — in, an, auf, neben, vor, hinter, über, unter, zwischen) · zu / bei / von + Dativ
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l13", rubrique: 5, num: 13,
  title: "How do I get to the station?",
  titleFr: "Wie komme ich zum Bahnhof?",
  pages: "Book pp. 75–78 · Wege beschreiben",
  opener: { fr: "Entschuldigung, wie komme ich zum Hotel? — Gehen Sie geradeaus und dann die zweite Straße links.", en: "Excuse me, how do I get to the hotel? — Go straight on and then take the second street on the left." },
  hero: { scene: "ville", people: { "Emre": "m3", "Herr Schulz": "m4", "Frau Schulz": "f6" } },
  situations: [
    ["🏙️", "In der Stadt", "places: [[der Bahnhof]], [[die Post]], [[die Bank]], [[das Rathaus]], [[das Museum]], [[die Apotheke]], [[das Krankenhaus]]…"],
    ["🧭", "Nach dem Weg fragen", "[[Entschuldigung, wie komme ich zum Bahnhof?]] · [[Wo ist hier eine Apotheke?]]"],
    ["➡️", "Den Weg beschreiben", "[[Gehen Sie geradeaus.]] · [[Nehmen Sie die erste Straße rechts.]] · [[Es ist auf der linken Seite.]]"],
    ["📍", "Wo ist …?", "position: [[neben der Post]], [[vor dem Bahnhof]], [[zwischen der Bank und dem Café]]"],
    ["🧩", "Präpositionen + Dativ", "[[der]] → [[dem]], [[die]] → [[der]], [[das]] → [[dem]] · [[zu dem]] = [[zum]], [[zu der]] = [[zur]]"]
  ],
  goals: [
    "Name places and institutions in town with their articles",
    "Ask the way politely: [[Entschuldigung, wie komme ich zum Rathaus?]] · [[Ist das weit?]]",
    "Give and understand directions: [[geradeaus]], [[links]], [[rechts]], [[die erste / zweite Straße]], [[bis zur Ampel]], [[über die Kreuzung]]",
    "Say where something is with prepositions + <b>Dativ</b>: [[Die Bank ist neben dem Kino.]] · [[Das Café ist an der Ecke.]]",
    "Use [[zum]] / [[zur]] for destinations: [[zum Bahnhof]], [[zur Post]]",
    "Ask for help and thank someone: [[Können Sie mir helfen?]] · [[Vielen Dank! — Gern geschehen.]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "asking the way · giving directions · asking for help"],
    ["🧩", "Grammatik", "Wo? + Dativ: in, an, auf, neben, vor, hinter, über, unter, zwischen · zum / zur · beim · vom"],
    ["🗂️", "Wortschatz", "places in town · directions · street words"],
    ["🔊", "Aussprache", "the ending -m vs -n: dem / den · the ch in rechts, nächste"],
    ["⭐", "The phrase to learn first", "[[Entschuldigung, wie komme ich zum Bahnhof? — Immer geradeaus, dann links. — Vielen Dank!]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "Where's the hotel?", titleFr: "Am Bahnhof · Wie kommen wir zum Hotel?",
      note: "An older couple from Hamburg asks Emre the way. Listen to the directions and to [[zum]] (zu + dem).",
      scene: "ville", people: { "Herr Schulz": "m4", "Emre": "m3", "Frau Schulz": "f6" },
      lines: [
        ["Herr Schulz", "Entschuldigung, können Sie uns helfen? Wie kommen wir zum Hotel Parkblick?", "Excuse me, can you help us? How do we get to the Hotel Parkblick?"],
        ["Emre", "Zum Hotel Parkblick? Gehen Sie hier die Hauptstraße immer geradeaus.", "To the Hotel Parkblick? Go straight along the main street here."],
        ["Frau Schulz", "Immer geradeaus. Und dann?", "Straight on. And then?"],
        ["Emre", "Dann nehmen Sie die zweite Straße links, die Schillerstraße. Gehen Sie bis zur Goethestraße.", "Then take the second street on the left, Schillerstraße. Go as far as Goethestraße."],
        ["Herr Schulz", "Ist das weit?", "Is it far?"],
        ["Emre", "Nein, nur zehn Minuten zu Fuß. Das Hotel ist auf der rechten Seite, gegenüber vom Rathaus.", "No, only ten minutes on foot. The hotel is on the right, opposite the town hall."],
        ["Frau Schulz", "Vielen Dank!", "Thank you very much!"],
        ["Emre", "Gern geschehen! Einen schönen Aufenthalt!", "You're welcome! Enjoy your stay!"]
      ],
      glossary: [["Wie komme ich zum …?", "How do I get to the …?"], ["geradeaus", "straight on"], ["die zweite Straße links", "the second street on the left"], ["bis zur …", "as far as the …"], ["gegenüber vom Rathaus", "opposite the town hall"], ["Gern geschehen!", "You're welcome!"]]
    },
    {
      id: "d2", n: 2, title: "Is there a pharmacy near here?", titleFr: "In der Stadt · Wo ist hier eine Apotheke?",
      note: "Yuki has a headache and needs a pharmacy. Listen to the prepositions with the Dativ: [[an der Ecke]], [[neben dem Supermarkt]].",
      scene: "rue", people: { "Yuki": "f2", "Passantin": "f5" },
      lines: [
        ["Yuki", "Entschuldigung, ist hier in der Nähe eine Apotheke?", "Excuse me, is there a pharmacy near here?"],
        ["Passantin", "Ja, gleich da vorne, an der Ecke. Neben dem Supermarkt.", "Yes, just up ahead, on the corner. Next to the supermarket."],
        ["Yuki", "Neben dem Supermarkt … Und muss ich über die Straße?", "Next to the supermarket … And do I have to cross the road?"],
        ["Passantin", "Ja, gehen Sie hier an der Ampel über die Straße. Dann sehen Sie sie schon.", "Yes, cross the road here at the traffic lights. Then you'll see it."],
        ["Yuki", "Ist sie jetzt geöffnet?", "Is it open now?"],
        ["Passantin", "Ich glaube, bis acht Uhr. Gute Besserung!", "I think until eight. Get well soon!"]
      ],
      glossary: [["in der Nähe", "nearby"], ["an der Ecke", "on the corner"], ["neben dem Supermarkt", "next to the supermarket"], ["die Ampel", "the traffic lights"], ["über die Straße gehen", "to cross the road"]]
    },
    {
      id: "d3", n: 3, title: "At the tourist information", titleFr: "In der Touristeninformation · Haben Sie einen Stadtplan?",
      note: "Tomás's parents visit Leipzig. Tomás asks at the tourist office. Listen to [[im]] (in dem), [[am]] (an dem), [[zur]] and [[vom]].",
      scene: "kiosque", staff: "Mitarbeiterin", people: { "Mitarbeiterin": "f7", "Tomás": "m1" },
      lines: [
        ["Tomás", "Guten Tag! Haben Sie einen Stadtplan für meine Eltern? Auf Spanisch?", "Hello! Do you have a city map for my parents? In Spanish?"],
        ["Mitarbeiterin", "Ja, hier, bitte. Der Plan ist kostenlos.", "Yes, here you are. The map is free."],
        ["Tomás", "Danke. Wo ist das Bach-Museum?", "Thanks. Where's the Bach Museum?"],
        ["Mitarbeiterin", "Am Thomaskirchhof, direkt gegenüber von der Thomaskirche. Schauen Sie, hier auf dem Plan.", "On the Thomaskirchhof, directly opposite St Thomas Church. Look, here on the map."],
        ["Tomás", "Und wie kommen wir vom Museum zur Oper?", "And how do we get from the museum to the opera?"],
        ["Mitarbeiterin", "Zu Fuß. Gehen Sie über den Markt und dann immer geradeaus bis zum Augustusplatz. Die Oper ist auf dem Platz.", "On foot. Walk across the market square and then straight on to Augustusplatz. The opera house is on the square."]
      ],
      glossary: [["der Stadtplan", "the city map"], ["kostenlos", "free (of charge)"], ["gegenüber von", "opposite"], ["vom Museum zur Oper", "from the museum to the opera"], ["der Platz", "the square"]]
    },
    {
      id: "d4", n: 4, title: "How do I find your flat?", titleFr: "Am Telefon · Wie finde ich dich?",
      note: "Malte is coming to Amaka's for the first time. Listen to where things are: [[vor dem Haus]], [[zwischen der Bäckerei und dem Café]], [[im dritten Stock]].",
      scene: "rue", people: { "Malte": "m2", "Amaka": "f4" }, phone: ["Malte", "Amaka"],
      lines: [
        ["Malte", "Amaka, ich bin an der Haltestelle Lindenstraße. Wie komme ich zu dir?", "Amaka, I'm at the Lindenstraße stop. How do I get to your place?"],
        ["Amaka", "Siehst du die Bäckerei? Geh an der Bäckerei vorbei und dann die nächste Straße rechts.", "Can you see the bakery? Go past the bakery and then take the next street on the right."],
        ["Malte", "Okay, ich bin jetzt in der Lindenstraße. Welche Hausnummer?", "OK, I'm in Lindenstraße now. Which house number?"],
        ["Amaka", "Nummer zwölf. Das Haus ist zwischen der Bäckerei und dem Café. Vor dem Haus steht ein grünes Fahrrad.", "Number twelve. The building is between the bakery and the café. There's a green bike in front of the building."],
        ["Malte", "Ah, ich sehe es! Und wo wohnst du?", "Ah, I can see it! And where do you live?"],
        ["Amaka", "Im dritten Stock, links. Klingel bei Okafor!", "On the third floor, on the left. Ring the bell marked Okafor!"]
      ],
      glossary: [["Wie komme ich zu dir?", "How do I get to your place?"], ["an … vorbei", "past …"], ["zwischen … und …", "between … and …"], ["vor dem Haus", "in front of the building"], ["im dritten Stock", "on the third floor"], ["klingeln", "to ring (the bell)"]]
    },
    {
      id: "d5", n: 5, title: "Where are my keys?", titleFr: "Zu Hause · Wo ist mein Schlüssel?",
      note: "Lisa is late and can't find her keys. Listen to prepositions with furniture: [[auf dem Tisch]], [[unter dem Sofa]], [[in der Tasche]].",
      scene: "appartement", people: { "Lisa": "f1", "Jonas": "m5" },
      lines: [
        ["Lisa", "Jonas, wo ist mein Schlüssel? Ich muss los!", "Jonas, where's my key? I have to go!"],
        ["Jonas", "Liegt er nicht auf dem Tisch?", "Isn't it on the table?"],
        ["Lisa", "Nein, auf dem Tisch ist nur die Zeitung. Und in der Tasche ist er auch nicht.", "No, there's only the newspaper on the table. And it's not in my bag either."],
        ["Jonas", "Hast du unter dem Sofa geschaut? Da ist doch immer alles!", "Have you looked under the sofa? Everything always ends up there!"],
        ["Lisa", "Nein … Ah, hier! Er ist hinter dem Kissen. Danke!", "No … Ah, here! It's behind the cushion. Thanks!"],
        ["Jonas", "Und deine Brille? Die ist über dir, auf dem Kopf!", "And your glasses? They're above you, on your head!"]
      ],
      glossary: [["der Schlüssel", "the key"], ["auf dem Tisch", "on the table"], ["unter dem Sofa", "under the sofa"], ["hinter dem Kissen", "behind the cushion"], ["über", "above"]]
    }
  ],

  vocab: [
    { t: "der Bahnhof", pl: "die Bahnhöfe", g: "m", en: "the station", pic: "🚉", cat: "Orte", note: "[[zum Bahnhof]]" },
    { t: "die Post", g: "f", en: "the post office", pic: "📮", cat: "Orte", note: "[[zur Post]]" },
    { t: "die Bank", pl: "die Banken", g: "f", en: "the bank", pic: "🏦", cat: "Orte", note: "careful: [[die Bank]] (bench) pl. [[die Bänke]]" },
    { t: "das Rathaus", pl: "die Rathäuser", g: "n", en: "the town hall", pic: "🏛️", cat: "Orte" },
    { t: "das Museum", pl: "die Museen", g: "n", en: "the museum", pic: "🖼️", cat: "Orte" },
    { t: "die Apotheke", pl: "die Apotheken", g: "f", en: "the pharmacy", pic: "💊", cat: "Orte" },
    { t: "das Krankenhaus", pl: "die Krankenhäuser", g: "n", en: "the hospital", pic: "🏥", cat: "Orte" },
    { t: "die Polizei", g: "f", en: "the police", pic: "🚓", cat: "Orte" },
    { t: "das Hotel", pl: "die Hotels", g: "n", en: "the hotel", pic: "🏨", cat: "Orte" },
    { t: "die Kirche", pl: "die Kirchen", g: "f", en: "the church", pic: "⛪", cat: "Orte" },
    { t: "die Schule", pl: "die Schulen", g: "f", en: "the school", pic: "🏫", cat: "Orte" },
    { t: "der Supermarkt", pl: "die Supermärkte", g: "m", en: "the supermarket", pic: "🛒", cat: "Orte" },
    { t: "die Bäckerei", pl: "die Bäckereien", g: "f", en: "the bakery", pic: "🥨", cat: "Orte" },
    { t: "das Kino", pl: "die Kinos", g: "n", en: "the cinema", pic: "🎬", cat: "Orte" },
    { t: "der Park", pl: "die Parks", g: "m", en: "the park", pic: "🌳", cat: "Orte" },
    { t: "die Touristeninformation", pl: "die Touristeninformationen", g: "f", en: "the tourist office", pic: "ℹ️", cat: "Orte" },
    { t: "die Straße", pl: "die Straßen", g: "f", en: "the street, road", pic: "🛣️", cat: "Auf der Straße" },
    { t: "der Platz", pl: "die Plätze", g: "m", en: "the square", pic: "⛲", cat: "Auf der Straße" },
    { t: "die Ecke", pl: "die Ecken", g: "f", en: "the corner", pic: "📐", cat: "Auf der Straße", note: "[[an der Ecke]]" },
    { t: "die Ampel", pl: "die Ampeln", g: "f", en: "the traffic lights", pic: "🚦", cat: "Auf der Straße" },
    { t: "die Kreuzung", pl: "die Kreuzungen", g: "f", en: "the crossroads", pic: "✚", cat: "Auf der Straße" },
    { t: "die Brücke", pl: "die Brücken", g: "f", en: "the bridge", pic: "🌉", cat: "Auf der Straße" },
    { t: "der Stadtplan", pl: "die Stadtpläne", g: "m", en: "the city map", pic: "🗺️", cat: "Auf der Straße" },
    { t: "der Weg", pl: "die Wege", g: "m", en: "the way, path", pic: "🧭", cat: "Auf der Straße" },
    { t: "geradeaus", en: "straight on", pic: "⬆️", cat: "Richtungen" },
    { t: "links", en: "(on the) left", pic: "⬅️", cat: "Richtungen", note: "[[auf der linken Seite]]" },
    { t: "rechts", en: "(on the) right", pic: "➡️", cat: "Richtungen", note: "[[die erste Straße rechts]]" },
    { t: "weit", en: "far", pic: "🔭", cat: "Richtungen", note: "[[Ist das weit?]]" },
    { t: "in der Nähe", en: "nearby", pic: "📍", cat: "Richtungen" },
    { t: "gegenüber", en: "opposite", pic: "↔️", cat: "Richtungen", note: "[[gegenüber vom Rathaus]]" },
    { t: "der Schlüssel", pl: "die Schlüssel", g: "m", en: "the key", pic: "🔑", cat: "Zu Hause" },
    { t: "das Kissen", pl: "die Kissen", g: "n", en: "the cushion, pillow", pic: "🛋️", cat: "Zu Hause" },
    { t: "der Stock", pl: "die Stockwerke", g: "m", en: "the floor, storey", pic: "🏢", cat: "Zu Hause", note: "[[im zweiten Stock]]" },
    { t: "helfen", en: "to help", pic: "🤝", cat: "Verben", note: "[[du hilfst]] · [[Können Sie mir helfen?]]" },
    { t: "suchen", en: "to look for", pic: "🔍", cat: "Verben" },
    { t: "finden", en: "to find", pic: "🎯", cat: "Verben" }
  ],

  grammar: [
    {
      id: "g-weg",
      title: "Asking the way and giving directions",
      body: [
        "Ask politely: [[Entschuldigung, wie komme ich zum Bahnhof?]] · [[Wo ist hier eine Apotheke?]] · [[Gibt es hier in der Nähe eine Bank?]] · [[Ist das weit?]]",
        "Give directions with the <b>Sie</b> imperative (verb first, then [[Sie]]): [[Gehen Sie geradeaus.]] · [[Nehmen Sie die erste Straße links.]] · [[Gehen Sie über die Kreuzung.]] To a friend: [[Geh geradeaus.]] · [[Nimm die zweite Straße rechts.]]",
        "Say where it is: [[Es ist auf der linken / rechten Seite.]] · [[an der Ecke]] · [[gegenüber vom Rathaus]] · [[bis zur Ampel]] · [[an … vorbei]]."
      ],
      info: [
        { type: "map", title: "🗺️ Stadtplan · tap a place · then play « Wo bin ich? »", map: {
          streets: [{ p: [[0, 138], [400, 138]], name: "Hauptstraße", dx: -120, dy: 13, w: 14 }, { p: [[156, 0], [156, 260]], name: "Bahnhofstraße", dy: 82 }, { p: [[156, 46], [400, 46]], name: "Goethestraße" }, { p: [[312, 46], [312, 260]], name: "Schillerstraße", dy: 70 }, { p: [[156, 230], [312, 230]], name: "Parkweg" }],
          parks: [[164, 190, 140, 32]],
          places: [
            { id: "bahnhof", name: "Bahnhof", pic: "🚉", x: 26, y: 186, say: "der Bahnhof" },
            { id: "supermarkt", name: "Supermarkt", pic: "🛒", x: 100, y: 102, say: "der Supermarkt" },
            { id: "schule", name: "Schule", pic: "🏫", x: 100, y: 176, say: "die Schule" },
            { id: "post", name: "Post", pic: "📮", x: 182, y: 104, say: "die Post" },
            { id: "rathaus", name: "Rathaus", pic: "🏛️", x: 264, y: 78, say: "das Rathaus" },
            { id: "hotel", name: "Hotel", pic: "🏨", x: 350, y: 78, say: "das Hotel" },
            { id: "apotheke", name: "Apotheke", pic: "💊", x: 284, y: 168, say: "die Apotheke" },
            { id: "museum", name: "Museum", pic: "🖼️", x: 352, y: 198, say: "das Museum" }
          ],
          here: [30, 138],
          route: [[30, 138], [312, 138], [312, 46], [338, 46]]
        },
          steps: [
            { mini: "toutdroit", fr: "Gehen Sie die Hauptstraße immer geradeaus.", en: "Go straight along the main street." },
            { mini: "gauche", fr: "Nehmen Sie die zweite Straße links, die Schillerstraße.", en: "Take the second street on the left, Schillerstraße." },
            { mini: "toutdroit", fr: "Gehen Sie bis zur Goethestraße.", en: "Go as far as Goethestraße." },
            { mini: "droite", fr: "Das Hotel ist auf der rechten Seite, gegenüber vom Rathaus.", en: "The hotel is on the right, opposite the town hall." }
          ],
          quiz: [
            { say: "Gehen Sie geradeaus und nehmen Sie die erste Straße links. Es ist gleich auf der rechten Seite.", answer: "post", en: "Straight on, first left, right away on the right." },
            { say: "Nehmen Sie die zweite Straße rechts. Es ist auf der linken Seite, vor dem Parkweg.", answer: "museum", en: "Second right; on the left, before Parkweg." },
            { say: "Gehen Sie immer geradeaus bis zur Schillerstraße. Es ist an der Ecke, auf der rechten Seite.", answer: "apotheke", en: "Straight on to Schillerstraße; on the corner, on the right." },
            { say: "Nehmen Sie die zweite Straße links und gehen Sie bis zur Goethestraße. Es ist gegenüber vom Rathaus.", answer: "hotel", en: "Second left to Goethestraße; opposite the town hall." },
            { say: "Gehen Sie geradeaus. Er ist auf der linken Seite, vor der ersten Kreuzung.", answer: "supermarkt", en: "Straight on; on the left, before the first crossroads." },
            { say: "Gehen Sie geradeaus. Sie ist auf der rechten Seite, vor der ersten Kreuzung.", answer: "schule", en: "Straight on; on the right, before the first crossroads." }
          ],
          note: "You start at the red dot (<b>Sie sind hier</b>), walking east (→). Remember: <b>links</b> and <b>rechts</b> depend on which way you're walking!" }
      ],
      widget: {
        type: "sort", label: "Asking or answering?",
        cols: [{ k: "q", label: "🙋 asking the way", color: "#2f6db5" }, { k: "a", label: "🧭 giving directions", color: "#0f7b6c" }],
        items: [{ t: "Wie komme ich zur Post?", k: "q" }, { t: "Nehmen Sie die erste Straße rechts.", k: "a" }, { t: "Ist das weit?", k: "q" }, { t: "Es ist an der Ecke.", k: "a" }, { t: "Gibt es hier eine Bank?", k: "q" }, { t: "Gehen Sie über die Kreuzung.", k: "a" }, { t: "Immer geradeaus, dann links.", k: "a" }, { t: "Wo ist hier eine Apotheke?", k: "q" }]
      }
    },
    {
      id: "g-wo-dativ",
      title: "Wo? + Dativ: [[in]], [[an]], [[auf]], [[neben]], [[vor]], [[hinter]], [[über]], [[unter]], [[zwischen]]",
      body: [
        "To say <b>where</b> something is (question [[Wo?]]), these nine prepositions take the <b>Dativ</b>: [[Das Café ist neben der Bank.]] · [[Der Schlüssel liegt unter dem Sofa.]]",
        "Dativ articles: <b>der → dem</b>, <b>die → der</b>, <b>das → dem</b>, plural <b>die → den</b> (+ <b>-n</b> on the noun): [[vor dem Bahnhof]], [[an der Ampel]], [[neben dem Kino]], [[zwischen den Häusern]]. Same with ein / kein: [[neben einem Café]], [[in einer Straße]].",
        "Short forms: [[in dem]] → [[im]] ([[im Park]]), [[an dem]] → [[am]] ([[am Bahnhof]]). Use [[an]] for edges and vertical things ([[an der Ecke]], [[an der Wand]]), [[auf]] for on top / open spaces ([[auf dem Tisch]], [[auf dem Platz]]), [[in]] for inside ([[in der Tasche]])."
      ],
      info: [
        { type: "minis", title: "📦 Where's the ball? · tap a picture", items: [
          { mini: "dans", fr: "in der Kiste", en: "in the box" }, { mini: "sur", fr: "auf dem Tisch", en: "on the table" }, { mini: "sous", fr: "unter dem Tisch", en: "under the table" },
          { mini: "devant", fr: "vor dem Haus", en: "in front of the house" }, { mini: "derriere", fr: "hinter dem Haus", en: "behind the house" }, { mini: "acote", fr: "neben dem Haus", en: "next to the house" }
        ] },
        { type: "gender", title: "🎨 Dativ: the article changes", cols: [
          { g: "m", badge: "der → dem", head: "maskulin", items: [["vor dem Bahnhof", "in front of the station"], ["neben dem Supermarkt", "next to the supermarket"], ["am Platz", "on the square (an + dem)"]] },
          { g: "f", badge: "die → der", head: "feminin", items: [["an der Ecke", "on the corner"], ["neben der Post", "next to the post office"], ["in der Tasche", "in the bag"]] },
          { g: "n", badge: "das → dem", head: "neutral", items: [["im Kino", "in the cinema (in + dem)"], ["hinter dem Rathaus", "behind the town hall"], ["auf dem Sofa", "on the sofa"]] },
          { g: "pl", badge: "die → den …n", head: "Plural", items: [["zwischen den Häusern", "between the houses"], ["in den Straßen", "in the streets"]], note: "plural noun + <b>-n</b>" }
        ] }
      ],
      widget: {
        type: "artikel", label: "Wo ist der Ball? · pick an article and a place (Dativ)", kinds: ["def", "ein"], cases: ["dat"], frames: { dat: "Der Ball ist neben {x}." },
        nouns: [{ t: "Tisch", g: "m", pl: "Tische", pic: "🪑", en: "table" }, { t: "Sofa", g: "n", pl: "Sofas", pic: "🛋️", en: "sofa" }, { t: "Tasche", g: "f", pl: "Taschen", pic: "👜", en: "bag" }, { t: "Bahnhof", g: "m", pl: "Bahnhöfe", pic: "🚉", en: "station" }, { t: "Kirche", g: "f", pl: "Kirchen", pic: "⛪", en: "church" }, { t: "Haus", g: "n", pl: "Häuser", pic: "🏠", en: "house" }]
      }
    },
    {
      id: "g-zum",
      title: "Where to? [[zum Bahnhof]] · [[zur Post]] · from where? [[vom Museum]] · at: [[beim Arzt]]",
      body: [
        "[[zu]] (to), [[von]] (from) and [[bei]] (at someone's / near) <b>always</b> take the Dativ, whatever the question.",
        "They melt with the article: [[zu dem]] → <b>[[zum]]</b>, [[zu der]] → <b>[[zur]]</b>, [[von dem]] → <b>[[vom]]</b>, [[bei dem]] → <b>[[beim]]</b>: [[Wie komme ich zum Rathaus?]] · [[Ich gehe zur Bank.]] · [[vom Bahnhof zum Hotel]] · [[Ich bin beim Arzt.]]",
        "With people: [[zu]] / [[bei]] + person: [[Ich gehe zu Amaka.]] (to her place) · [[Ich bin bei Amaka.]] (at her place) · [[Komm zu mir!]]"
      ],
      info: [
        { type: "merge", title: "🧩 Preposition + article = one word", rows: [
          { a: "zu", b: "dem", r: "zum", g: "m", ex: "zum Bahnhof", en: "to the station" },
          { a: "zu", b: "der", r: "zur", g: "f", ex: "zur Post", en: "to the post office" },
          { a: "zu", b: "dem", r: "zum", g: "n", ex: "zum Museum", en: "to the museum" },
          { a: "von", b: "dem", r: "vom", g: "n", ex: "vom Rathaus", en: "from the town hall" },
          { a: "bei", b: "dem", r: "beim", g: "m", ex: "beim Bäcker", en: "at the baker's" },
          { a: "in", b: "dem", r: "im", g: "m", ex: "im Park", en: "in the park" },
          { a: "an", b: "dem", r: "am", g: "m", ex: "am Bahnhof", en: "at the station" }
        ], note: "zu + <b>die</b> Post? No: zu needs the <b>Dativ</b> → zu <b>der</b> → <b>zur</b> Post." }
      ],
      widget: {
        type: "contract", label: "Präposition + Artikel · pick a preposition and a place",
        preps: [{ p: "zu", frame: "Wie komme ich", end: "?", en: "zu + Dativ: where to" }, { p: "von", frame: "Ich komme gerade", end: ".", en: "von + Dativ: where from" }, { p: "in", frame: "Ich warte", end: ".", en: "in + Dativ: where (inside)" }, { p: "an", frame: "Wir treffen uns", end: ".", en: "an + Dativ: where (at)" }, { p: "neben", frame: "Das Café ist", end: ".", en: "neben + Dativ: next to (no short form)" }],
        nouns: [{ t: "Bahnhof", g: "m", pic: "🚉" }, { t: "Post", g: "f", pic: "📮" }, { t: "Museum", g: "n", pic: "🖼️" }, { t: "Kirche", g: "f", pic: "⛪" }, { t: "Park", g: "m", pic: "🌳" }, { t: "Rathaus", g: "n", pic: "🏛️" }]
      }
    }
  ],

  expressions: [
    { fn: "Nach dem Weg fragen", fnEn: "asking the way", icon: "🙋", items: [
      ["Entschuldigung, wie komme ich zum / zur …?", "Excuse me, how do I get to the …?", "std", true],
      ["Wo ist hier ein / eine …?", "Where's a … around here?", "std", true],
      ["Gibt es hier in der Nähe ein / eine …?", "Is there a … nearby?", "std"],
      ["Ist das weit?", "Is it far?", "std", true],
      ["Können Sie mir bitte helfen?", "Can you help me, please?", "sie", true]
    ] },
    { fn: "Den Weg beschreiben", fnEn: "giving directions", icon: "🧭", items: [
      ["Gehen Sie (immer) geradeaus.", "Go (straight) on.", "sie", true],
      ["Nehmen Sie die erste / zweite Straße links / rechts.", "Take the first / second street on the left / right.", "sie", true],
      ["Gehen Sie bis zur Ampel / Kreuzung.", "Go as far as the lights / crossroads.", "sie"],
      ["Gehen Sie über die Straße / an der Kirche vorbei.", "Cross the road / Go past the church.", "sie"],
      ["Es ist auf der linken / rechten Seite.", "It's on the left / right.", "std", true],
      ["Das ist nicht weit. Nur fünf Minuten zu Fuß.", "It's not far. Only five minutes on foot.", "std"]
    ] },
    { fn: "Danken und reagieren", fnEn: "thanking", icon: "🙏", items: [
      ["Vielen Dank! / Danke schön!", "Thank you very much!", "std", true],
      ["Gern geschehen! / Bitte schön!", "You're welcome!", "std", true],
      ["Tut mir leid, ich bin nicht von hier.", "Sorry, I'm not from here.", "std", true]
    ] }
  ],

  sounds: {
    intro: "In the Dativ, the endings <b>-m</b> and <b>-n</b> make all the difference: [[dem]] (Dativ) vs [[den]] (Akkusativ masc.). Close your lips for <b>m</b>! And <b>ch</b> after e / i is soft: [[rechts]], [[nächste]], [[Kirche]].",
    letters: [
      { l: "-m · -n", name: "dem / den", tip: "For <b>m</b> the lips close; for <b>n</b> the tongue touches behind the teeth: [[vor dem Haus]] · [[über den Platz]].", ex: ["vor dem Bahnhof", "neben dem Kino", "einem", "den"] },
      { l: "ch", name: "[ç] · rechts", tip: "After e, i, ä, ü, ei, eu and consonants: a soft hiss, like a cat: [[rechts]], [[nächste]], [[die Kirche]], [[gleich]].", ex: ["rechts", "die nächste Straße", "die Kirche", "gleich"] },
      { l: "z / tz", name: "[ts] · Kreuzung", tip: "Remember z = ts: [[die Kreuzung]], [[zur Post]], [[der Platz]], [[zwischen]].", ex: ["die Kreuzung", "zur Post", "der Platz", "zwischen"] }
    ],
    pairs: [
      { a: ["vor dem Haus", "in front of the house"], b: ["vor den Häusern", "in front of the houses"], note: "dem / den" },
      { a: ["zum Bahnhof", "to the station"], b: ["zur Post", "to the post office"], note: "zum / zur" },
      { a: ["links", "left"], b: ["rechts", "right"], note: "nk / ch" },
      { a: ["die Ecke", "the corner"], b: ["die Ampel", "the traffic lights"], note: "" },
      { a: ["im Park", "in the park"], b: ["am Park", "by the park"], note: "im / am" }
    ]
  },
  classify: {
    label: "👂 links oder rechts?", q: "Listen to the direction: left or right?",
    options: ["⬅️ links", "➡️ rechts"],
    items: [{ say: "Nehmen Sie die erste Straße links.", a: 0 }, { say: "Das Hotel ist auf der rechten Seite.", a: 1 }, { say: "Gehen Sie dann rechts.", a: 1 }, { say: "Die Post ist auf der linken Seite.", a: 0 }, { say: "Die zweite Straße rechts.", a: 1 }, { say: "Biegen Sie links ab.", a: 0 }, { say: "Rechts sehen Sie das Rathaus.", a: 1 }, { say: "Links neben der Bank.", a: 0 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Das Hotel ist gegenüber vom Rathaus.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Wie weit ist das Hotel?", options: ["zehn Minuten zu Fuß", "zwei Kilometer", "zehn Minuten mit dem Bus"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Die Apotheke ist neben dem Supermarkt.", ok: true },
    { type: "mcq", tag: "Dialog 3", q: "Wo ist die Oper?", options: ["auf dem Augustusplatz", "am Thomaskirchhof", "neben dem Bahnhof"], answer: 0 },
    { type: "tf", tag: "Dialog 4", s: "Amaka wohnt im dritten Stock.", ok: true },
    { type: "mcq", tag: "Dialog 4", q: "Was steht vor dem Haus?", options: ["ein grünes Fahrrad", "ein Auto", "eine Bank"], answer: 0 },
    { type: "tf", tag: "Dialog 5", s: "Der Schlüssel ist unter dem Sofa.", ok: false, explain: "Er ist hinter dem Kissen." },
    { type: "fill", tag: "Dativ", sentence: "Das Café ist neben ___ Bank.", options: ["der", "die", "dem"], answer: 0 },
    { type: "fill", tag: "Dativ", sentence: "Der Bus hält vor ___ Bahnhof.", options: ["dem", "den", "der"], answer: 0 },
    { type: "fill", tag: "Dativ", sentence: "Die Brille liegt auf ___ Tisch.", options: ["dem", "der", "das"], answer: 0 },
    { type: "fill", tag: "Dativ", sentence: "Wir treffen uns ___ Park.", options: ["im", "in", "ins"], answer: 0 },
    { type: "fill", tag: "zum / zur", sentence: "Wie komme ich ___ Post?", options: ["zur", "zum", "zu die"], answer: 0 },
    { type: "fill", tag: "zum / zur", sentence: "Wie komme ich ___ Bahnhof?", options: ["zum", "zur", "zu den"], answer: 0 },
    { type: "fill", tag: "zum / zur", sentence: "Ich gehe heute ___ Museum.", options: ["zum", "zur", "zu das"], answer: 0 },
    { type: "fill", tag: "Weg", sentence: "Nehmen Sie die ___ Straße rechts.", options: ["erste", "eins", "erst"], answer: 0 },
    { type: "fill", tag: "Weg", sentence: "Das Kino ist auf der ___ Seite.", options: ["linken", "links", "linke"], answer: 0 },
    { type: "type", tag: "Dativ", q: "zwischen + die Bank + das Kino → zwischen ___", answers: ["zwischen der Bank und dem Kino", "der Bank und dem Kino"] },
    { type: "type", tag: "zum / zur", q: "Wie komme ich zu + die Apotheke?", answers: ["zur Apotheke", "Wie komme ich zur Apotheke?"] },
    { type: "reply", tag: "Weg", prompt: "Entschuldigung, wo ist hier eine Bank?", options: ["Gleich da vorne, an der Ecke.", "Gern geschehen.", "Ich habe keine Bank."], answer: 0 },
    { type: "reply", tag: "Weg", prompt: "Vielen Dank für Ihre Hilfe!", options: ["Gern geschehen!", "Geradeaus!", "Gute Besserung!"], answer: 0 },
    { type: "reply", tag: "Weg", prompt: "Wie komme ich zum Rathaus?", options: ["Tut mir leid, ich bin nicht von hier.", "Ich komme aus dem Rathaus.", "Das Rathaus ist alt."], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "Take the second street on the left.", words: ["Nehmen", "Sie", "die", "zweite", "Straße", "links."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "The pharmacy is next to the post office.", words: ["Die", "Apotheke", "ist", "neben", "der", "Post."] },
    { type: "mcq", tag: "Wortschatz", q: "Wo kaufen Sie Medikamente?", options: ["in der Apotheke", "in der Bäckerei", "im Rathaus"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "Plural: das Museum → die …", options: ["Museen", "Museums", "Museumen"], answer: 0 },
    { type: "listen", tag: "Hören", q: "Where is the bank?", say: "Die Bank ist gegenüber vom Kino, neben der Bäckerei.", options: ["opposite the cinema, next to the bakery", "next to the cinema, opposite the bakery", "behind the bakery"], answer: 0 },
    { type: "listen", tag: "Hören", q: "Which street?", say: "Gehen Sie bis zur Ampel und nehmen Sie dann die dritte Straße rechts.", options: ["the third on the right", "the third on the left", "the second on the right"], answer: 0 }
  ],

  roleplays: [
    { title: "🧭 Touristen fragen", brief: "A tourist asks you the way to the station. Use the map in the Grammatik tab: the station is straight on, second street on the right, then on the left.", memo: ["Gehen Sie geradeaus.", "Nehmen Sie die … Straße …", "auf der linken / rechten Seite", "Gern geschehen!"], partner: "m4", you: "f4",
      turns: [
        { them: "Entschuldigung, wie komme ich zum Bahnhof?", themEn: "Excuse me, how do I get to the station?", hint: "Go straight on, then the second street on the right.", you: "Gehen Sie geradeaus und dann die zweite Straße rechts.", youEn: "Go straight on and then take the second street on the right." },
        { them: "Die zweite Straße rechts. Und dann?", themEn: "The second street on the right. And then?", hint: "The station is on the left.", you: "Dann ist der Bahnhof auf der linken Seite.", youEn: "Then the station is on the left." },
        { them: "Ist das weit?", themEn: "Is it far?", hint: "No, only 5 minutes on foot.", you: "Nein, nur fünf Minuten zu Fuß.", youEn: "No, only five minutes on foot." },
        { them: "Vielen Dank!", themEn: "Thank you very much!", hint: "You're welcome.", you: "Gern geschehen!", youEn: "You're welcome!" }
      ] },
    { title: "📞 Wie finde ich dich?", brief: "A friend is coming to your flat for the first time and phones from the bus stop.", memo: ["Geh …", "zwischen … und …", "im … Stock"], partner: "m2", you: "f2",
      turns: [
        { them: "Ich bin an der Haltestelle. Wie komme ich zu dir?", themEn: "I'm at the bus stop. How do I get to your place?", hint: "Go past the supermarket, then first left.", you: "Geh am Supermarkt vorbei und dann die erste Straße links.", youEn: "Go past the supermarket and then the first street on the left." },
        { them: "Okay. Welches Haus?", themEn: "OK. Which building?", hint: "Number 5, between the bakery and the bank.", you: "Nummer fünf, zwischen der Bäckerei und der Bank.", youEn: "Number five, between the bakery and the bank." },
        { them: "Und welcher Stock?", themEn: "And which floor?", hint: "Second floor, on the right.", you: "Im zweiten Stock, rechts.", youEn: "On the second floor, on the right." }
      ] }
  ],

  projekte: [
    { title: "Projekt · Ein Stadtplan für neue Kursteilnehmer", intro: "Make a simple map of the area around your school, home or workplace for a new student.",
      steps: [["Vorbereitung", ["Draw the streets near your course or home.", "Mark 6 useful places: Bäckerei, Apotheke, Bank, Haltestelle, Supermarkt, Café…"]], ["Durchführung", ["Write where each place is: [[Die Apotheke ist neben der Bank.]]", "Write directions from the course to 2 places: [[Geh geradeaus, dann …]]"]], ["Präsentation", ["Partner game: read your directions aloud, your partner follows on your map and says where they arrive.", "Swap maps!"]]],
      phrases: ["… ist neben / vor / hinter / gegenüber von …", "Geh / Gehen Sie geradeaus.", "Nimm / Nehmen Sie die erste Straße …", "Es ist auf der … Seite."],
      model: { type: "card", style: "label", caption: "🪧 Emre's tips for new students · tap a line", title: "RUND UM DIE SPRACHSCHULE", sub: "Lindenstraße 4", rows: [["🥨 Bäckerei", "gegenüber, sehr gut!", "Die Bäckerei ist direkt gegenüber. Sie ist sehr gut!"], ["💊 Apotheke", "an der Ecke", "Die Apotheke ist an der Ecke."], ["🏦 Bank", "neben der Apotheke", "Die Bank ist neben der Apotheke."], ["🚋 Haltestelle", "vor dem Supermarkt", "Die Haltestelle ist vor dem Supermarkt."], ["☕ Café Mokka", "zwischen Bank und Kino", "Das Café Mokka ist zwischen der Bank und dem Kino."]], foot: "Viel Spaß in Leipzig! 🗺️" } }
  ],
  pruefung: {
    skill: "Lesen, Teil 3", title: "Goethe A1 reading part 3: signs in town",
    about: "In <b>Lesen Teil 3</b> you read short signs (in a building, a station, a shop) and decide <b>richtig</b> or <b>falsch</b>. Signs in buildings often tell you <b>where</b> something is: [[im Erdgeschoss]], [[im 1. Stock]], [[links]], [[rechts]], [[gegenüber]].",
    tips: ["[[EG]] = Erdgeschoss (ground floor), [[1. OG]] = 1st floor, [[UG]] = basement.", "Compare the place in the statement with the place on the sign word by word.", "[[geschlossen]] / [[wegen Umbau geschlossen]] = closed."],
    docs: [{ type: "card", style: "board", caption: "🏢 A sign at the entrance of the Rathaus", title: "RATHAUS · WEGWEISER", sub: "Bitte beachten Sie die Öffnungszeiten", rows: [["EG", "Information · Bürgerbüro (rechts)"], ["1. OG", "Standesamt · Ausländerbehörde"], ["2. OG", "Bürgermeister · Kasse"], ["UG", "Toiletten · Archiv"], ["Cafeteria", "wegen Umbau geschlossen"]] }],
    items: [
      { type: "tf", s: "Das Bürgerbüro ist im Erdgeschoss.", ok: true },
      { type: "tf", s: "Die Ausländerbehörde ist im zweiten Stock.", ok: false, explain: "1. OG = erster Stock" },
      { type: "tf", s: "Die Toiletten sind im Untergeschoss.", ok: true },
      { type: "tf", s: "Man kann heute in der Cafeteria Kaffee trinken.", ok: false, explain: "wegen Umbau geschlossen" },
      { type: "tf", s: "Die Information ist links.", ok: false, explain: "Bürgerbüro rechts; the Information is in the EG" }
    ]
  },
  spiel: {
    title: "Wo ist die Katze? · preposition puzzle",
    intro: "Choose the right preposition + Dativ.",
    items: [
      { type: "mcq", q: "🐈 is on top of the table:", options: ["auf dem Tisch", "unter dem Tisch", "an den Tisch"], answer: 0 },
      { type: "mcq", q: "🐈 is between the sofa and the lamp:", options: ["zwischen dem Sofa und der Lampe", "zwischen das Sofa und die Lampe", "neben dem Sofa und der Lampe"], answer: 0 },
      { type: "mcq", q: "🐈 is in the box:", options: ["in der Kiste", "in die Kiste", "im Kiste"], answer: 0 },
      { type: "mcq", q: "🐈 is behind the door:", options: ["hinter der Tür", "hinter die Tür", "vor der Tür"], answer: 0 },
      { type: "mcq", q: "🐈 is in front of the house:", options: ["vor dem Haus", "vor das Haus", "hinter dem Haus"], answer: 0 },
      { type: "mcq", q: "🐈 is under the bed:", options: ["unter dem Bett", "unter das Bett", "über dem Bett"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "signs", title: "🪧 Street signs you'll see · tap a sign", items: [
      { pic: "🚶", type: "ok", fr: "Fußgängerzone", en: "pedestrian zone" }, { pic: "🚲", type: "ok", fr: "Radweg", en: "cycle path" },
      { pic: "🚗", type: "no", fr: "Durchfahrt verboten", en: "no entry for vehicles" }, { pic: "🅿️", type: "ok", fr: "Parkplatz", en: "car park" },
      { pic: "🚏", type: "ok", fr: "Haltestelle", en: "bus / tram stop" }, { pic: "🚬", type: "no", fr: "Rauchen verboten", en: "no smoking" }
    ], note: "Most town centres in Germany have a car-free <b>Fußgängerzone</b> with shops and cafés." }
  ],
  culture: [
    { icon: "🏛️", kind: "Landeskunde", t: "Das Rathaus und der Marktplatz", d: "In the centre of most German towns there's a <b>Marktplatz</b> (market square) with the <b>Rathaus</b> (town hall), often hundreds of years old. Markets are held there several times a week. Leipzig's old town hall is now a city history museum." },
    { icon: "🏢", kind: "Landeskunde", t: "Ämter", d: "As a newcomer you'll visit the <b>Bürgerbüro</b> or <b>Bürgeramt</b> (to register your address: <b>sich anmelden</b>, within two weeks), and maybe the <b>Ausländerbehörde</b>. Book a <b>Termin</b> online before you go!" },
    { icon: "🚦", kind: "Übrigens", t: "Die Ampel", d: "Germans tend to wait for the green man (<b>das Ampelmännchen</b>) even when the street is empty, especially when children are watching. In the east, the traditional GDR <b>Ampelmännchen</b> with his hat has become a cult symbol." },
    { icon: "🇨🇭", kind: "D-A-CH", t: "Stockwerke", d: "Careful with floors: the ground floor is <b>das Erdgeschoss</b> (EG; in Austria also <b>Parterre</b>), so <b>der erste Stock</b> is one floor up, like in British English." },
    { icon: "🙃", kind: "Klischee?", t: "« Germans never cross on red. »", d: "Many do wait, but in big cities like Berlin plenty of people cross on red when the road is clear. It can cost a small fine (<b>Bußgeld</b>), though!" }
  ],
  tips: [
    { icon: "📍", t: "Wo? → Dativ", d: "For position (Wo?) after in, an, auf, neben, vor, hinter, über, unter, zwischen: Dativ: [[der → dem]], [[die → der]], [[das → dem]]." },
    { icon: "🎯", t: "zum / zur", d: "zu always takes the Dativ: [[zum Bahnhof]] (der/das), [[zur Post]] (die)." },
    { icon: "🧭", t: "Whose left?", d: "Directions depend on the walker: always think: [[I'm walking this way, so links is …]]" }
  ],
  mistakes: [
    ["Wie komme ich zu der Bahnhof?", "Wie komme ich zum Bahnhof?", "zu + dem → zum"],
    ["Ich gehe zu die Post.", "Ich gehe zur Post.", "zu + der → zur"],
    ["Das Café ist neben die Bank.", "Das Café ist neben der Bank.", "Wo? → Dativ"],
    ["Der Schlüssel ist auf den Tisch.", "Der Schlüssel ist auf dem Tisch.", "Dativ masc.: dem"],
    ["in dem Park", "im Park", "in + dem = im"],
    ["Das Hotel ist auf die rechte Seite.", "Das Hotel ist auf der rechten Seite.", "fixed: auf der rechten Seite"],
    ["Nehmen Sie die Straße zwei links.", "Nehmen Sie die zweite Straße links.", "ordinal: die zweite"],
    ["Gehen geradeaus!", "Gehen Sie geradeaus!", "Sie imperative needs Sie"]
  ]
});
