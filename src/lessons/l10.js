// Lektion 10 · Der Zug fährt gleich ab! (Menschen A1, Modul 4, book pp. 59–62: Reisen, Verkehrsmittel)
// Topic: means of transport · at the station · announcements · getting information · ending a phone call
// Grammar: separable verbs (trennbare Verben) and their place in the sentence
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l10", rubrique: 4, num: 10,
  title: "The train's about to leave!",
  titleFr: "Der Zug fährt gleich ab!",
  pages: "Book pp. 59–62 · Reisen, Verkehrsmittel",
  opener: { fr: "Ich steige jetzt in die S-Bahn ein. Holst du mich am Bahnhof ab?", en: "I'm getting on the S-Bahn now. Will you pick me up at the station?" },
  hero: { scene: "gare", people: { "Amaka": "f4", "Malte": "m2" } },
  situations: [
    ["🚆", "Verkehrsmittel", "transport: [[der Zug]], [[die S-Bahn]], [[die U-Bahn]], [[der Bus]], [[die Straßenbahn]], [[das Taxi]], [[das Flugzeug]], [[das Fahrrad]]"],
    ["🧳", "Am Bahnhof", "at the station: [[Wo fährt der Zug nach Dresden ab?]] · [[Auf Gleis 5.]] · [[Muss ich umsteigen?]]"],
    ["📢", "Durchsagen", "announcements: [[Bitte einsteigen!]] · [[Vorsicht an der Bahnsteigkante!]] · [[Nächster Halt: Hauptbahnhof.]]"],
    ["📞", "Am Telefon", "on the phone: [[Wann kommst du an?]] · [[Holst du mich ab?]] · [[Ich rufe dich an.]] · [[Mach's gut!]]"],
    ["🧩", "Trennbare Verben", "[[ankommen]] → [[Der Zug kommt um acht an.]]: the prefix goes to the end!"]
  ],
  goals: [
    "Name means of transport with their articles and say how you travel: [[Ich fahre mit dem Zug.]] · [[Ich nehme die U-Bahn.]] · [[Ich gehe zu Fuß.]]",
    "Ask for information at the station: [[Wann fährt der Zug nach Berlin ab?]] · [[Von welchem Gleis?]] · [[Muss ich umsteigen?]]",
    "Understand simple announcements on platforms and in trains",
    "Use separable verbs: [[ankommen]], [[abfahren]], [[einsteigen]], [[aussteigen]], [[umsteigen]], [[abholen]], [[anrufen]], [[mitbringen]], [[einkaufen]]",
    "Put the prefix at the <b>end</b> of the sentence: [[Ich rufe dich morgen an.]] · [[Wann kommst du an?]]",
    "End a phone call in a friendly way: [[Also dann, bis morgen!]] · [[Mach's gut!]] · [[Pass auf dich auf!]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "asking about trains · announcements · picking someone up · ending a phone call"],
    ["🧩", "Grammatik", "trennbare Verben · Satzklammer with the prefix · nehmen (e → i)"],
    ["🗂️", "Wortschatz", "transport · station · luggage · travel verbs"],
    ["🔊", "Aussprache", "stress on the prefix: ANkommen, EINsteigen · the sound z [ts]: Zug, Zeit"],
    ["⭐", "The phrase to learn first", "[[Wann kommst du an? — Um acht. Holst du mich ab? — Ja, klar! Bis dann!]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "Will you pick me up?", titleFr: "Im Zug · Holst du mich ab?",
      note: "Amaka is on the train back from Berlin and phones Malte. Listen to the separable verbs: the prefix ([[an]], [[ab]], [[mit]]) comes at the end.",
      scene: "train", people: { "Amaka": "f4", "Malte": "m2" }, phone: ["Amaka", "Malte"],
      lines: [
        ["Malte", "Hallo Amaka! Wo bist du gerade?", "Hi Amaka! Where are you right now?"],
        ["Amaka", "Hallo Malte! Ich sitze im Zug. Wir sind gleich in Halle.", "Hi Malte! I'm sitting on the train. We're nearly in Halle."],
        ["Malte", "Und wann kommst du in Leipzig an?", "And when do you get to Leipzig?"],
        ["Amaka", "Um zehn nach sieben. Ich habe viel Gepäck. Holst du mich am Bahnhof ab?", "At ten past seven. I've got a lot of luggage. Will you pick me up at the station?"],
        ["Malte", "Ja, klar! Auf welchem Gleis kommst du an?", "Yes, of course! Which platform are you arriving on?"],
        ["Amaka", "Auf Gleis zwölf. Ach, und bringst du bitte einen Kaffee mit?", "On platform twelve. Oh, and could you bring a coffee, please?"],
        ["Malte", "Mache ich. Also dann, bis gleich!", "Will do. Right then, see you soon!"],
        ["Amaka", "Bis gleich! Mach's gut!", "See you soon! Take care!"]
      ],
      glossary: [["ankommen", "to arrive"], ["abholen", "to pick up"], ["das Gepäck", "the luggage"], ["mitbringen", "to bring (along)"], ["Bis gleich!", "See you in a moment!"]]
    },
    {
      id: "d2", n: 2, title: "At the information desk", titleFr: "Am Reisezentrum · Muss ich umsteigen?",
      note: "Yuki wants to go to Dresden. Listen to asking for information: [[Wann fährt … ab?]] · [[Von welchem Gleis?]] · [[Muss ich umsteigen?]]",
      scene: "gare", staff: "Bahnmitarbeiter", people: { "Bahnmitarbeiter": "m6", "Yuki": "f2" },
      lines: [
        ["Yuki", "Guten Tag! Wann fährt der nächste Zug nach Dresden ab?", "Hello! When does the next train to Dresden leave?"],
        ["Bahnmitarbeiter", "Um vierzehn Uhr zwölf, mit dem Intercity.", "At 14:12, on the Intercity."],
        ["Yuki", "Muss ich umsteigen?", "Do I have to change?"],
        ["Bahnmitarbeiter", "Nein, der Zug fährt direkt. Sie kommen um fünfzehn Uhr fünfundzwanzig in Dresden an.", "No, the train goes direct. You arrive in Dresden at 15:25."],
        ["Yuki", "Super. Und von welchem Gleis fährt er ab?", "Great. And which platform does it leave from?"],
        ["Bahnmitarbeiter", "Von Gleis acht. Möchten Sie eine Fahrkarte?", "From platform eight. Would you like a ticket?"],
        ["Yuki", "Ja, bitte. Einfach, zweite Klasse. Was kostet das?", "Yes, please. Single, second class. How much is it?"],
        ["Bahnmitarbeiter", "Das macht neunzehn Euro neunzig. Gute Reise!", "That's €19.90. Have a good trip!"]
      ],
      glossary: [["der nächste Zug", "the next train"], ["umsteigen", "to change (trains)"], ["direkt", "direct"], ["die Fahrkarte", "the ticket"], ["einfach", "single (one way)"], ["Gute Reise!", "Have a good trip!"]]
    },
    {
      id: "d3", n: 3, title: "Announcements on the platform", titleFr: "Auf dem Bahnsteig · Achtung, Durchsage!",
      note: "Tomás and Yuki wait on the platform. Listen to the announcements: they are fast, so listen for the key words: [[Gleis]], [[Verspätung]], [[einsteigen]].",
      scene: "gare", staff: "Durchsage", people: { "Durchsage": "f6", "Tomás": "m1", "Yuki": "f2" },
      lines: [
        ["Durchsage", "Achtung an Gleis acht! Der Intercity nach Dresden hat heute circa zehn Minuten Verspätung.", "Attention on platform eight! The Intercity to Dresden is running about ten minutes late today."],
        ["Tomás", "Zehn Minuten Verspätung! Dann trinken wir noch schnell einen Kaffee.", "Ten minutes late! Then let's quickly have a coffee."],
        ["Yuki", "Nein, nein, wir bleiben hier. Ich habe keine Lust auf Stress.", "No, no, we're staying here. I don't fancy any stress."],
        ["Durchsage", "Auf Gleis acht fährt jetzt ein: der Intercity nach Dresden. Vorsicht bei der Einfahrt!", "Now arriving on platform eight: the Intercity to Dresden. Please stand back as the train arrives!"],
        ["Tomás", "Na also! Wo steigen wir ein? Wir haben Wagen fünf.", "There you go! Where do we get on? We're in coach five."],
        ["Yuki", "Da vorne. Komm, schnell! Der Zug fährt gleich ab!", "Up there at the front. Come on, quick! The train's about to leave!"],
        ["Durchsage", "Bitte einsteigen und Türen schließen! Vorsicht bei der Abfahrt!", "All aboard and close the doors, please! Caution, the train is departing!"]
      ],
      glossary: [["die Durchsage", "the announcement"], ["die Verspätung", "the delay"], ["einfahren", "to pull in (train)"], ["der Wagen", "the coach, carriage"], ["einsteigen", "to get on"], ["abfahren", "to leave, depart"]]
    },
    {
      id: "d4", n: 4, title: "Where do I get off?", titleFr: "In der Straßenbahn · Wo steige ich aus?",
      note: "Emre is new in Leipzig and phones Lisa from the tram. Listen to [[aussteigen]], [[umsteigen]] and to the stop announcement.",
      scene: "metro", staff: "Ansage", people: { "Emre": "m3", "Lisa": "f1", "Ansage": "f7" }, phone: ["Emre", "Lisa"],
      lines: [
        ["Emre", "Lisa, ich sitze in der Straßenbahn, Linie vier. Wo steige ich aus?", "Lisa, I'm on the tram, line four. Where do I get off?"],
        ["Lisa", "Am Augustusplatz. Da steigst du in die Linie zwölf um.", "At Augustusplatz. There you change to line twelve."],
        ["Emre", "Und dann? Wie viele Haltestellen?", "And then? How many stops?"],
        ["Lisa", "Nur drei. Steig am Zoo aus. Ich warte an der Haltestelle.", "Only three. Get off at the zoo. I'll wait at the stop."],
        ["Ansage", "Nächster Halt: Augustusplatz. Umsteigen zu den Linien zwölf und fünfzehn.", "Next stop: Augustusplatz. Change here for lines twelve and fifteen."],
        ["Emre", "Ah, ich muss jetzt aussteigen! Bis gleich, Lisa!", "Ah, I have to get off now! See you soon, Lisa!"]
      ],
      glossary: [["die Straßenbahn", "the tram"], ["die Linie", "the line (route)"], ["aussteigen", "to get off"], ["die Haltestelle", "the stop"], ["Nächster Halt", "Next stop"]]
    },
    {
      id: "d5", n: 5, title: "See you soon!", titleFr: "Am Flughafen · Ruf mich an!",
      note: "Jonas flies to Zurich for work. His mother phones before he boards. Listen to the different ways to end a phone call.",
      scene: "aeroport", people: { "Frau Weber": "f6", "Jonas": "m5" }, phone: ["Frau Weber", "Jonas"],
      lines: [
        ["Frau Weber", "Jonas? Bist du schon am Flughafen?", "Jonas? Are you at the airport already?"],
        ["Jonas", "Ja, Mama. Das Flugzeug fliegt um elf Uhr ab. Ich steige gleich ein.", "Yes, Mum. The plane leaves at eleven. I'm boarding in a moment."],
        ["Frau Weber", "Hast du deinen Pass? Und dein Ladegerät?", "Have you got your passport? And your charger?"],
        ["Jonas", "Ja, alles ist im Koffer. Keine Sorge!", "Yes, everything's in the suitcase. Don't worry!"],
        ["Frau Weber", "Gut. Ruf mich bitte an, wenn du in Zürich ankommst.", "Good. Please call me when you arrive in Zurich."],
        ["Jonas", "Mache ich. Also dann, tschüs Mama!", "I will. Right then, bye Mum!"],
        ["Frau Weber", "Tschüs, mein Schatz! Pass auf dich auf! Gute Reise!", "Bye, darling! Look after yourself! Have a good trip!"]
      ],
      glossary: [["der Flughafen", "the airport"], ["abfliegen", "to take off, fly out"], ["der Pass", "the passport"], ["Keine Sorge!", "Don't worry!"], ["anrufen", "to call (phone)"], ["Pass auf dich auf!", "Take care of yourself!"]]
    }
  ],

  vocab: [
    { t: "der Zug", pl: "die Züge", g: "m", en: "the train", pic: "🚆", cat: "Verkehrsmittel" },
    { t: "die S-Bahn", pl: "die S-Bahnen", g: "f", en: "the suburban train", pic: "🚈", cat: "Verkehrsmittel", note: "say: [[ess-bahn]]" },
    { t: "die U-Bahn", pl: "die U-Bahnen", g: "f", en: "the underground, subway", pic: "🚇", cat: "Verkehrsmittel" },
    { t: "die Straßenbahn", pl: "die Straßenbahnen", g: "f", en: "the tram", pic: "🚋", cat: "Verkehrsmittel", note: "Switzerland: [[das Tram]]" },
    { t: "der Bus", pl: "die Busse", g: "m", en: "the bus", pic: "🚌", cat: "Verkehrsmittel" },
    { t: "das Taxi", pl: "die Taxis", g: "n", en: "the taxi", pic: "🚕", cat: "Verkehrsmittel" },
    { t: "das Auto", pl: "die Autos", g: "n", en: "the car", pic: "🚗", cat: "Verkehrsmittel" },
    { t: "das Fahrrad", pl: "die Fahrräder", g: "n", en: "the bicycle", pic: "🚲", cat: "Verkehrsmittel" },
    { t: "das Flugzeug", pl: "die Flugzeuge", g: "n", en: "the plane", pic: "✈️", cat: "Verkehrsmittel" },
    { t: "zu Fuß", en: "on foot", pic: "🚶", cat: "Verkehrsmittel", note: "[[Ich gehe zu Fuß.]]" },
    { t: "der Bahnhof", pl: "die Bahnhöfe", g: "m", en: "the (railway) station", pic: "🏛️", cat: "Am Bahnhof", note: "[[der Hauptbahnhof]] (Hbf) = main station" },
    { t: "der Flughafen", pl: "die Flughäfen", g: "m", en: "the airport", pic: "🛫", cat: "Am Bahnhof" },
    { t: "das Gleis", pl: "die Gleise", g: "n", en: "the platform, track", pic: "🛤️", cat: "Am Bahnhof", note: "[[auf Gleis 8]]" },
    { t: "der Bahnsteig", pl: "die Bahnsteige", g: "m", en: "the platform", pic: "🚉", cat: "Am Bahnhof" },
    { t: "die Haltestelle", pl: "die Haltestellen", g: "f", en: "the (bus/tram) stop", pic: "🚏", cat: "Am Bahnhof" },
    { t: "die Fahrkarte", pl: "die Fahrkarten", g: "f", en: "the ticket", pic: "🎫", cat: "Am Bahnhof", note: "also [[das Ticket]]" },
    { t: "die Durchsage", pl: "die Durchsagen", g: "f", en: "the announcement", pic: "📢", cat: "Am Bahnhof" },
    { t: "die Verspätung", pl: "die Verspätungen", g: "f", en: "the delay", pic: "⏳", cat: "Am Bahnhof", note: "[[10 Minuten Verspätung haben]]" },
    { t: "die Abfahrt", pl: "die Abfahrten", g: "f", en: "the departure", pic: "🛫", cat: "Am Bahnhof" },
    { t: "die Ankunft", pl: "die Ankünfte", g: "f", en: "the arrival", pic: "🛬", cat: "Am Bahnhof" },
    { t: "das Gepäck", g: "n", en: "the luggage", pic: "🧳", cat: "Gepäck" },
    { t: "der Koffer", pl: "die Koffer", g: "m", en: "the suitcase", pic: "🧳", cat: "Gepäck" },
    { t: "die Tasche", pl: "die Taschen", g: "f", en: "the bag", pic: "👜", cat: "Gepäck" },
    { t: "der Rucksack", pl: "die Rucksäcke", g: "m", en: "the rucksack", pic: "🎒", cat: "Gepäck" },
    { t: "der Pass", pl: "die Pässe", g: "m", en: "the passport", pic: "🛂", cat: "Gepäck" },
    { t: "die Reise", pl: "die Reisen", g: "f", en: "the trip, journey", pic: "🗺️", cat: "Gepäck", note: "[[Gute Reise!]]" },
    { t: "ankommen", en: "to arrive", pic: "🛬", cat: "Trennbare Verben", note: "[[Ich komme um 8 an.]]" },
    { t: "abfahren", en: "to depart (vehicle)", pic: "🚦", cat: "Trennbare Verben", note: "[[Der Zug fährt ab.]] (a → ä)" },
    { t: "abfliegen", en: "to take off, fly out", pic: "🛫", cat: "Trennbare Verben" },
    { t: "einsteigen", en: "to get on", pic: "⬆️", cat: "Trennbare Verben", note: "[[in den Zug einsteigen]]" },
    { t: "aussteigen", en: "to get off", pic: "⬇️", cat: "Trennbare Verben" },
    { t: "umsteigen", en: "to change (trains)", pic: "🔁", cat: "Trennbare Verben" },
    { t: "abholen", en: "to pick up", pic: "🤝", cat: "Trennbare Verben", note: "[[Ich hole dich ab.]]" },
    { t: "anrufen", en: "to phone, call", pic: "📞", cat: "Trennbare Verben", note: "[[Ich rufe dich an.]]" },
    { t: "mitbringen", en: "to bring along", pic: "🎁", cat: "Trennbare Verben" },
    { t: "einkaufen", en: "to go shopping", pic: "🛒", cat: "Trennbare Verben" },
    { t: "nehmen", en: "to take", pic: "✋", cat: "Verben", note: "[[du nimmst]], [[er nimmt]] (e → i)" },
    { t: "warten", en: "to wait", pic: "⌛", cat: "Verben", note: "[[auf den Bus warten]]" },
    { t: "pünktlich", en: "on time, punctual", pic: "⏱️", cat: "Verben" },
    { t: "Mach's gut!", en: "Take care! Bye!", pic: "👋", cat: "Verben" }
  ],

  grammar: [
    {
      id: "g-trennbar",
      title: "Separable verbs (trennbare Verben): [[ankommen]] → [[Ich komme um acht an.]]",
      body: [
        "Many German verbs have a small <b>prefix</b>: [[an]]·kommen, [[ab]]·fahren, [[ein]]·steigen, [[aus]]·steigen, [[um]]·steigen, [[ab]]·holen, [[an]]·rufen, [[mit]]·bringen, [[ein]]·kaufen.",
        "In a normal sentence, the verb goes to <b>position 2</b> and the <b>prefix jumps to the end</b>: [[Der Zug fährt um acht ab.]] Together they form a bracket (the <b>Satzklammer</b>), just like [[kann … spielen]] in Lektion 7.",
        "Questions too: [[Wann kommst du an?]] · [[Holst du mich ab?]] In the dictionary (and after [[können]], [[möchte]]), the verb stays in one piece: [[Ich möchte in Dresden umsteigen.]]",
        "The <b>stress</b> is always on the prefix: [[ANkommen]], [[EINsteigen]], [[ABholen]]."
      ],
      info: [
        { type: "merge", title: "🧩 Prefix + verb = a new verb", rows: [
          { a: "an", b: "kommen", r: "ankommen", ex: "Ich komme um acht an.", en: "to arrive" },
          { a: "ab", b: "fahren", r: "abfahren", ex: "Der Zug fährt ab.", en: "to depart" },
          { a: "ein", b: "steigen", r: "einsteigen", ex: "Wir steigen ein.", en: "to get on" },
          { a: "aus", b: "steigen", r: "aussteigen", ex: "Ich steige am Zoo aus.", en: "to get off" },
          { a: "um", b: "steigen", r: "umsteigen", ex: "Sie steigen in Halle um.", en: "to change" },
          { a: "an", b: "rufen", r: "anrufen", ex: "Ich rufe dich an.", en: "to phone" }
        ], note: "The prefix often shows the direction: <b>ein</b> = in, <b>aus</b> = out, <b>an</b> = at / arriving, <b>ab</b> = away, <b>um</b> = around / changing, <b>mit</b> = with." },
        { type: "sk", title: "🧱 The prefix goes to the END (Satzklammer)", rows: [
          { parts: [["Der Zug", "p1"], ["fährt", "v"], ["um acht", "mf"], ["ab", "end"]], en: "The train leaves at eight." },
          { parts: [["Ich", "p1"], ["rufe", "v"], ["dich morgen", "mf"], ["an", "end"]], en: "I'll call you tomorrow." },
          { parts: [["Heute", "p1"], ["kaufe", "v"], ["ich noch", "mf"], ["ein", "end"]], en: "Today I'm still going shopping." },
          { parts: [["Wann", "p1"], ["kommst", "v"], ["du", "mf"], ["an?", "end"]], en: "When do you arrive?" },
          { parts: [["Holst", "v"], ["du mich", "mf"], ["ab?", "end"]], en: "Will you pick me up?" }
        ], note: "Yes/no question: the verb goes to position <b>1</b>, but the prefix still goes to the end." },
        { type: "conj", title: "🔁 Two separable verbs · tap a form · quiz me", verbs: [
          { inf: "ankommen", en: "to arrive", forms: ["ich komme |an", "du kommst |an", "er kommt |an", "wir kommen |an", "ihr kommt |an", "sie kommen |an"] },
          { inf: "abfahren", en: "to depart", forms: ["ich fahre |ab", "du fährst |ab", "er fährt |ab", "wir fahren |ab", "ihr fahrt |ab", "sie fahren |ab"] }
        ], note: "[[fahren]] changes its vowel (a → ä) in du / er, with or without a prefix: [[du fährst ab]], [[er fährt ab]]." }
      ],
      widget: {
        type: "combo", label: "Build the sentence · pick a person and a verb",
        rows: [{ k: "ich", label: "ich" }, { k: "du", label: "du (Frage)" }, { k: "zug", label: "der Zug" }, { k: "wir", label: "wir" }],
        cols: [{ k: "an", label: "🛬 ankommen · um 8" }, { k: "ein", label: "⬆️ einsteigen · jetzt" }, { k: "um", label: "🔁 umsteigen · in Halle" }],
        out: {
          "ich|an": ["Ich komme um acht an.", "I arrive at eight.", "komme … <b>an</b>"], "ich|ein": ["Ich steige jetzt ein.", "I'm getting on now.", "steige … <b>ein</b>"], "ich|um": ["Ich steige in Halle um.", "I change in Halle."],
          "du|an": ["Kommst du um acht an?", "Do you arrive at eight?", "question: verb first, prefix last"], "du|ein": ["Steigst du jetzt ein?", "Are you getting on now?"], "du|um": ["Steigst du in Halle um?", "Are you changing in Halle?"],
          "zug|an": ["Der Zug kommt um acht an.", "The train arrives at eight."], "zug|ein": ["Der Zug fährt jetzt ein.", "The train is pulling in now.", "trains [[fahren ein]], people [[steigen ein]]"], "zug|um": ["Der Zug hält in Halle.", "The train stops in Halle.", "a train doesn't change, people do!"],
          "wir|an": ["Wir kommen um acht an.", "We arrive at eight."], "wir|ein": ["Wir steigen jetzt ein.", "We're getting on now."], "wir|um": ["Wir steigen in Halle um.", "We change in Halle."]
        }
      }
    },
    {
      id: "g-verkehr",
      title: "How do you travel? [[Ich fahre mit dem Zug.]] · [[Ich nehme die U-Bahn.]]",
      body: [
        "Two ways to say it: [[mit]] + vehicle: [[mit dem Bus]], [[mit dem Zug]], [[mit dem Auto]], [[mit dem Fahrrad]] (der/das → <b>dem</b>), [[mit der S-Bahn]], [[mit der U-Bahn]], [[mit der Straßenbahn]] (die → <b>der</b>). Learn these as chunks for now; the Dativ comes in Lektion 13.",
        "Or [[nehmen]] + vehicle in the Akkusativ: [[Ich nehme den Bus.]] · [[Nimmst du ein Taxi?]] · [[Wir nehmen die S-Bahn.]] Careful: [[ich nehme]], <b>[[du nimmst]]</b>, <b>[[er nimmt]]</b>.",
        "Verbs: [[fahren]] (with any vehicle, also a bike), [[fliegen]] (plane), [[gehen]] (on foot: [[Ich gehe zu Fuß.]])."
      ],
      info: [
        { type: "bars", title: "📊 How do people in a big German city get to work? (illustrative survey)", unit: " %", items: [
          { fr: "mit dem Auto", en: "by car", v: 38, pic: "🚗" }, { fr: "mit Bus und Bahn", en: "by public transport", v: 27, pic: "🚋" },
          { fr: "mit dem Fahrrad", en: "by bike", v: 19, pic: "🚲" }, { fr: "zu Fuß", en: "on foot", v: 14, pic: "🚶" }, { fr: "anders", en: "other", v: 2, pic: "🛴" }
        ], source: "Rounded, illustrative figures for a large German city; real figures vary from city to city.", note: "Read it aloud: [[38 Prozent fahren mit dem Auto.]]" },
        { type: "conj", title: "✋ nehmen (e → i) · tap a form", verbs: [{ inf: "nehmen", en: "to take", forms: ["ich |nehme", "du |nimmst", "er |nimmt", "wir |nehmen", "ihr |nehmt", "sie |nehmen"] }], note: "Careful with spelling: n<b>imm</b>st, n<b>imm</b>t (double m, no h)." }
      ],
      widget: {
        type: "sort", label: "mit dem … or mit der …?",
        cols: [{ k: "dem", label: "mit dem … (der / das)", color: "#2f6db5" }, { k: "der", label: "mit der … (die)", color: "#d0263d" }],
        items: [{ t: "Bus", k: "dem", pic: "🚌" }, { t: "S-Bahn", k: "der", pic: "🚈" }, { t: "Fahrrad", k: "dem", pic: "🚲" }, { t: "Straßenbahn", k: "der", pic: "🚋" }, { t: "Zug", k: "dem", pic: "🚆" }, { t: "U-Bahn", k: "der", pic: "🚇" }, { t: "Flugzeug", k: "dem", pic: "✈️" }, { t: "Taxi", k: "dem", pic: "🚕" }]
      }
    },
    {
      id: "g-bahnhof",
      title: "At the station: asking for information and understanding the board",
      body: [
        "Ask: [[Wann fährt der Zug nach Dresden ab?]] · [[Von welchem Gleis fährt er ab?]] · [[Wann kommt der Zug aus Berlin an?]] · [[Muss ich umsteigen?]] · [[Wo steige ich aus?]]",
        "Answer: [[Um 14:12 Uhr.]] · [[Von Gleis 8.]] · [[Auf Gleis 12.]] · [[Ja, in Halle.]] · [[Nein, der Zug fährt direkt.]]",
        "Prepositions: a train goes <b>nach</b> a town ([[nach Dresden]]) and comes <b>aus</b> a town ([[aus Berlin]]). Times on boards use the 24-hour clock: [[vierzehn Uhr zwölf]]."
      ],
      info: [
        { type: "card", style: "board", caption: "🚉 Abfahrt · Leipzig Hbf · tap a line", title: "ABFAHRT", sub: "Leipzig Hauptbahnhof", rows: [
          ["14:12  IC 2045  Dresden Hbf", "Gleis 8 · +10", "Der Intercity nach Dresden fährt um vierzehn Uhr zwölf von Gleis acht ab. Er hat zehn Minuten Verspätung."],
          ["14:20  S3  Halle (Saale)", "Gleis 1", "Die S-Bahn nach Halle fährt um vierzehn Uhr zwanzig von Gleis eins ab."],
          ["14:35  ICE 1603  München Hbf", "Gleis 11", "Der ICE nach München fährt um vierzehn Uhr fünfunddreißig von Gleis elf ab."],
          ["14:48  RE 6  Chemnitz", "Gleis 19 · fällt aus", "Der Regionalexpress nach Chemnitz fällt heute aus."],
          ["15:02  ICE 504  Berlin Hbf", "Gleis 13", "Der ICE nach Berlin fährt um fünfzehn Uhr zwei von Gleis dreizehn ab."]
        ], foot: "+10 = 10 Minuten Verspätung · fällt aus = cancelled", note: "Typical German train types: <b>ICE</b> (high-speed), <b>IC</b> (Intercity), <b>RE</b> (regional express), <b>S</b> (S-Bahn)." },
        { type: "metro", title: "🔁 Umsteigen · Emre's tram trip (Dialog 4)", metro: { lines: [{ name: "Linie 4", color: "#e0474f", stations: ["Hauptbahnhof", "Augustusplatz", "Ostplatz"] }, { name: "Linie 12", color: "#2f9c8a", stations: ["Augustusplatz", "Gohlis", "Nordplatz", "Zoo"], dir: "Zoo" }], change: "Augustusplatz", from: "Hauptbahnhof", path: ["Hauptbahnhof", "Augustusplatz", "Gohlis", "Nordplatz", "Zoo"] },
          steps: [{ pic: "⬆️", fr: "Ich steige am Hauptbahnhof in die Linie 4 ein.", en: "I get on line 4 at the main station." }, { pic: "🔁", fr: "Am Augustusplatz steige ich in die Linie 12 um.", en: "At Augustusplatz I change to line 12." }, { pic: "⬇️", fr: "Nach drei Haltestellen steige ich am Zoo aus.", en: "After three stops I get off at the zoo." }] }
      ],
      widget: { type: "clock", label: "Train times · the 24-hour clock", times: [[6, 48, "S-Bahn"], [9, 5, "RE"], [12, 30, "IC"], [14, 12, "IC nach Dresden"], [17, 55, "ICE"], [21, 40, "Bus"]] }
    },
    {
      id: "g-telefon",
      title: "Ending a phone call · from formal to very friendly",
      body: [
        "Close the topic first: [[Gut, dann …]] · [[Also dann …]] · [[Okay, das machen wir so.]]",
        "Then say goodbye: [[Auf Wiederhören!]] (formal, on the phone only: <i>hören</i> = hear) · [[Tschüs!]] · [[Bis bald / morgen / gleich!]] · [[Mach's gut!]] · [[Pass auf dich auf!]] (warm, to family and friends).",
        "Separable verbs are everywhere on the phone: [[Ich rufe dich später an.]] · [[Ruf mich an!]] · [[Ich hole dich ab.]]"
      ],
      info: [
        { type: "scale", title: "📞 Goodbye on the phone · formal ↔ warm", colors: ["#2f6db5", "#e8a317"], items: [
          { v: 4, fr: "Auf Wiederhören!", en: "Goodbye (formal, phone)", pic: "👔" }, { v: 30, fr: "Auf Wiedersehen!", en: "Goodbye", pic: "🙂" },
          { v: 55, fr: "Tschüs! Bis morgen!", en: "Bye! See you tomorrow!", pic: "👋" }, { v: 78, fr: "Mach's gut!", en: "Take care!", pic: "😊" }, { v: 96, fr: "Pass auf dich auf!", en: "Look after yourself!", pic: "🤗" }
        ], ends: ["Sie", "du ❤️"] },
        { type: "flow", title: "🗺️ Conversation map · picking someone up", lanes: ["Amaka", "Malte"], av: ["f4", "m2"], steps: [
          { s: 0, fr: "Ich komme heute Abend in Leipzig an.", en: "I'm arriving in Leipzig this evening." },
          { s: 1, fr: "Wann kommst du an?", en: "When do you arrive?" },
          { s: 0, fr: "Um zehn nach sieben. Holst du mich ab?", en: "At ten past seven. Will you pick me up?" },
          { s: 1, fr: "Ja, klar! Auf welchem Gleis?", en: "Of course! Which platform?", alt: ["Tut mir leid, da kann ich nicht."] },
          { s: 0, fr: "Auf Gleis zwölf. Danke!", en: "Platform twelve. Thanks!" },
          { s: 1, fr: "Also dann, bis gleich! Mach's gut!", en: "Right then, see you soon! Take care!" }
        ] }
      ],
      widget: {
        type: "sort", label: "Formal (Sie) or friendly (du)?",
        cols: [{ k: "sie", label: "👔 formal", color: "#2f6db5" }, { k: "du", label: "😊 friendly", color: "#e8a317" }],
        items: [{ t: "Auf Wiederhören!", k: "sie" }, { t: "Mach's gut!", k: "du" }, { t: "Pass auf dich auf!", k: "du" }, { t: "Ich rufe Sie morgen an.", k: "sie" }, { t: "Ruf mich an!", k: "du" }, { t: "Vielen Dank für Ihren Anruf.", k: "sie" }, { t: "Bis gleich!", k: "du" }]
      }
    }
  ],

  expressions: [
    { fn: "Am Bahnhof · sich informieren", fnEn: "getting information", icon: "🚉", items: [
      ["Wann fährt der (nächste) Zug nach … ab?", "When does the (next) train to … leave?", "std", true],
      ["Von welchem Gleis fährt er ab?", "Which platform does it leave from?", "std", true],
      ["Wann kommt der Zug aus … an?", "When does the train from … arrive?", "std"],
      ["Muss ich umsteigen?", "Do I have to change?", "std", true],
      ["Eine Fahrkarte nach …, bitte. Einfach / Hin und zurück.", "A ticket to …, please. Single / Return.", "std", true]
    ] },
    { fn: "Unterwegs", fnEn: "on the way", icon: "🚋", items: [
      ["Wo steige ich aus?", "Where do I get off?", "std", true],
      ["Ich steige jetzt ein / aus / um.", "I'm getting on / off / changing now.", "std"],
      ["Ich fahre mit dem Zug / mit der S-Bahn.", "I'm going by train / by S-Bahn.", "std", true],
      ["Ich nehme ein Taxi.", "I'll take a taxi.", "std"],
      ["Der Zug hat zehn Minuten Verspätung.", "The train is ten minutes late.", "std"]
    ] },
    { fn: "Abholen", fnEn: "picking someone up", icon: "🤝", items: [
      ["Wann kommst du an?", "When do you arrive?", "du", true],
      ["Holst du mich (am Bahnhof) ab?", "Will you pick me up (at the station)?", "du", true],
      ["Ja, gern. / Ja, klar!", "Yes, sure!", "std"],
      ["Bringst du bitte … mit?", "Could you bring … please?", "du"]
    ] },
    { fn: "Ein Telefonat beenden", fnEn: "ending a phone call", icon: "📞", items: [
      ["Gut, dann … / Also dann …", "Right then …", "std", true],
      ["Bis bald! / Bis morgen! / Bis gleich!", "See you soon / tomorrow / in a moment!", "du", true],
      ["Mach's gut! · Pass auf dich auf!", "Take care! · Look after yourself!", "du", true],
      ["Auf Wiederhören!", "Goodbye (on the phone)", "sie", true]
    ] }
  ],

  sounds: {
    intro: "Separable verbs are stressed on the <b>prefix</b>: [[ANkommen]], [[EINsteigen]], [[ABholen]]: also when it's at the end: [[Ich komme um acht AN.]] And German <b>z</b> always sounds <b>ts</b>: [[Zug]], [[Zeit]], [[zwölf]].",
    letters: [
      { l: "Prefix stress", name: "ANkommen", tip: "Say the prefix loud and clear: [[ANkommen]], [[ABfahren]], [[UMsteigen]], [[MITbringen]]. In the sentence the prefix at the end still carries stress: [[Ruf mich AN!]]", ex: ["ankommen", "abfahren", "Ruf mich an!", "Ich steige um."] },
      { l: "z · tz", name: "[ts] · Zug", tip: "Like ‘ts’ in ‘cats’, also at the start: [[der Zug]], [[die Zeit]], [[zwölf]], [[der Platz]], [[jetzt]].", ex: ["der Zug", "zwölf", "jetzt", "die Haltestelle"] },
      { l: "ü · u", name: "[y] · Züge", tip: "Plural with Umlaut: [[der Zug]] → [[die Züge]], [[der Flughafen]] → [[die Flughäfen]]. For ü, say ‘ee’ with rounded lips.", ex: ["die Züge", "pünktlich", "die Flughäfen", "der Zug"] }
    ],
    pairs: [
      { a: ["Der Zug fährt ab.", "The train leaves."], b: ["Der Zug fährt an.", "The train starts moving."], note: "ab / an" },
      { a: ["einsteigen", "get on"], b: ["aussteigen", "get off"], note: "ein / aus" },
      { a: ["der Zug", "the train"], b: ["die Züge", "the trains"], note: "u / ü" },
      { a: ["Ich steige um.", "I change."], b: ["Ich steige aus.", "I get off."], note: "um / aus" },
      { a: ["du nimmst", "you take"], b: ["du nennst", "you name"], note: "nimm- / nenn-" }
    ]
  },
  classify: {
    label: "👂 ein oder aus?", q: "Listen: is the person getting ON (ein) or OFF (aus)?",
    options: ["⬆️ einsteigen", "⬇️ aussteigen"],
    items: [{ say: "Ich steige jetzt ein.", a: 0 }, { say: "Wir steigen am Zoo aus.", a: 1 }, { say: "Bitte einsteigen!", a: 0 }, { say: "Wo steigst du aus?", a: 1 }, { say: "Sie steigt in den Bus ein.", a: 0 }, { say: "Steigen Sie bitte hier aus!", a: 1 }, { say: "Steigt ihr in Halle ein?", a: 0 }, { say: "Er steigt am Bahnhof aus.", a: 1 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Amaka kommt um zehn nach sieben in Leipzig an.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Was bringt Malte mit?", options: ["einen Kaffee", "einen Koffer", "eine Fahrkarte"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Yuki muss in Halle umsteigen.", ok: false, explain: "« Nein, der Zug fährt direkt. »" },
    { type: "mcq", tag: "Dialog 2", q: "Von welchem Gleis fährt der Zug nach Dresden ab?", options: ["von Gleis 8", "von Gleis 12", "von Gleis 14"], answer: 0 },
    { type: "tf", tag: "Dialog 3", s: "Der Intercity hat zehn Minuten Verspätung.", ok: true },
    { type: "mcq", tag: "Dialog 4", q: "Wo steigt Emre um?", options: ["am Augustusplatz", "am Zoo", "am Hauptbahnhof"], answer: 0 },
    { type: "tf", tag: "Dialog 5", s: "Jonas fliegt nach Zürich.", ok: true },
    { type: "fill", tag: "trennbar", sentence: "Der Zug fährt um acht Uhr ___.", options: ["ab", "an", "um"], answer: 0 },
    { type: "fill", tag: "trennbar", sentence: "Wann ___ du in Berlin an?", options: ["kommst", "ankommst", "kommt"], answer: 0 },
    { type: "fill", tag: "trennbar", sentence: "Ich rufe dich morgen ___.", options: ["an", "ab", "ein"], answer: 0 },
    { type: "fill", tag: "trennbar", sentence: "___ du mich am Bahnhof ab?", options: ["Holst", "Abholst", "Hol"], answer: 0 },
    { type: "fill", tag: "trennbar", sentence: "Am Zoo steigen wir ___.", options: ["aus", "ab", "an"], answer: 0 },
    { type: "fill", tag: "trennbar", sentence: "Ich möchte in Halle ___.", options: ["umsteigen", "steige um", "um steigen"], answer: 0, explain: "after möchte: the infinitive in one piece, at the end" },
    { type: "fill", tag: "nehmen", sentence: "___ du den Bus oder die U-Bahn?", options: ["Nimmst", "Nehmst", "Nimmt"], answer: 0 },
    { type: "fill", tag: "mit", sentence: "Ich fahre mit ___ Fahrrad zur Arbeit.", options: ["dem", "der", "das"], answer: 0 },
    { type: "fill", tag: "mit", sentence: "Wir fahren mit ___ S-Bahn.", options: ["der", "dem", "die"], answer: 0 },
    { type: "type", tag: "trennbar", q: "Make a sentence: ich / einkaufen / heute", answers: ["Ich kaufe heute ein.", "Heute kaufe ich ein."] },
    { type: "type", tag: "trennbar", q: "Make a question: du / mitbringen / einen Kuchen?", answers: ["Bringst du einen Kuchen mit?"] },
    { type: "reply", tag: "Am Bahnhof", prompt: "Muss ich umsteigen?", options: ["Ja, in Halle.", "Ja, auf Gleis 8.", "Um acht Uhr."], answer: 0 },
    { type: "reply", tag: "Am Bahnhof", prompt: "Von welchem Gleis fährt der Zug ab?", options: ["Von Gleis 3.", "Nach Dresden.", "Mit dem Bus."], answer: 0 },
    { type: "reply", tag: "Telefon", prompt: "Also dann, bis morgen!", options: ["Ja, bis morgen! Mach's gut!", "Guten Morgen!", "Gute Besserung!"], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "When does the train to Munich leave?", words: ["Wann", "fährt", "der", "Zug", "nach", "München", "ab?"] },
    { type: "order", tag: "Bilden Sie den Satz", en: "I'll pick you up at the station.", words: ["Ich", "hole", "dich", "am", "Bahnhof", "ab."] },
    { type: "mcq", tag: "Wortschatz", q: "Was passt nicht?", options: ["der Koffer", "der Bus", "die Straßenbahn", "der Zug"], answer: 0, explain: "der Koffer is luggage; the others are transport." },
    { type: "mcq", tag: "Wortschatz", q: "Plural: der Zug → die …", options: ["Züge", "Zugs", "Zügen"], answer: 0 },
    { type: "listen", tag: "Hören", q: "Which platform?", say: "Der Regionalexpress nach Chemnitz fährt heute von Gleis neunzehn ab.", options: ["19", "9", "90"], answer: 0 },
    { type: "listen", tag: "Hören", q: "How late is the train?", say: "Achtung! Der ICE aus Berlin hat circa fünfzehn Minuten Verspätung.", options: ["15 minutes", "50 minutes", "5 minutes"], answer: 0 }
  ],

  roleplays: [
    { title: "🎫 Am Reisezentrum", brief: "You want to travel from Leipzig to Berlin. Ask at the information desk.", memo: ["Wann fährt …?", "Muss ich umsteigen?", "Von welchem Gleis?", "Einfach / Hin und zurück"], partner: "m6", you: "f4",
      turns: [
        { them: "Guten Tag! Was kann ich für Sie tun?", themEn: "Hello! What can I do for you?", hint: "Ask when the next train to Berlin leaves.", you: "Guten Tag! Wann fährt der nächste Zug nach Berlin ab?", youEn: "Hello! When does the next train to Berlin leave?" },
        { them: "Um fünfzehn Uhr zwei, mit dem ICE.", themEn: "At 15:02, on the ICE.", hint: "Ask if you have to change.", you: "Muss ich umsteigen?", youEn: "Do I have to change?" },
        { them: "Nein, der Zug fährt direkt.", themEn: "No, the train goes direct.", hint: "Ask which platform.", you: "Und von welchem Gleis fährt er ab?", youEn: "And which platform does it leave from?" },
        { them: "Von Gleis dreizehn. Möchten Sie eine Fahrkarte?", themEn: "From platform 13. Would you like a ticket?", hint: "Yes: return, second class.", you: "Ja, bitte. Hin und zurück, zweite Klasse.", youEn: "Yes, please. Return, second class." }
      ] },
    { title: "📞 Holst du mich ab?", brief: "You're on the train. Call a friend and ask them to pick you up.", memo: ["Ich komme um … an.", "Holst du mich ab?", "Auf Gleis …", "Bis gleich! Mach's gut!"], partner: "m2", you: "f2",
      turns: [
        { them: "Hallo? Wo bist du?", themEn: "Hello? Where are you?", hint: "You're on the train, nearly in Leipzig.", you: "Ich sitze im Zug. Ich bin gleich in Leipzig.", youEn: "I'm on the train. I'm nearly in Leipzig." },
        { them: "Wann kommst du an?", themEn: "When do you arrive?", hint: "At 18:40. Ask if he can pick you up.", you: "Um achtzehn Uhr vierzig. Holst du mich ab?", youEn: "At 18:40. Will you pick me up?" },
        { them: "Ja, klar! Auf welchem Gleis?", themEn: "Of course! Which platform?", hint: "Platform 10.", you: "Auf Gleis zehn.", youEn: "On platform ten." },
        { them: "Gut, dann bis gleich!", themEn: "Good, see you soon then!", hint: "End the call in a friendly way.", you: "Bis gleich! Mach's gut!", youEn: "See you soon! Take care!" }
      ] }
  ],

  projekte: [
    { title: "Projekt · Eine Bahnreise planen", intro: "Plan a day trip by train from your town (or from Leipzig) to another city in Germany, Austria or Switzerland.",
      steps: [["Vorbereitung", ["Choose a destination. Find a train connection (times, platform, changes).", "Note the price of a ticket (einfach / hin und zurück)."]], ["Durchführung", ["Make your own departures card: time, train, destination, platform.", "Write 5 sentences with separable verbs: [[Ich fahre um … ab. Ich steige in … um. Ich komme um … an.]]"]], ["Präsentation", ["Present your trip: [[Ich fahre am Samstag nach … Der Zug fährt um … ab …]]", "The others ask: [[Musst du umsteigen? Wann kommst du zurück?]]"]]],
      phrases: ["Der Zug fährt um … von Gleis … ab.", "Ich steige in … um.", "Ich komme um … in … an.", "Die Fahrkarte kostet …"],
      model: { type: "card", style: "ticket", caption: "🎫 Yuki's ticket · tap a line", title: "FAHRKARTE", sub: "Leipzig Hbf → Dresden Hbf · 2. Klasse · einfach", rows: [["Abfahrt", "14:12 · Gleis 8", "Abfahrt um vierzehn Uhr zwölf von Gleis acht"], ["Ankunft", "15:25", "Ankunft um fünfzehn Uhr fünfundzwanzig"], ["Zug", "IC 2045", "Intercity zwanzig fünfundvierzig"], ["Umsteigen", "–", "Kein Umsteigen, der Zug fährt direkt."], ["Preis", "19,90 €", "neunzehn Euro neunzig"]], foot: "Gute Reise! 🚆" } }
  ],
  pruefung: {
    skill: "Hören, Teil 3", title: "Goethe A1 listening part 3: announcements and messages",
    about: "In <b>Hören Teil 3</b> you hear short <b>announcements</b> or <b>phone messages</b> (at the station, at the airport, on an answerphone) and choose a, b or c. Usually the question is about a <b>time, a place, a platform or a number</b>.",
    tips: ["Read the question first: it tells you what to listen for (Gleis? Uhrzeit? Wo?).", "Announcements often give several numbers: the old platform and the <b>new</b> one ([[nicht von Gleis 5, sondern von Gleis 7]]).", "Key words: [[Verspätung]], [[fällt aus]], [[heute]], [[nicht … sondern]], [[Gleiswechsel]]."],
    docs: [{ type: "card", style: "board", caption: "📢 Read the transcripts (in the exam you only hear them)", title: "DURCHSAGEN", sub: "Leipzig Hauptbahnhof", rows: [["1", "Der ICE nach München fährt heute nicht von Gleis 11, sondern von Gleis 14 ab."], ["2", "Der RE nach Chemnitz um 14:48 Uhr fällt heute aus."], ["3", "Die S3 nach Halle hat circa 20 Minuten Verspätung."], ["4", "Fahrgäste nach Dresden: bitte in Riesa umsteigen."], ["5", "Der Zug aus Berlin kommt heute auf Gleis 13 an."]] }],
    items: [
      { type: "tf", s: "Der ICE nach München fährt von Gleis 14 ab.", ok: true },
      { type: "tf", s: "Der Zug nach Chemnitz fährt um 14:48 Uhr.", ok: false, explain: "« fällt heute aus » = cancelled" },
      { type: "tf", s: "Die S3 ist pünktlich.", ok: false, explain: "20 Minuten Verspätung" },
      { type: "tf", s: "Nach Dresden muss man umsteigen.", ok: true, explain: "in Riesa umsteigen" },
      { type: "tf", s: "Der Zug aus Berlin kommt auf Gleis 30 an.", ok: false, explain: "Gleis 13 (dreizehn), not 30 (dreißig)" }
    ]
  },
  spiel: {
    title: "Präfix-Puzzle · which prefix?",
    intro: "Choose the prefix that completes the sentence.",
    items: [
      { type: "mcq", q: "Der Bus kommt um 9 Uhr ___.", options: ["an", "ab", "ein"], answer: 0 },
      { type: "mcq", q: "Bitte ___steigen, die Türen schließen!", options: ["ein", "aus", "um"], answer: 0 },
      { type: "mcq", q: "Am Zoo steige ich ___.", options: ["aus", "an", "mit"], answer: 0 },
      { type: "mcq", q: "Bringst du Brötchen ___?", options: ["mit", "an", "um"], answer: 0 },
      { type: "mcq", q: "Ich rufe dich heute Abend ___.", options: ["an", "aus", "ab"], answer: 0 },
      { type: "mcq", q: "In Halle steigen wir in die S-Bahn ___.", options: ["um", "ab", "an"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "flags", title: "🚆 Train companies in D-A-CH · tap a flag", items: [
      { c: "de", country: "Deutschland", prep: "die DB (Deutsche Bahn)", say: "In Deutschland fährt man mit der Deutschen Bahn." },
      { c: "at", country: "Österreich", prep: "die ÖBB", say: "In Österreich fährt man mit der ÖBB, den Österreichischen Bundesbahnen." },
      { c: "ch", country: "die Schweiz", prep: "die SBB", say: "In der Schweiz fährt man mit der SBB, den Schweizerischen Bundesbahnen." }
    ], note: "Swiss trains are famous for being <b>pünktlich</b>; in Germany, a few minutes' <b>Verspätung</b> is a favourite topic of conversation!" }
  ],
  culture: [
    { icon: "🚆", kind: "Landeskunde", t: "Die Bahn", d: "Germany has a dense rail network: high-speed <b>ICE</b> trains link the big cities, regional trains (<b>RE, RB</b>) the smaller towns. A monthly <b>Deutschlandticket</b> covers local and regional transport all over Germany (not the ICE/IC). Check the current price before you buy." },
    { icon: "🚋", kind: "Landeskunde", t: "Bus und Bahn in der Stadt", d: "Cities have <b>S-Bahn</b> (suburban trains), <b>U-Bahn</b> (underground) and often <b>Straßenbahn</b> (tram): Leipzig, Dresden, Vienna and Zurich have big tram networks. You buy a ticket before you get on and often must <b>stamp</b> it (<b>entwerten</b>). Travelling without a ticket (<b>schwarzfahren</b>) costs a fine." },
    { icon: "🇨🇭", kind: "D-A-CH", t: "Tram, Velo, Billett", d: "Swiss German has its own words: <b>das Tram</b> (die Straßenbahn), <b>das Velo</b> (das Fahrrad), <b>das Billett</b> (die Fahrkarte), <b>der Perron</b> (der Bahnsteig). In Austria the tram is often called <b>die Bim</b>!" },
    { icon: "🚲", kind: "Übrigens", t: "Fahrrad fahren", d: "Many Germans cycle to work, especially in cities like Münster, Freiburg or Leipzig. Bikes ride on <b>Radwege</b> (cycle paths): don't walk on them!" },
    { icon: "🙃", kind: "Klischee?", t: "« German trains are always on time. »", d: "Not really! Long-distance trains in Germany are often a few minutes late, and Germans like to complain about it. Swiss trains, though, have one of the best punctuality records in Europe." }
  ],
  tips: [
    { icon: "🧩", t: "Prefix = end", d: "Separable verb in a sentence: verb in position 2, prefix at the very end: [[Ich rufe dich morgen <b>an</b>.]]" },
    { icon: "🔊", t: "Stress the prefix", d: "[[ANkommen]], [[EINsteigen]]: the stressed prefix helps you hear that the verb is separable." },
    { icon: "🚉", t: "nach / aus", d: "[[der Zug nach Berlin]] (going to) · [[der Zug aus Berlin]] (coming from)." }
  ],
  mistakes: [
    ["Ich ankomme um acht.", "Ich komme um acht an.", "prefix at the end"],
    ["Wann du kommst an?", "Wann kommst du an?", "verb in position 2"],
    ["Ich rufe an dich.", "Ich rufe dich an.", "prefix at the very end"],
    ["Ich möchte steige um.", "Ich möchte umsteigen.", "after möchte: infinitive"],
    ["Du nehmst den Bus.", "Du nimmst den Bus.", "nehmen: du nimmst"],
    ["Ich fahre mit Zug.", "Ich fahre mit dem Zug.", "mit + article"],
    ["Ich gehe mit dem Bus.", "Ich fahre mit dem Bus.", "vehicles: fahren"],
    ["Der Zug geht nach Berlin von Gleis 5.", "Der Zug fährt von Gleis 5 nach Berlin ab.", "abfahren"]
  ]
});
