// Lektion 1 · Hallo! Wie geht's? (Menschen A1, Modul 1, book pp. 11–14: Begrüßung, Befinden)
// Topic: greeting and saying goodbye · asking how someone is · introducing yourself and others · countries · the alphabet
// Grammar: personal pronouns and verb conjugation (singular) · sein · W-Fragen
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l01", rubrique: 1, num: 1,
  title: "Hello! How are you?",
  titleFr: "Hallo! Wie geht's?",
  pages: "Book pp. 11–14 · Begrüßung, Befinden",
  opener: { fr: "Hallo! Ich bin Amaka. Und wer bist du?", en: "Hello! I'm Amaka. And who are you?" },
  hero: { scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Amaka": "f4", "Tomás": "m1" } },
  situations: [
    ["👋", "Hallo und tschüs", "greet and say goodbye: [[Guten Morgen!]] · [[Hallo!]] · [[Auf Wiedersehen!]] · [[Tschüs!]]"],
    ["🙂", "Wie geht's?", "ask how someone is: [[Wie geht es Ihnen?]] · [[Wie geht's?]] · [[Danke, gut. Und dir?]]"],
    ["🪪", "Ich bin …", "introduce yourself: [[Ich heiße Amaka.]] · [[Ich komme aus Nigeria.]] · [[Ich wohne in Leipzig.]]"],
    ["🧑‍🤝‍🧑", "Das ist …", "introduce someone else: [[Das ist Tomás. Er kommt aus Spanien.]]"],
    ["🔤", "Wie bitte?", "spell your name: [[Wie schreibt man das?]] · [[O–K–A–F–O–R]]"]
  ],
  goals: [
    "Greet people at any time of day and say goodbye: [[Guten Morgen!]], [[Guten Tag!]], [[Guten Abend!]], [[Gute Nacht!]], [[Auf Wiedersehen!]], [[Tschüs!]]",
    "Ask how someone is and answer: [[Wie geht es Ihnen?]] (formal) · [[Wie geht's?]] (informal) · [[Sehr gut, danke!]] · [[Es geht.]]",
    "Say your name, where you come from and where you live: [[Ich heiße…]], [[Ich komme aus…]], [[Ich wohne in…]]",
    "Introduce another person: [[Das ist Yuki. Sie kommt aus Japan.]]",
    "Conjugate verbs in the singular: [[ich wohne]], [[du wohnst]], [[er / sie wohnt]], and [[sein]]: [[ich bin]], [[du bist]], [[er ist]]",
    "Ask W-questions: [[Wer?]], [[Wie?]], [[Woher?]], [[Wo?]], [[Was?]]",
    "Spell names with the German alphabet, including [[Ä]], [[Ö]], [[Ü]] and [[ß]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "greetings · how are you? · introducing yourself and others · spelling"],
    ["🧩", "Grammatik", "ich, du, er, sie + verb endings (singular) · sein · W-Fragen"],
    ["🗂️", "Wortschatz", "greetings · feelings · countries · places · the alphabet"],
    ["🔊", "Aussprache", "ei (heißen) or ie (Sie)?"],
    ["⭐", "The phrase to learn first", "[[Hallo! Ich heiße … Und wie heißt du?]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "First day at the language school", titleFr: "Im Kursraum · Der erste Tag",
      note: "Frau Lorenz, the teacher, welcomes the new students. Listen to the formal [[Sie]] (teacher ↔ students) and the informal [[du]] (student ↔ student).",
      scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Amaka": "f4", "Tomás": "m1" },
      lines: [
        ["Frau Lorenz", "Guten Morgen! Ich bin Sabine Lorenz, Ihre Deutschlehrerin. Herzlich willkommen!", "Good morning! I'm Sabine Lorenz, your German teacher. A warm welcome!"],
        ["Amaka", "Guten Morgen, Frau Lorenz!", "Good morning, Mrs Lorenz!"],
        ["Frau Lorenz", "Wie heißen Sie?", "What's your name?"],
        ["Amaka", "Ich heiße Amaka Okafor.", "My name is Amaka Okafor."],
        ["Frau Lorenz", "Und woher kommen Sie, Frau Okafor?", "And where are you from, Ms Okafor?"],
        ["Amaka", "Ich komme aus Nigeria, aus Lagos.", "I'm from Nigeria, from Lagos."],
        ["Tomás", "Hallo, ich bin Tomás. Und wie heißt du?", "Hi, I'm Tomás. And what's your name?"],
        ["Amaka", "Amaka. Freut mich!", "Amaka. Nice to meet you!"],
        ["Tomás", "Freut mich auch! Ich komme aus Spanien, aus Valencia.", "Nice to meet you too! I'm from Spain, from Valencia."]
      ],
      glossary: [["Wie heißen Sie? / Wie heißt du?", "What's your name? (formal / informal)"], ["Woher kommen Sie?", "Where are you from?"], ["Freut mich!", "Nice to meet you!"], ["Herzlich willkommen!", "A warm welcome!"]]
    },
    {
      id: "d2", n: 2, title: "How are you?", titleFr: "Im Treppenhaus · Wie geht es Ihnen?",
      note: "Amaka meets her neighbour, Herr Becker, on the stairs (formal), then her friend Jonas (informal). Notice [[Wie geht es Ihnen?]] vs [[Wie geht's?]] and [[Und Ihnen?]] vs [[Und dir?]].",
      scene: "maison", people: { "Herr Becker": "m4", "Amaka": "f4", "Jonas": "m5" },
      lines: [
        ["Herr Becker", "Guten Tag, Frau Okafor! Wie geht es Ihnen?", "Hello, Ms Okafor! How are you?"],
        ["Amaka", "Danke, sehr gut. Und Ihnen, Herr Becker?", "Very well, thank you. And you, Mr Becker?"],
        ["Herr Becker", "Ach, es geht. Ich bin ein bisschen müde.", "Oh, so-so. I'm a bit tired."],
        ["Amaka", "Oh! Na dann, auf Wiedersehen!", "Oh! Well then, goodbye!"],
        ["Herr Becker", "Auf Wiedersehen!", "Goodbye!"],
        ["Jonas", "Hey, Amaka! Wie geht's?", "Hey, Amaka! How's it going?"],
        ["Amaka", "Hallo, Jonas! Super, danke. Und dir?", "Hi, Jonas! Great, thanks. And you?"],
        ["Jonas", "Nicht so gut. Ich habe Stress. Tschüs, bis später!", "Not so good. I'm stressed. Bye, see you later!"],
        ["Amaka", "Tschüs!", "Bye!"]
      ],
      glossary: [["Wie geht es Ihnen?", "How are you? (formal)"], ["Wie geht's? · Und dir?", "How's it going? · And you? (informal)"], ["Es geht.", "So-so."], ["Bis später!", "See you later!"]]
    },
    {
      id: "d3", n: 3, title: "Who's that?", titleFr: "In der Pause · Wer ist das?",
      note: "In the break, Tomás shows Amaka the class photo. Listen to how he introduces other people with [[Das ist…]], [[er]] and [[sie]].",
      scene: "cafe", staff: "Die Kellnerin", people: { "Die Kellnerin": "f7", "Tomás": "m1", "Amaka": "f4" },
      lines: [
        ["Tomás", "Schau mal, das Foto vom Kurs! Das ist Yuki. Sie kommt aus Japan.", "Look, the class photo! That's Yuki. She's from Japan."],
        ["Amaka", "Und wo wohnt sie?", "And where does she live?"],
        ["Tomás", "Sie wohnt hier in Leipzig, in der Südvorstadt.", "She lives here in Leipzig, in the Südvorstadt."],
        ["Amaka", "Und wer ist das?", "And who's that?"],
        ["Tomás", "Das ist Emre. Er kommt aus der Türkei, aus Izmir.", "That's Emre. He's from Turkey, from Izmir."],
        ["Amaka", "Was spricht er? Englisch?", "What does he speak? English?"],
        ["Tomás", "Ja, er spricht Türkisch, Englisch und ein bisschen Deutsch.", "Yes, he speaks Turkish, English and a little German."],
        ["Die Kellnerin", "Zwei Kaffee, bitte schön!", "Two coffees, here you are!"],
        ["Amaka", "Danke schön!", "Thank you very much!"]
      ],
      glossary: [["Das ist …", "This / That is …"], ["Er / Sie kommt aus …", "He / She is from …"], ["Wo wohnt sie?", "Where does she live?"], ["ein bisschen", "a little"]]
    },
    {
      id: "d4", n: 4, title: "How do you spell that?", titleFr: "Im Sekretariat · Wie schreibt man das?",
      note: "Amaka registers at the school office. Listen to the spelling: German letter names, and the umlaut [[Ü]] in Frau Schütz's name.",
      scene: "bureau", staff: "Frau Schütz", people: { "Frau Schütz": "f6", "Amaka": "f4" },
      lines: [
        ["Frau Schütz", "Guten Tag! Ihr Name, bitte?", "Hello! Your name, please?"],
        ["Amaka", "Okafor. Amaka Okafor.", "Okafor. Amaka Okafor."],
        ["Frau Schütz", "Wie bitte? Wie schreibt man das?", "Sorry? How do you spell that?"],
        ["Amaka", "O – K – A – F – O – R.", "O – K – A – F – O – R."],
        ["Frau Schütz", "Danke. Und Ihre Adresse?", "Thanks. And your address?"],
        ["Amaka", "Ich wohne in der Karl-Liebknecht-Straße 12, in Leipzig.", "I live at Karl-Liebknecht-Straße 12, in Leipzig."],
        ["Frau Schütz", "Gut. Ich bin Frau Schütz, mit Ü. Bei Fragen: Zimmer 3.", "Good. I'm Mrs Schütz, with Ü. If you have questions: room 3."],
        ["Amaka", "Vielen Dank! Auf Wiedersehen!", "Thank you very much! Goodbye!"]
      ],
      glossary: [["Wie bitte?", "Sorry? Pardon?"], ["Wie schreibt man das?", "How do you spell that?"], ["die Adresse", "the address"], ["Vielen Dank!", "Thank you very much!"]]
    },
    {
      id: "d5", n: 5, title: "See you tomorrow!", titleFr: "Am Abend · Gute Nacht!",
      note: "In the evening, Yuki and Amaka leave the school. Listen to the evening greetings and the different ways of saying goodbye.",
      scene: "rue", people: { "Yuki": "f2", "Amaka": "f4" },
      lines: [
        ["Yuki", "Guten Abend, Amaka! Du bist auch im Kurs A1, oder?", "Good evening, Amaka! You're in the A1 course too, aren't you?"],
        ["Amaka", "Ja! Und du bist Yuki, richtig? Woher kommst du?", "Yes! And you're Yuki, right? Where are you from?"],
        ["Yuki", "Aus Japan, aus Osaka. Und du?", "From Japan, from Osaka. And you?"],
        ["Amaka", "Ich komme aus Nigeria. Aber ich wohne jetzt hier.", "I'm from Nigeria. But I live here now."],
        ["Yuki", "Oh, es ist schon spät. Ich gehe nach Hause. Bis morgen!", "Oh, it's late already. I'm going home. See you tomorrow!"],
        ["Amaka", "Bis morgen! Gute Nacht!", "See you tomorrow! Good night!"]
      ],
      glossary: [["Guten Abend!", "Good evening!"], ["Bis morgen!", "See you tomorrow!"], ["Gute Nacht!", "Good night! (when going to bed / late)"], ["jetzt", "now"]]
    }
  ],

  vocab: [
    { t: "Guten Morgen!", en: "Good morning!", pic: "🌅", cat: "Begrüßung" },
    { t: "Guten Tag!", en: "Hello! (formal, daytime)", pic: "☀️", cat: "Begrüßung" },
    { t: "Guten Abend!", en: "Good evening!", pic: "🌆", cat: "Begrüßung" },
    { t: "Gute Nacht!", en: "Good night!", pic: "🌙", cat: "Begrüßung" },
    { t: "Hallo!", en: "Hello! Hi!", pic: "👋", cat: "Begrüßung" },
    { t: "Grüß Gott!", en: "Hello! (southern Germany, Austria)", pic: "⛰️", cat: "Begrüßung" },
    { t: "Grüezi!", en: "Hello! (Switzerland)", pic: "🇨🇭", cat: "Begrüßung" },
    { t: "Moin!", en: "Hi! (northern Germany, any time of day)", pic: "⚓", cat: "Begrüßung" },
    { t: "Auf Wiedersehen!", en: "Goodbye! (formal)", pic: "🤝", cat: "Verabschiedung" },
    { t: "Tschüs!", en: "Bye!", pic: "👋", cat: "Verabschiedung", alt: ["Tschüss!"] },
    { t: "Bis morgen!", en: "See you tomorrow!", pic: "📅", cat: "Verabschiedung" },
    { t: "Bis später!", en: "See you later!", pic: "⏳", cat: "Verabschiedung" },
    { t: "Wie geht es Ihnen?", en: "How are you? (formal)", pic: "🙂", cat: "Befinden" },
    { t: "Wie geht's?", en: "How's it going? (informal)", pic: "😃", cat: "Befinden" },
    { t: "sehr gut", en: "very well", pic: "😄", cat: "Befinden" },
    { t: "gut", en: "well, good", pic: "🙂", cat: "Befinden" },
    { t: "Es geht.", en: "So-so.", pic: "😐", cat: "Befinden" },
    { t: "nicht so gut", en: "not so good", pic: "😕", cat: "Befinden" },
    { t: "schlecht", en: "bad, badly", pic: "😞", cat: "Befinden" },
    { t: "müde", en: "tired", pic: "🥱", cat: "Befinden" },
    { t: "danke", en: "thank you, thanks", pic: "🙏", cat: "Befinden", note: "[[Danke schön!]] · [[Vielen Dank!]]" },
    { t: "bitte", en: "please; here you are", pic: "🫴", cat: "Befinden" },
    { t: "der Name", pl: "die Namen", g: "m", en: "the name", pic: "🏷️", cat: "Person" },
    { t: "der Vorname", pl: "die Vornamen", g: "m", en: "the first name", pic: "🔤", cat: "Person" },
    { t: "der Familienname", pl: "die Familiennamen", g: "m", en: "the surname", pic: "👨‍👩‍👧", cat: "Person" },
    { t: "die Adresse", pl: "die Adressen", g: "f", en: "the address", pic: "🏠", cat: "Person" },
    { t: "die Straße", pl: "die Straßen", g: "f", en: "the street", pic: "🛣️", cat: "Person" },
    { t: "die Stadt", pl: "die Städte", g: "f", en: "the town, city", pic: "🏙️", cat: "Person" },
    { t: "das Land", pl: "die Länder", g: "n", en: "the country", pic: "🗺️", cat: "Person" },
    { t: "der Kurs", pl: "die Kurse", g: "m", en: "the course, class", pic: "📚", cat: "Person" },
    { t: "die Lehrerin", pl: "die Lehrerinnen", g: "f", en: "the (female) teacher", pic: "👩‍🏫", cat: "Person" },
    { t: "heißen", en: "to be called", pic: "🏷️", cat: "Verben", note: "[[Ich heiße Amaka.]]" },
    { t: "kommen (aus)", en: "to come (from)", pic: "✈️", cat: "Verben", note: "[[Ich komme aus Nigeria.]]" },
    { t: "wohnen (in)", en: "to live (in)", pic: "🏡", cat: "Verben", note: "[[Ich wohne in Leipzig.]]" },
    { t: "sein", en: "to be", pic: "⭐", cat: "Verben", note: "[[ich bin]], [[du bist]], [[er ist]]" },
    { t: "sprechen", en: "to speak", pic: "🗣️", cat: "Verben", note: "[[er spricht]] (e → i)" },
    { t: "Deutschland", en: "Germany", pic: "🇩🇪", cat: "Länder" },
    { t: "Österreich", en: "Austria", pic: "🇦🇹", cat: "Länder" },
    { t: "die Schweiz", g: "f", en: "Switzerland", pic: "🇨🇭", cat: "Länder", note: "[[aus der Schweiz]]" },
    { t: "die Türkei", g: "f", en: "Turkey", pic: "🇹🇷", cat: "Länder", note: "[[aus der Türkei]]" },
    { t: "Spanien", en: "Spain", pic: "🇪🇸", cat: "Länder" },
    { t: "Japan", en: "Japan", pic: "🇯🇵", cat: "Länder" },
    { t: "Nigeria", en: "Nigeria", pic: "🇳🇬", cat: "Länder" },
    { t: "die USA", g: "pl", en: "the USA", pic: "🇺🇸", cat: "Länder", note: "[[aus den USA]]" },
    { t: "wer?", en: "who?", pic: "👤", cat: "W-Fragen" },
    { t: "wie?", en: "how? what? (name)", pic: "❔", cat: "W-Fragen" },
    { t: "woher?", en: "where from?", pic: "🧭", cat: "W-Fragen" },
    { t: "wo?", en: "where?", pic: "📍", cat: "W-Fragen" },
    { t: "was?", en: "what?", pic: "❓", cat: "W-Fragen" }
  ],

  grammar: [
    {
      id: "g-konj",
      title: "Personal pronouns and verb endings (singular): [[ich wohne]], [[du wohnst]], [[er / sie wohnt]]",
      body: [
        "A German verb has a <b>stem</b> and an <b>ending</b>: [[wohn|en]] → stem <b>wohn-</b>. The ending changes with the person: <b>ich -e</b> · <b>du -st</b> · <b>er / sie / es -t</b>.",
        "[[heißen]] ends in -ß, so du only adds <b>-t</b>: [[du heißt]] (not ~~du heißst~~).",
        "[[Sie]] with a capital S is the <b>formal you</b> (one or several people). It takes the same form as the plural: [[Wie heißen Sie?]] · [[Woher kommen Sie?]] Use [[du]] with friends, family, children and fellow students.",
        "Some verbs change their vowel with du and er/sie: [[sprechen]] → [[du sprichst]], [[er spricht]]. More in Lektion 3."
      ],
      info: [
        { type: "conj", title: "🧮 Conjugation · tap a form · then quiz yourself", verbs: [
          { inf: "wohnen", en: "to live", forms: ["ich wohn|e", "du wohn|st", "er wohn|t", "wir wohn|en", "ihr wohn|t", "sie wohn|en"] },
          { inf: "kommen", en: "to come", forms: ["ich komm|e", "du komm|st", "er komm|t", "wir komm|en", "ihr komm|t", "sie komm|en"] },
          { inf: "heißen", en: "to be called", forms: ["ich heiß|e", "du heiß|t", "er heiß|t", "wir heiß|en", "ihr heiß|t", "sie heiß|en"] }
        ], note: "This Lektion focuses on the singular (ich, du, er/sie) and on <b>Sie</b>. The plural (wir, ihr, sie) comes in Lektion 2." },
        { type: "compare", title: "🤝 du or Sie?", cols: [
          { head: "Sie · formal", en: "strangers, officials, older people, at work", color: "#2f6db5", pic: "👔", lines: [["Wie heißen Sie?", "What's your name?"], ["Woher kommen Sie?", "Where are you from?"], ["Wie geht es Ihnen?", "How are you?"], ["Auf Wiedersehen, Frau Lorenz!", "Goodbye, Mrs Lorenz!"]] },
          { head: "du · informal", en: "friends, family, children, students", color: "#e8a317", pic: "🧢", lines: [["Wie heißt du?", "What's your name?"], ["Woher kommst du?", "Where are you from?"], ["Wie geht's? Und dir?", "How's it going? And you?"], ["Tschüs, Jonas!", "Bye, Jonas!"]] }
        ], note: "With <b>Sie</b>, use <b>Herr</b> / <b>Frau</b> + surname: [[Herr Becker]], [[Frau Okafor]]. With <b>du</b>, use the first name." }
      ],
      widget: {
        type: "combo", label: "Build the sentence · pick a person and a verb",
        rows: [{ k: "ich", label: "ich (Amaka)" }, { k: "du", label: "du (Tomás)" }, { k: "er", label: "er (Emre)" }, { k: "Sie", label: "Sie (Frau Lorenz)" }],
        cols: [{ k: "heissen", label: "🏷️ heißen" }, { k: "kommen", label: "✈️ kommen aus" }, { k: "wohnen", label: "🏡 wohnen in" }],
        out: {
          "ich|heissen": ["Ich heiße Amaka.", "My name is Amaka.", "ich → -e"], "ich|kommen": ["Ich komme aus Nigeria.", "I'm from Nigeria."], "ich|wohnen": ["Ich wohne in Leipzig.", "I live in Leipzig."],
          "du|heissen": ["Du heißt Tomás.", "Your name is Tomás.", "heißen: du heiß<b>t</b> (the ß already gives the s sound)"], "du|kommen": ["Du kommst aus Spanien.", "You're from Spain.", "du → -st"], "du|wohnen": ["Du wohnst in Leipzig.", "You live in Leipzig."],
          "er|heissen": ["Er heißt Emre.", "His name is Emre.", "er → -t"], "er|kommen": ["Er kommt aus der Türkei.", "He's from Turkey.", "aus <b>der</b> Türkei: some country names have an article"], "er|wohnen": ["Er wohnt in Leipzig.", "He lives in Leipzig."],
          "Sie|heissen": ["Sie heißen Sabine Lorenz.", "Your name is Sabine Lorenz.", "formal Sie → -en, like the infinitive"], "Sie|kommen": ["Sie kommen aus Deutschland.", "You're from Germany."], "Sie|wohnen": ["Sie wohnen in Leipzig.", "You live in Leipzig."]
        }
      }
    },
    {
      id: "g-sein",
      title: "The verb [[sein]] (to be) is irregular",
      body: [
        "[[sein]] is the most important verb and it is completely irregular: [[ich bin]] · [[du bist]] · [[er / sie ist]] · [[Sie sind]].",
        "Use it for names, origins and feelings: [[Ich bin Tomás.]] · [[Bist du auch im Kurs?]] · [[Er ist müde.]]"
      ],
      info: [
        { type: "conj", title: "⭐ sein · tap a form", verbs: [{ inf: "sein", en: "to be", forms: ["ich |bin", "du |bist", "er |ist", "wir |sind", "ihr |seid", "sie |sind"] }] },
        { type: "scale", title: "😊 Wie geht's? · from bad to great", colors: ["#d0263d", "#1f8a4c"], items: [
          { v: 6, fr: "Schlecht.", en: "bad", pic: "😞" }, { v: 28, fr: "Nicht so gut.", en: "not so good", pic: "😕" }, { v: 50, fr: "Es geht.", en: "so-so", pic: "😐" },
          { v: 74, fr: "Gut, danke.", en: "fine, thanks", pic: "🙂" }, { v: 95, fr: "Sehr gut! Super!", en: "very well! great!", pic: "😄" }
        ], ends: ["−", "+ + +"] }
      ],
      widget: {
        type: "sort", label: "bin, bist or ist? Tap a sentence, then its column",
        cols: [{ k: "bin", label: "bin", color: "#2f6db5" }, { k: "bist", label: "bist", color: "#e8a317" }, { k: "ist", label: "ist", color: "#1f8a4c" }],
        items: [
          { t: "Ich … Amaka.", k: "bin", say: "Ich bin Amaka." }, { t: "Du … Yuki, richtig?", k: "bist", say: "Du bist Yuki, richtig?" },
          { t: "Das … Emre.", k: "ist", say: "Das ist Emre." }, { t: "Herr Becker … müde.", k: "ist", say: "Herr Becker ist müde." },
          { t: "… du auch im Kurs?", k: "bist", say: "Bist du auch im Kurs?" }, { t: "Ich … aus Spanien.", k: "bin", say: "Ich bin aus Spanien." },
          { t: "Sie (she) … Lehrerin.", k: "ist", say: "Sie ist Lehrerin." }
        ]
      }
    },
    {
      id: "g-wfragen",
      title: "W-Fragen: [[Wer?]] [[Wie?]] [[Woher?]] [[Wo?]] [[Was?]] · the verb comes second",
      body: [
        "In a W-question, the <b>question word</b> is in position 1 and the <b>verb</b> is in position 2. The subject comes after the verb: [[Woher kommst du?]]",
        "The same rule works in statements: <b>the verb is always the 2nd element</b>: [[Ich komme aus Japan.]] · [[Jetzt wohne ich in Leipzig.]]",
        "[[wo]] = where (place) · [[woher]] = where from (origin). [[Wie]] asks for a name or a manner: [[Wie heißt du?]] · [[Wie geht's?]]"
      ],
      info: [
        { type: "sk", title: "🧱 The verb is in position 2 · tap a row", cols: ["p1", "v", "mf"], head: { p1: "Position 1", v: "Verb · Pos. 2", mf: "the rest" }, rows: [
          { parts: [["Wie", "p1"], ["heißt", "v"], ["du?", "mf"]], en: "What's your name?" },
          { parts: [["Woher", "p1"], ["kommen", "v"], ["Sie?", "mf"]], en: "Where are you from?" },
          { parts: [["Wo", "p1"], ["wohnt", "v"], ["Yuki?", "mf"]], en: "Where does Yuki live?" },
          { parts: [["Was", "p1"], ["spricht", "v"], ["Emre?", "mf"]], en: "What does Emre speak?" },
          { parts: [["Ich", "p1"], ["komme", "v"], ["aus Nigeria.", "mf"]], en: "I'm from Nigeria." },
          { parts: [["Jetzt", "p1"], ["wohne", "v"], ["ich in Leipzig.", "mf"]], en: "Now I live in Leipzig." }
        ], note: "Red box = the verb, always in position 2. In the last row, [[jetzt]] takes position 1, so [[ich]] moves after the verb." },
        { type: "card", style: "board", caption: "❓ Question words · tap a line", title: "W-FRAGEN", sub: "W-Wort + Verb + …?", rows: [
          ["Wer ist das?", "Das ist Emre.", "Wer ist das? Das ist Emre."], ["Wie heißen Sie?", "Ich heiße Okafor.", "Wie heißen Sie? Ich heiße Okafor."], ["Woher kommst du?", "Aus Japan.", "Woher kommst du? Aus Japan."],
          ["Wo wohnen Sie?", "In Leipzig.", "Wo wohnen Sie? In Leipzig."], ["Was sprichst du?", "Englisch und Deutsch.", "Was sprichst du? Englisch und Deutsch."]
        ], foot: "The voice goes down at the end of a W-question ↘" }
      ],
      widget: {
        type: "sort", label: "Which question word? Sort the answers",
        cols: [{ k: "wer", label: "Wer?", color: "#2f6db5" }, { k: "woher", label: "Woher?", color: "#d0263d" }, { k: "wo", label: "Wo?", color: "#1f8a4c" }, { k: "wie", label: "Wie?", color: "#7b4fb5" }],
        items: [
          { t: "Das ist Frau Lorenz.", k: "wer" }, { t: "Aus Österreich.", k: "woher" }, { t: "In Berlin.", k: "wo" }, { t: "Ich heiße Jonas.", k: "wie" },
          { t: "Ich komme aus der Schweiz.", k: "woher" }, { t: "Danke, gut!", k: "wie" }, { t: "Ich wohne in Wien.", k: "wo" }, { t: "Das ist Tomás.", k: "wer" }
        ]
      }
    },
    {
      id: "g-gruss",
      title: "Greetings through the day, and [[du]]-greetings vs [[Sie]]-greetings",
      body: [
        "Time of day: [[Guten Morgen!]] (until about 10–11 a.m.) · [[Guten Tag!]] (daytime, formal) · [[Guten Abend!]] (from about 6 p.m.) · [[Gute Nacht!]] (only when leaving late or going to bed).",
        "Informal: [[Hallo!]] · [[Hi!]] · [[Tschüs!]] · [[Bis später!]] Formal: [[Guten Tag!]] · [[Auf Wiedersehen!]] On the phone: [[Auf Wiederhören!]]",
        "Regional: [[Moin!]] in the north, [[Grüß Gott!]] and [[Servus!]] in Bavaria and Austria, [[Grüezi!]] in Switzerland."
      ],
      info: [
        { type: "timeline", title: "🕐 What do you say when?", ends: ["morgens", "mittags", "nachts"], items: [
          { x: 8, fr: "Guten Morgen!", en: "Good morning!", pic: "🌅" }, { x: 36, fr: "Guten Tag!", en: "Hello! (daytime)", pic: "☀️" },
          { x: 66, fr: "Guten Abend!", en: "Good evening!", pic: "🌆" }, { x: 92, fr: "Gute Nacht!", en: "Good night!", pic: "🌙" }
        ] },
        { type: "ladder", title: "🪜 From formal to casual", levels: [
          { name: "formell", en: "Sie", color: "#2f6db5", ex: ["Guten Tag, Herr Becker!", "Wie geht es Ihnen?", "Auf Wiedersehen!"] },
          { name: "neutral", en: "everyone", color: "#0f7b6c", ex: ["Guten Morgen!", "Guten Abend!", "Bis morgen!"] },
          { name: "informell", en: "du", color: "#e8a317", ex: ["Hallo, Jonas!", "Wie geht's?", "Tschüs!"] }
        ] }
      ],
      widget: {
        type: "combo", label: "Who are you greeting? · pick a person and a moment",
        rows: [{ k: "becker", label: "👴 Herr Becker (Sie)" }, { k: "jonas", label: "🧢 Jonas (du)" }],
        cols: [{ k: "morgen", label: "🌅 8 Uhr, hello" }, { k: "abend", label: "🌆 19 Uhr, hello" }, { k: "bye", label: "👋 goodbye" }],
        out: {
          "becker|morgen": ["Guten Morgen, Herr Becker! Wie geht es Ihnen?", "Good morning, Mr Becker! How are you?"], "becker|abend": ["Guten Abend, Herr Becker!", "Good evening, Mr Becker!"], "becker|bye": ["Auf Wiedersehen, Herr Becker!", "Goodbye, Mr Becker!"],
          "jonas|morgen": ["Morgen, Jonas! Wie geht's?", "Morning, Jonas! How's it going?", "informal: just [[Morgen!]]"], "jonas|abend": ["Hallo, Jonas!", "Hi, Jonas!", "[[Hallo]] works at any time of day"], "jonas|bye": ["Tschüs, Jonas! Bis morgen!", "Bye, Jonas! See you tomorrow!"]
        }
      }
    },
    {
      id: "g-laender",
      title: "Countries: [[aus Deutschland]], but [[aus der Schweiz]] · the alphabet",
      body: [
        "Most country names have <b>no article</b>: [[Ich komme aus Deutschland / Österreich / Spanien / Japan / Nigeria.]]",
        "A few have an article: <b>die</b> → [[aus der Schweiz]], [[aus der Türkei]], [[aus der Ukraine]] · plural <b>die USA</b> → [[aus den USA]] · <b>der</b> → [[aus dem Iran]].",
        "Spelling: German letter names are different from English. [[J]] = Jott, [[V]] = Fau, [[W]] = Weh, [[Y]] = Üpsilon, [[Z]] = Zett. Double letters: [[Doppel-L]]. Umlauts: [[A-Umlaut]] (Ä). [[ß]] = Eszett."
      ],
      info: [
        { type: "flags", title: "🌍 Woher kommst du? · tap a flag", items: [
          { c: "de", country: "Deutschland", prep: "aus Deutschland", say: "Ich komme aus Deutschland." }, { c: "at", country: "Österreich", prep: "aus Österreich", say: "Ich komme aus Österreich." },
          { c: "ch", country: "die Schweiz", prep: "aus der Schweiz", g: "f", say: "Ich komme aus der Schweiz." }, { c: "tr", country: "die Türkei", prep: "aus der Türkei", g: "f", say: "Ich komme aus der Türkei." },
          { c: "es", country: "Spanien", prep: "aus Spanien", say: "Ich komme aus Spanien." }, { c: "jp", country: "Japan", prep: "aus Japan", say: "Ich komme aus Japan." },
          { c: "ng", country: "Nigeria", prep: "aus Nigeria", say: "Ich komme aus Nigeria." }, { c: "us", country: "die USA", prep: "aus den USA", g: "pl", say: "Ich komme aus den USA." },
          { c: "ir", country: "der Iran", prep: "aus dem Iran", g: "m", say: "Ich komme aus dem Iran." }, { c: "ua", country: "die Ukraine", prep: "aus der Ukraine", g: "f", say: "Ich komme aus der Ukraine." }
        ], note: "Coloured border = the country has an article: <span class='g-f'>die</span> → aus <b>der</b>, <span class='g-m'>der</span> → aus <b>dem</b>, <span class='g-pl'>die (plural)</span> → aus <b>den</b>." },
        { type: "alphabet" }
      ],
      widget: { type: "spell", words: ["Okafor", "Lorenz", "Schütz", "Becker", "Yuki", "Leipzig", "Straße", "Österreich", "Jonas", "Weber", "Müller", "Zürich"] }
    }
  ],

  expressions: [
    { fn: "Sich begrüßen und verabschieden", fnEn: "hello and goodbye", icon: "👋", items: [
      ["Guten Morgen! · Guten Tag! · Guten Abend!", "Good morning! · Hello! · Good evening!", "std", true],
      ["Hallo! · Hi!", "Hello! · Hi!", "du", true],
      ["Auf Wiedersehen!", "Goodbye!", "sie", true],
      ["Tschüs! · Bis später! · Bis morgen!", "Bye! · See you later! · See you tomorrow!", "du", true],
      ["Gute Nacht!", "Good night!", "std"],
      ["Herzlich willkommen!", "A warm welcome!", "std"]
    ] },
    { fn: "Nach dem Befinden fragen", fnEn: "how are you?", icon: "🙂", items: [
      ["Wie geht es Ihnen?", "How are you?", "sie", true],
      ["Wie geht's? · Wie geht es dir?", "How's it going? · How are you?", "du", true],
      ["Danke, sehr gut! · Gut, danke.", "Very well, thanks! · Fine, thanks.", "std", true],
      ["Es geht. · Nicht so gut.", "So-so. · Not so good.", "std"],
      ["Und Ihnen? · Und dir?", "And you? (formal · informal)", "std", true]
    ] },
    { fn: "Sich und andere vorstellen", fnEn: "introductions", icon: "🪪", items: [
      ["Ich heiße … · Ich bin … · Mein Name ist …", "My name is … · I'm …", "std", true],
      ["Ich komme aus … · Ich wohne in …", "I'm from … · I live in …", "std", true],
      ["Wie heißen Sie? · Wie heißt du?", "What's your name?", "std", true],
      ["Das ist … Er / Sie kommt aus …", "This is … He / She is from …", "std"],
      ["Freut mich!", "Nice to meet you!", "std", true]
    ] },
    { fn: "Nachfragen und buchstabieren", fnEn: "checking and spelling", icon: "🔤", items: [
      ["Wie bitte?", "Sorry? Pardon?", "std", true],
      ["Wie schreibt man das?", "How do you spell that?", "std", true],
      ["Können Sie das bitte buchstabieren?", "Can you spell that, please?", "sie"],
      ["Noch einmal, bitte.", "Once more, please.", "std"]
    ] }
  ],
  flow: { type: "flow", title: "🗺️ Conversation map · meeting someone new (du)", lanes: ["Tomás", "Amaka"], av: ["m1", "f4"], steps: [
    { s: 0, fr: "Hallo! Ich bin Tomás. Wie heißt du?", en: "Hi! I'm Tomás. What's your name?" },
    { s: 1, fr: "Ich heiße Amaka. Freut mich!", en: "My name's Amaka. Nice to meet you!", alt: ["Ich bin Amaka.", "Mein Name ist Amaka."] },
    { s: 0, fr: "Woher kommst du?", en: "Where are you from?" },
    { s: 1, fr: "Aus Nigeria. Und du?", en: "From Nigeria. And you?" },
    { s: 0, fr: "Ich komme aus Spanien. Wo wohnst du?", en: "I'm from Spain. Where do you live?" },
    { s: 1, fr: "Hier in Leipzig.", en: "Here in Leipzig." }
  ] },

  sounds: {
    intro: "Two spellings that English speakers often mix up: <b>ei</b> sounds like English “eye” ([[heißen]], [[drei]]) and <b>ie</b> sounds like a long “ee” ([[Sie]], [[vier]]). Rule of thumb: say the <b>second</b> letter's English name: e<b>i</b> → “eye”, i<b>e</b> → “ee”.",
    letters: [
      { l: "ei · ai", name: "[aɪ̯] · heißen", tip: "Like English “eye”: [[heißen]], [[drei]], [[nein]], [[die Schweiz]], [[ein bisschen]]. ai sounds the same: [[der Mai]].", ex: ["heißen", "drei", "nein", "Schweiz"] },
      { l: "ie", name: "[iː] · Sie", tip: "A long “ee”, lips spread: [[Sie]], [[wie]], [[vier]], [[die]], [[Wiedersehen]].", ex: ["Sie", "wie", "vier", "Wiedersehen"] },
      { l: "ä · ö · ü", name: "Umlaute", tip: "[[ä]] ≈ the e in “bed”. For [[ö]], say “ay” with rounded lips; for [[ü]], say “ee” with rounded lips: [[Österreich]], [[Grüß Gott]], [[Frau Schütz]].", ex: ["Österreich", "Grüß Gott", "müde", "Schütz"] }
    ],
    pairs: [
      { a: ["der Wein", "the wine"], b: ["Wien", "Vienna"], note: "ei / ie" },
      { a: ["die Reise", "the trip"], b: ["der Riese", "the giant"], note: "ei / ie" },
      { a: ["leider", "unfortunately"], b: ["die Lieder", "the songs"], note: "ei / ie" },
      { a: ["Wie heißen Sie?", "What's your name?"], b: ["Wie heißt du?", "What's your name? (du)"], note: "Sie / du" },
      { a: ["Wo wohnen Sie?", "Where do you live?"], b: ["Woher kommen Sie?", "Where are you from?"], note: "wo / woher" },
      { a: ["schon", "already"], b: ["schön", "beautiful"], note: "o / ö" }
    ]
  },
  classify: {
    label: "👂 ei oder ie?", q: "Listen: do you hear ei (“eye”) or ie (“ee”)?",
    options: ["ei · heißen", "ie · Sie"],
    items: [
      { say: "drei", a: 0 }, { say: "vier", a: 1 }, { say: "nein", a: 0 }, { say: "wie", a: 1 },
      { say: "die Schweiz", a: 0 }, { say: "Wiedersehen", a: 1 }, { say: "frei", a: 0 }, { say: "der Brief", a: 1 }, { say: "ein bisschen", a: 0 }, { say: "lieben", a: 1 }
    ]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Amaka kommt aus Nigeria.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Tomás kommt aus …", options: ["Spanien", "Japan", "der Türkei"], answer: 0 },
    { type: "tf", tag: "Dialog 1", s: "Frau Lorenz ist Deutschlehrerin.", ok: true },
    { type: "tf", tag: "Dialog 2", s: "Herr Becker ist sehr gut gelaunt.", ok: false, explain: "« Es geht. Ich bin ein bisschen müde. »" },
    { type: "mcq", tag: "Dialog 2", q: "Wie geht es Jonas?", options: ["Nicht so gut, er hat Stress.", "Super!", "Sehr gut, danke."], answer: 0 },
    { type: "tf", tag: "Dialog 3", s: "Yuki wohnt in Leipzig.", ok: true },
    { type: "mcq", tag: "Dialog 3", q: "Emre kommt aus …", options: ["der Türkei", "Japan", "Österreich"], answer: 0 },
    { type: "tf", tag: "Dialog 4", s: "Frau Schütz schreibt man mit Ü.", ok: true },
    { type: "fill", tag: "Konjugation", sentence: "Ich ___ Amaka.", options: ["heiße", "heißt", "heißen"], answer: 0 },
    { type: "fill", tag: "Konjugation", sentence: "Woher ___ du?", options: ["kommst", "komme", "kommt"], answer: 0 },
    { type: "fill", tag: "Konjugation", sentence: "Yuki ___ in Leipzig.", options: ["wohnt", "wohnst", "wohne"], answer: 0 },
    { type: "fill", tag: "Konjugation", sentence: "Wie ___ Sie?", options: ["heißen", "heißt", "heiße"], answer: 0 },
    { type: "fill", tag: "Konjugation", sentence: "Wie heiß___ du?", options: ["t", "st", "e"], answer: 0, explain: "heißen: du heißt (no extra s)." },
    { type: "fill", tag: "sein", sentence: "Ich ___ Tomás.", options: ["bin", "bist", "ist"], answer: 0 },
    { type: "fill", tag: "sein", sentence: "Das ___ Frau Lorenz.", options: ["ist", "bin", "bist"], answer: 0 },
    { type: "fill", tag: "sein", sentence: "___ du auch im Kurs?", options: ["Bist", "Ist", "Bin"], answer: 0 },
    { type: "type", tag: "Konjugation", q: "Write the du-form: wohnen → du …", answers: ["wohnst", "du wohnst"] },
    { type: "fill", tag: "W-Fragen", sentence: "___ kommen Sie? — Aus Österreich.", options: ["Woher", "Wo", "Wer"], answer: 0 },
    { type: "fill", tag: "W-Fragen", sentence: "___ wohnst du? — In Berlin.", options: ["Wo", "Woher", "Was"], answer: 0 },
    { type: "fill", tag: "W-Fragen", sentence: "___ ist das? — Das ist Emre.", options: ["Wer", "Wie", "Was"], answer: 0 },
    { type: "fill", tag: "W-Fragen", sentence: "___ geht es Ihnen?", options: ["Wie", "Wo", "Wer"], answer: 0 },
    { type: "fill", tag: "Länder", sentence: "Ich komme aus ___ Schweiz.", options: ["der", "die", "—"], answer: 0 },
    { type: "fill", tag: "Länder", sentence: "Er kommt aus ___ Deutschland.", options: ["—", "der", "dem"], answer: 0, explain: "Deutschland has no article." },
    { type: "reply", tag: "Was passt?", prompt: "Wie geht es Ihnen?", options: ["Danke, gut. Und Ihnen?", "Ich heiße Becker.", "Aus Spanien."], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Hallo, ich bin Jonas!", options: ["Hallo, Jonas! Ich bin Amaka. Freut mich!", "Gute Nacht!", "In Leipzig."], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Wie schreibt man das?", options: ["L – O – R – E – N – Z.", "Danke, gut.", "Aus Japan."], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Tschüs, bis morgen!", options: ["Tschüs!", "Guten Morgen!", "Freut mich!"], answer: 0 },
    { type: "mcq", tag: "du oder Sie?", q: "You meet your new boss, Frau Wagner. What do you say?", options: ["Guten Tag, Frau Wagner! Wie geht es Ihnen?", "Hallo! Wie geht's?", "Hi, Wagner! Und dir?"], answer: 0 },
    { type: "mcq", tag: "Begrüßung", q: "It's 9 p.m. and you arrive at a party. You say…", options: ["Guten Abend!", "Guten Morgen!", "Gute Nacht!"], answer: 0, explain: "Gute Nacht is only for leaving late or going to bed." },
    { type: "mcq", tag: "Wortschatz", q: "Was passt nicht? · Which one is NOT a greeting?", options: ["Wie bitte?", "Moin!", "Grüezi!", "Servus!"], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "Where does Yuki live?", words: ["Wo", "wohnt", "Yuki?"] },
    { type: "order", tag: "Bilden Sie den Satz", en: "Now I live in Leipzig.", words: ["Jetzt", "wohne", "ich", "in", "Leipzig."] },
    { type: "order", tag: "Dialog", lines: true, words: ["Hallo! Wie heißt du?", "Ich heiße Yuki. Und du?", "Ich bin Emre. Woher kommst du?", "Aus Japan."] },
    { type: "listen", tag: "Hören", q: "Where is the person from?", say: "Guten Tag! Mein Name ist Berger. Ich komme aus Österreich, aus Graz.", options: ["Austria", "Switzerland", "Germany"], answer: 0 },
    { type: "listen", tag: "Hören", q: "How is the person?", say: "Ach, es geht. Ich bin heute sehr müde.", options: ["so-so, tired", "very well", "bad, ill"], answer: 0 }
  ],

  roleplays: [
    { title: "🪪 Im Kurs · Stell dich vor!", brief: "First day at the language school. Another student talks to you. Use du.", memo: ["Ich heiße…", "Ich komme aus…", "Ich wohne in…", "Freut mich!"], partner: "m1", you: "f4",
      turns: [
        { them: "Hallo! Ich bin Tomás. Wie heißt du?", themEn: "Hi! I'm Tomás. What's your name?", hint: "Say your name and that you're pleased to meet him.", you: "Hallo, Tomás! Ich heiße Amaka. Freut mich!", youEn: "Hi, Tomás! My name's Amaka. Nice to meet you!" },
        { them: "Woher kommst du?", themEn: "Where are you from?", hint: "From Nigeria, from Lagos. Ask him back.", you: "Ich komme aus Nigeria, aus Lagos. Und du?", youEn: "I'm from Nigeria, from Lagos. And you?" },
        { them: "Aus Spanien. Und wo wohnst du?", themEn: "From Spain. And where do you live?", hint: "Here in Leipzig.", you: "Ich wohne hier in Leipzig.", youEn: "I live here in Leipzig." },
        { them: "Ich auch! Bis morgen!", themEn: "Me too! See you tomorrow!", hint: "Say bye, see you tomorrow.", you: "Tschüs, bis morgen!", youEn: "Bye, see you tomorrow!" }
      ] },
    { title: "👴 Im Treppenhaus · Sie", brief: "You meet your older neighbour, Frau Krause, in the morning. Be formal.", memo: ["Guten Morgen…", "Wie geht es Ihnen?", "Und Ihnen?", "Auf Wiedersehen!"], partner: "f6", you: "m3",
      turns: [
        { them: "Guten Morgen!", themEn: "Good morning!", hint: "Greet her by name (Frau Krause) and ask how she is.", you: "Guten Morgen, Frau Krause! Wie geht es Ihnen?", youEn: "Good morning, Mrs Krause! How are you?" },
        { them: "Danke, gut. Und Ihnen?", themEn: "Fine, thanks. And you?", hint: "Say: so-so, you're a bit tired.", you: "Es geht. Ich bin ein bisschen müde.", youEn: "So-so. I'm a bit tired." },
        { them: "Oh! Na dann, einen schönen Tag!", themEn: "Oh! Well then, have a nice day!", hint: "Thank her and say goodbye formally.", you: "Danke! Auf Wiedersehen!", youEn: "Thanks! Goodbye!" }
      ] },
    { title: "🔤 Im Sekretariat · Wie schreibt man das?", brief: "You register for a course. The secretary needs your details. Spell your surname.", memo: ["Mein Name ist…", "Ich komme aus…", "Ich wohne in…", "letter by letter"], partner: "f6", you: "m2",
      turns: [
        { them: "Guten Tag! Wie heißen Sie?", themEn: "Hello! What's your name?", hint: "Your name is Karim Haddad.", you: "Guten Tag! Mein Name ist Karim Haddad.", youEn: "Hello! My name is Karim Haddad." },
        { them: "Wie bitte? Wie schreibt man das?", themEn: "Sorry? How do you spell that?", hint: "Spell Haddad: H – A – Doppel-D – A – D.", you: "H – A – Doppel-D – A – D.", youEn: "H – A – double D – A – D." },
        { them: "Danke. Und woher kommen Sie?", themEn: "Thank you. And where are you from?", hint: "You're from Syria, and you live in Leipzig now.", you: "Ich komme aus Syrien. Jetzt wohne ich in Leipzig.", youEn: "I'm from Syria. Now I live in Leipzig." }
      ] }
  ],

  projekte: [
    { title: "Projekt · Unser Kurs-Plakat", intro: "Make a class poster (or a personal page) introducing the people in your course: who they are, where they come from and where they live.",
      steps: [["Vorbereitung", ["Interview three people (classmates, friends, or invent them): name, country, town.", "Find each country's flag and the capital or home town."]], ["Durchführung", ["Write one card per person: [[Das ist… Er / Sie kommt aus… und wohnt in…]]", "Put the cards on a world map: draw a line from each home country to your town."]], ["Präsentation", ["Present one person to the class with [[Das ist…]].", "Count: how many countries are in your class?"]]],
      phrases: ["Das ist …", "Er / Sie kommt aus …", "Er / Sie wohnt in …", "Er / Sie spricht …"],
      model: { type: "form", style: "badge", caption: "🪪 Example · a class-poster card · tap a line", title: "DEUTSCHKURS A1 · LEIPZIG", flag: "ng", photo: "f4", fields: [["Vorname", "Amaka", "Vorname: Amaka"], ["Familienname", "Okafor", "Familienname: Okafor"], ["Land", "Nigeria", "Sie kommt aus Nigeria."], ["Wohnort", "Leipzig", "Sie wohnt in Leipzig."], ["Sprachen", "Englisch, Igbo, ein bisschen Deutsch", "Sie spricht Englisch, Igbo und ein bisschen Deutsch."]] } }
  ],
  pruefung: {
    skill: "Sprechen, Teil 1", title: "Goethe A1, speaking part 1: introducing yourself",
    about: "In the <b>Sprechen</b> paper of the Goethe-Zertifikat A1 (Start Deutsch 1), part 1 is a short self-introduction. A card shows key words: <b>Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?</b> You say one sentence for each. Then the examiner may ask you to <b>spell</b> your name or say a number.",
    tips: ["Learn one sentence per key word by heart: [[Ich heiße…]] · [[Ich komme aus…]] · [[Ich wohne in…]]", "Speak slowly and clearly; short sentences are fine.", "If you don't understand: [[Wie bitte?]] or [[Noch einmal, bitte.]] It doesn't cost you points.", "Practise spelling your name and street with the German alphabet."],
    items: [
      { type: "mcq", q: "The card says « Land? ». What do you say?", options: ["Ich komme aus Nigeria.", "Ich wohne in Lagos.", "Ich heiße Ada."], answer: 0 },
      { type: "mcq", q: "The card says « Wohnort? ». What do you say?", options: ["Ich wohne in Leipzig.", "Ich komme aus Leipzig.", "Ich bin müde."], answer: 0 },
      { type: "listen", q: "The examiner asks: what must you do?", say: "Buchstabieren Sie bitte Ihren Namen.", options: ["spell your name", "say your age", "say your address"], answer: 0 },
      { type: "mcq", q: "You didn't understand the examiner. You say…", options: ["Wie bitte?", "Tschüs!", "Freut mich!"], answer: 0 },
      { type: "listen", q: "What is the person's name?", say: "Mein Name ist Jana Wolf. W – O – L – F.", options: ["Jana Wolf", "Jana Volf", "Hanna Wolf"], answer: 0 }
    ]
  },
  spiel: {
    title: "Grüß Gott oder Moin? · Where in D-A-CH?",
    intro: "German greetings change from region to region. Where would you hear these?",
    items: [
      { type: "mcq", q: "« Moin! »", options: ["in northern Germany (Hamburg, Bremen…)", "in Austria", "in Switzerland"], answer: 0 },
      { type: "mcq", q: "« Grüezi! »", options: ["in Switzerland", "in Berlin", "in Vienna"], answer: 0 },
      { type: "mcq", q: "« Servus! »", options: ["in Bavaria and Austria", "in Hamburg", "in Zurich only"], answer: 0 },
      { type: "mcq", q: "« Grüß Gott! »", options: ["in southern Germany and Austria", "in northern Germany", "only in churches"], answer: 0 },
      { type: "mcq", q: "« Tschüs! »", options: ["everywhere, informally", "only in Switzerland", "only in writing"], answer: 0 },
      { type: "mcq", q: "« Ade! » (or « Adieu! »)", options: ["goodbye in the south-west and Switzerland", "hello in Hamburg", "good night in Austria"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "card", style: "board", caption: "🌍 D-A-CH · where people speak German · tap a line", title: "DEUTSCH IN EUROPA", sub: "the D-A-CH countries and more", rows: [
      ["Deutschland (D)", "Berlin · about 84 million people", "Deutschland. Die Hauptstadt ist Berlin."], ["Österreich (A)", "Wien · about 9 million", "Österreich. Die Hauptstadt ist Wien."], ["die Schweiz (CH)", "Bern · German, French, Italian, Romansh", "Die Schweiz. In der Schweiz spricht man vier Sprachen."],
      ["Liechtenstein", "Vaduz · German only", "In Liechtenstein spricht man Deutsch."], ["Luxemburg · Belgien · Südtirol", "German is one of the official languages", "Auch in Luxemburg, in Belgien und in Südtirol spricht man Deutsch."]
    ], foot: "D-A-CH = Deutschland · Austria · Confoederatio Helvetica" }
  ],
  culture: [
    { icon: "🤝", kind: "Landeskunde", t: "Händeschütteln", d: "When people meet for the first time, especially at work, they usually <b>shake hands</b> and look each other in the eye. Friends often hug; kisses on the cheek are less common than in France or Spain." },
    { icon: "👔", kind: "Landeskunde", t: "du oder Sie?", d: "Adults who don't know each other use <b>Sie</b> and <b>Herr / Frau + surname</b>. Young people, students and many start-ups use <b>du</b> straight away. If you're not sure, start with Sie: the older or more senior person usually offers the du (<i>Wir können du sagen!</i>)." },
    { icon: "⚓", kind: "D-A-CH", t: "Moin, Servus, Grüezi", d: "In the north people say <b>Moin</b> (even in the evening!), in Bavaria and Austria <b>Grüß Gott</b> or <b>Servus</b>, and in German-speaking Switzerland <b>Grüezi</b> (formal) or <b>Hoi</b> / <b>Sali</b> (informal)." },
    { icon: "🔤", kind: "Sprache", t: "Ä, Ö, Ü und ß", d: "German has three <b>Umlaute</b> and the <b>Eszett</b> (ß). If your keyboard has none, write <b>ae, oe, ue</b> and <b>ss</b>: Schütz → Schuetz, Straße → Strasse. In Switzerland, people never use ß: they always write ss." },
    { icon: "🙃", kind: "Klischee?", t: "« Die Deutschen sind immer formell. »", d: "Not really: in many workplaces, sports clubs and universities everyone uses du. But the formal Sie is still normal with officials, doctors, neighbours you don't know well and older people." },
    { icon: "💬", kind: "Übrigens", t: "« Wie geht's? » is a real question", d: "In English « How are you? » is often just hello. In German, people expect a real answer, and they may tell you if they're tired or stressed! With strangers, a simple [[Guten Tag!]] is enough." }
  ],
  tips: [
    { icon: "🧠", t: "Learn questions and answers in pairs", d: "[[Wie heißt du? — Ich heiße…]] · [[Woher kommst du? — Aus…]] · [[Wo wohnst du? — In…]]" },
    { icon: "🎯", t: "The verb is always number 2", d: "Question word or subject first, then the verb: [[Woher kommst du?]] · [[Jetzt wohne ich hier.]]" },
    { icon: "🔠", t: "Sie with a capital S", d: "In writing, formal [[Sie]] and [[Ihnen]] are always capitalised. Small [[sie]] = she or they." }
  ],
  mistakes: [
    ["Wie heißst du?", "Wie heißt du?", "heißen: du heißt"],
    ["Ich bin heiße Amaka.", "Ich heiße Amaka. / Ich bin Amaka.", "one verb only"],
    ["Woher du kommst?", "Woher kommst du?", "verb in position 2"],
    ["Ich komme von Spanien.", "Ich komme aus Spanien.", "countries: aus"],
    ["Ich komme aus Schweiz.", "Ich komme aus der Schweiz.", "die Schweiz → aus der Schweiz"],
    ["Wo kommst du?", "Woher kommst du?", "origin: woher"],
    ["Wie geht es Sie?", "Wie geht es Ihnen?", "Ihnen, not Sie"],
    ["Gute Nacht! (arriving at 20 Uhr)", "Guten Abend!", "Gute Nacht = going to bed"]
  ]
});
