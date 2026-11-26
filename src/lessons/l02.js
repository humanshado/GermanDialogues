// Lektion 2 · Was sind Sie von Beruf? (Menschen A1, Modul 1, book pp. 15–18: Angaben zur Person, Berufe)
// Topic: talking about your job and personal details · business cards and online profiles · a short profile text
// Grammar: verb conjugation singular and plural · negation with nicht · word formation -in · numbers 1–100
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l02", rubrique: 1, num: 2,
  title: "What do you do?",
  titleFr: "Was sind Sie von Beruf?",
  pages: "Book pp. 15–18 · Angaben zur Person, Berufe",
  opener: { fr: "Ich bin Ingenieurin. Und was machst du beruflich?", en: "I'm an engineer. And what do you do for a living?" },
  hero: { scene: "fete", people: { "Amaka": "f4", "Jonas": "m5", "Lisa": "f1", "Malte": "m2" } },
  situations: [
    ["💼", "Mein Beruf", "your job: [[Ich bin Krankenpfleger.]] · [[Ich arbeite bei Siemens.]] · [[Ich studiere Medizin.]]"],
    ["🎂", "Wie alt?", "age and numbers: [[Ich bin 34 Jahre alt.]] · [[Meine Telefonnummer ist…]]"],
    ["💍", "Familienstand", "marital status: [[Ich bin ledig / verheiratet / geschieden.]]"],
    ["🚫", "Nein, nicht…", "say what's not true: [[Ich bin nicht verheiratet.]] · [[Wir wohnen nicht in Berlin.]]"],
    ["📇", "Visitenkarte & Profil", "read business cards and online profiles, write a short profile (Steckbrief)"]
  ],
  goals: [
    "Ask about and say your job: [[Was sind Sie von Beruf?]] · [[Was machst du beruflich?]] · [[Ich bin Ärztin.]] (no article!)",
    "Make job titles feminine with [[-in]]: [[der Lehrer]] → [[die Lehrerin]], [[der Arzt]] → [[die Ärztin]]",
    "Conjugate verbs in the plural: [[wir wohnen]], [[ihr wohnt]], [[sie / Sie wohnen]]",
    "Say what is not true with [[nicht]]: [[Ich arbeite nicht.]] · [[Das ist nicht richtig.]]",
    "Count from 0 to 100 and say your age and phone number: [[Ich bin dreiunddreißig.]]",
    "Talk about your marital status: [[ledig]], [[verheiratet]], [[geschieden]], [[verwitwet]]",
    "Read a business card or an online profile, and write a short text about yourself"
  ],
  glance: [
    ["🗣️", "Kommunikation", "jobs · age · phone numbers · marital status · a profile"],
    ["🧩", "Grammatik", "full verb conjugation (wir, ihr, sie/Sie) · nicht · -in · numbers 1–100"],
    ["🗂️", "Wortschatz", "jobs and workplaces · personal details · numbers"],
    ["🔊", "Aussprache", "the numbers: dreizehn ↔ dreißig, and ‘backwards’ numbers (einundzwanzig)"],
    ["⭐", "The phrase to learn first", "[[Was sind Sie von Beruf? — Ich bin…]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "At a party: jobs", titleFr: "Auf einer Party · Was machst du beruflich?",
      note: "At Jonas's birthday party, Amaka meets Lisa. Notice: job titles come <b>without an article</b>: [[Ich bin Ingenieurin.]]",
      scene: "fete", people: { "Lisa": "f1", "Amaka": "f4" },
      lines: [
        ["Lisa", "Hallo! Ich bin Lisa, eine Kollegin von Jonas.", "Hi! I'm Lisa, a colleague of Jonas."],
        ["Amaka", "Hallo, Lisa! Ich heiße Amaka. Was machst du beruflich?", "Hi, Lisa! I'm Amaka. What do you do for a living?"],
        ["Lisa", "Ich bin Programmiererin. Ich arbeite mit Jonas bei einer IT-Firma. Und du?", "I'm a programmer. I work with Jonas at an IT company. And you?"],
        ["Amaka", "Ich bin Ingenieurin. Aber hier in Deutschland arbeite ich noch nicht. Ich lerne Deutsch.", "I'm an engineer. But here in Germany I'm not working yet. I'm learning German."],
        ["Lisa", "Dein Deutsch ist schon gut!", "Your German is already good!"],
        ["Amaka", "Danke! Und was ist Jonas von Beruf? Auch Programmierer?", "Thanks! And what does Jonas do? Is he a programmer too?"],
        ["Lisa", "Nein, er ist nicht Programmierer. Er ist Grafiker.", "No, he isn't a programmer. He's a graphic designer."]
      ],
      glossary: [["Was machst du beruflich?", "What do you do for a living?"], ["Ich bin Ingenieurin.", "I'm an engineer. (no article!)"], ["arbeiten bei", "to work at (a company)"], ["noch nicht", "not yet"]]
    },
    {
      id: "d2", n: 2, title: "We're a couple", titleFr: "Auf der Party · Seid ihr verheiratet?",
      note: "Malte and Lisa talk to Amaka about themselves. Listen to the plural forms: [[wir sind]], [[ihr seid]], [[wir wohnen]].",
      scene: "fete", people: { "Malte": "m2", "Lisa": "f1", "Amaka": "f4" },
      lines: [
        ["Malte", "Hallo, ich bin Malte, Lisas Freund.", "Hi, I'm Malte, Lisa's boyfriend."],
        ["Amaka", "Freut mich! Seid ihr verheiratet?", "Nice to meet you! Are you married?"],
        ["Lisa", "Nein, wir sind nicht verheiratet. Aber wir wohnen zusammen, in Plagwitz.", "No, we're not married. But we live together, in Plagwitz."],
        ["Amaka", "Und was bist du von Beruf, Malte?", "And what do you do, Malte?"],
        ["Malte", "Ich bin Krankenpfleger. Ich arbeite im Krankenhaus, oft nachts.", "I'm a nurse. I work in the hospital, often at night."],
        ["Amaka", "Oh, das ist anstrengend!", "Oh, that's tiring!"],
        ["Malte", "Ja, aber ich arbeite gern mit Menschen. Und du, bist du verheiratet?", "Yes, but I like working with people. And you, are you married?"],
        ["Amaka", "Nein, ich bin ledig.", "No, I'm single."]
      ],
      glossary: [["Seid ihr verheiratet?", "Are you (plural) married?"], ["zusammen", "together"], ["das Krankenhaus", "the hospital"], ["ledig", "single, unmarried"]]
    },
    {
      id: "d3", n: 3, title: "How old are you? Your number?", titleFr: "Am Ende der Party · Deine Nummer?",
      note: "Jonas and Amaka swap phone numbers. Listen to the numbers: German says the <b>units before the tens</b>: [[dreiundvierzig]] = 3 + 40.",
      scene: "fete", people: { "Jonas": "m5", "Amaka": "f4" },
      lines: [
        ["Jonas", "Danke fürs Kommen, Amaka! Schöne Party, oder?", "Thanks for coming, Amaka! Nice party, isn't it?"],
        ["Amaka", "Ja, super! Wie alt bist du jetzt, Jonas?", "Yes, great! How old are you now, Jonas?"],
        ["Jonas", "Ich bin heute dreißig. Alt, oder?", "I'm thirty today. Old, isn't it?"],
        ["Amaka", "Ach was! Ich bin auch schon dreiunddreißig.", "Oh come on! I'm already thirty-three."],
        ["Jonas", "Hast du WhatsApp? Wie ist deine Handynummer?", "Have you got WhatsApp? What's your mobile number?"],
        ["Amaka", "Null – eins – fünf – sieben, dann vierundzwanzig, achtundsechzig, neunzehn.", "Zero – one – five – seven, then twenty-four, sixty-eight, nineteen."],
        ["Jonas", "Noch einmal, bitte: vierundzwanzig, achtundsechzig …", "Once more, please: twenty-four, sixty-eight …"],
        ["Amaka", "… neunzehn. Richtig!", "… nineteen. Right!"]
      ],
      glossary: [["Wie alt bist du?", "How old are you?"], ["Ich bin 33 (Jahre alt).", "I'm 33 (years old)."], ["die Handynummer", "the mobile number"], ["Noch einmal, bitte.", "Once more, please."]]
    },
    {
      id: "d4", n: 4, title: "At the job centre", titleFr: "In der Arbeitsagentur · Ihre Daten, bitte",
      note: "Amaka gives her details to an advisor. Listen to the formal questions about personal data.",
      scene: "bureau", staff: "Herr Wolff", people: { "Herr Wolff": "m6", "Amaka": "f4" },
      lines: [
        ["Herr Wolff", "Guten Tag, Frau Okafor. Ich brauche noch ein paar Informationen. Wie alt sind Sie?", "Hello, Ms Okafor. I still need some information. How old are you?"],
        ["Amaka", "Ich bin dreiunddreißig.", "I'm thirty-three."],
        ["Herr Wolff", "Familienstand?", "Marital status?"],
        ["Amaka", "Ledig.", "Single."],
        ["Herr Wolff", "Und was sind Sie von Beruf?", "And what is your profession?"],
        ["Amaka", "Ich bin Bauingenieurin. Ich habe acht Jahre Berufserfahrung, in Lagos.", "I'm a civil engineer. I have eight years of work experience, in Lagos."],
        ["Herr Wolff", "Sehr gut. Und welche Sprachen sprechen Sie?", "Very good. And which languages do you speak?"],
        ["Amaka", "Englisch, Igbo und Yoruba. Und jetzt ein bisschen Deutsch!", "English, Igbo and Yoruba. And now a little German!"]
      ],
      glossary: [["der Familienstand", "marital status"], ["Was sind Sie von Beruf?", "What is your profession?"], ["die Berufserfahrung", "work experience"], ["welche Sprachen?", "which languages?"]]
    },
    {
      id: "d5", n: 5, title: "Students in the plural", titleFr: "Im Kurs · Was macht ihr?",
      note: "Frau Lorenz asks two students about their work. Listen to [[ihr]] (you, plural) and [[wir]].",
      scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Yuki": "f2", "Emre": "m3" },
      lines: [
        ["Frau Lorenz", "Yuki, Emre, was macht ihr beruflich?", "Yuki, Emre, what do you do for a living?"],
        ["Yuki", "Wir arbeiten beide im Hotel. Ich bin Köchin.", "We both work in a hotel. I'm a cook."],
        ["Emre", "Und ich bin Kellner. Wir arbeiten zusammen im Hotel am Markt.", "And I'm a waiter. We work together at the Hotel am Markt."],
        ["Frau Lorenz", "Arbeitet ihr auch am Wochenende?", "Do you work at the weekend too?"],
        ["Emre", "Ja, leider. Aber wir arbeiten nicht am Montag.", "Yes, unfortunately. But we don't work on Mondays."],
        ["Frau Lorenz", "Und wohnt ihr auch in Leipzig?", "And do you live in Leipzig too?"],
        ["Yuki", "Ich ja. Emre wohnt nicht in Leipzig, er wohnt in Halle.", "I do. Emre doesn't live in Leipzig, he lives in Halle."]
      ],
      glossary: [["Was macht ihr?", "What do you (plural) do?"], ["beide", "both"], ["leider", "unfortunately"], ["am Wochenende", "at the weekend"]]
    }
  ],

  vocab: [
    { t: "der Beruf", pl: "die Berufe", g: "m", en: "the job, profession", pic: "💼", cat: "Beruf" },
    { t: "der Lehrer / die Lehrerin", en: "the teacher", pic: "🧑‍🏫", cat: "Berufe" },
    { t: "der Arzt / die Ärztin", en: "the doctor", pic: "🩺", cat: "Berufe" },
    { t: "der Krankenpfleger / die Krankenpflegerin", en: "the nurse", pic: "🏥", cat: "Berufe" },
    { t: "der Ingenieur / die Ingenieurin", en: "the engineer", pic: "👷", cat: "Berufe" },
    { t: "der Programmierer / die Programmiererin", en: "the programmer", pic: "💻", cat: "Berufe" },
    { t: "der Koch / die Köchin", en: "the cook, chef", pic: "🧑‍🍳", cat: "Berufe" },
    { t: "der Kellner / die Kellnerin", en: "the waiter, waitress", pic: "🍽️", cat: "Berufe" },
    { t: "der Verkäufer / die Verkäuferin", en: "the shop assistant", pic: "🛍️", cat: "Berufe" },
    { t: "der Journalist / die Journalistin", en: "the journalist", pic: "📰", cat: "Berufe" },
    { t: "der Student / die Studentin", en: "the (university) student", pic: "🎓", cat: "Berufe" },
    { t: "der Friseur / die Friseurin", en: "the hairdresser", pic: "💇", cat: "Berufe" },
    { t: "der Grafiker / die Grafikerin", en: "the graphic designer", pic: "🎨", cat: "Berufe" },
    { t: "der Hausmann / die Hausfrau", en: "the house husband / housewife", pic: "🏠", cat: "Berufe" },
    { t: "die Firma", pl: "die Firmen", g: "f", en: "the company", pic: "🏢", cat: "Arbeitsplatz" },
    { t: "das Krankenhaus", pl: "die Krankenhäuser", g: "n", en: "the hospital", pic: "🏥", cat: "Arbeitsplatz" },
    { t: "das Hotel", pl: "die Hotels", g: "n", en: "the hotel", pic: "🏨", cat: "Arbeitsplatz" },
    { t: "die Schule", pl: "die Schulen", g: "f", en: "the school", pic: "🏫", cat: "Arbeitsplatz" },
    { t: "die Universität", pl: "die Universitäten", g: "f", en: "the university", pic: "🏛️", cat: "Arbeitsplatz" },
    { t: "arbeiten", en: "to work", pic: "⚒️", cat: "Verben", note: "[[du arbeitest]], [[er arbeitet]] (extra e!)" },
    { t: "studieren", en: "to study (at university)", pic: "📖", cat: "Verben" },
    { t: "lernen", en: "to learn", pic: "✏️", cat: "Verben" },
    { t: "machen", en: "to do, make", pic: "🛠️", cat: "Verben" },
    { t: "das Alter", g: "n", en: "the age", pic: "🎂", cat: "Person", noDict: true },
    { t: "der Familienstand", g: "m", en: "the marital status", pic: "📋", cat: "Person" },
    { t: "ledig", en: "single, unmarried", pic: "🙋", cat: "Person" },
    { t: "verheiratet", en: "married", pic: "💍", cat: "Person" },
    { t: "geschieden", en: "divorced", pic: "💔", cat: "Person" },
    { t: "verwitwet", en: "widowed", pic: "🕯️", cat: "Person" },
    { t: "die Telefonnummer", pl: "die Telefonnummern", g: "f", en: "the phone number", pic: "☎️", cat: "Person" },
    { t: "die Handynummer", pl: "die Handynummern", g: "f", en: "the mobile number", pic: "📱", cat: "Person" },
    { t: "die E-Mail-Adresse", pl: "die E-Mail-Adressen", g: "f", en: "the email address", pic: "📧", cat: "Person" },
    { t: "die Sprache", pl: "die Sprachen", g: "f", en: "the language", pic: "🗣️", cat: "Person" },
    { t: "die Visitenkarte", pl: "die Visitenkarten", g: "f", en: "the business card", pic: "📇", cat: "Person" },
    { t: "der Kollege / die Kollegin", en: "the colleague", pic: "🧑‍🤝‍🧑", cat: "Person" },
    { t: "null", en: "zero", pic: "0️⃣", cat: "Zahlen" },
    { t: "zwölf", en: "twelve", pic: "🕛", cat: "Zahlen" },
    { t: "sechzehn", en: "sixteen", pic: "1️⃣", cat: "Zahlen", note: "sechs → se<b>ch</b>zehn (no s)" },
    { t: "siebzehn", en: "seventeen", pic: "7️⃣", cat: "Zahlen", note: "sieben → sie<b>b</b>zehn" },
    { t: "zwanzig", en: "twenty", pic: "2️⃣", cat: "Zahlen" },
    { t: "einundzwanzig", en: "twenty-one", pic: "🎲", cat: "Zahlen" },
    { t: "dreißig", en: "thirty", pic: "3️⃣", cat: "Zahlen", note: "with ß, not z!" },
    { t: "hundert", en: "a hundred", pic: "💯", cat: "Zahlen" },
    { t: "nicht", en: "not", pic: "🚫", cat: "Wörter" },
    { t: "auch", en: "also, too", pic: "➕", cat: "Wörter" },
    { t: "zusammen", en: "together", pic: "👫", cat: "Wörter" },
    { t: "leider", en: "unfortunately", pic: "😔", cat: "Wörter" }
  ],

  grammar: [
    {
      id: "g-plural",
      title: "The full conjugation: [[wir]], [[ihr]], [[sie]] and [[Sie]]",
      body: [
        "Plural endings: <b>wir -en</b> · <b>ihr -t</b> · <b>sie / Sie -en</b>. So [[wir]], [[sie]] (they) and [[Sie]] (formal you) always look like the infinitive: [[wir wohnen]], [[sie wohnen]], [[Sie wohnen]].",
        "[[ihr]] is the informal <b>you plural</b> (two friends, your classmates): [[Was macht ihr?]] · [[Wo wohnt ihr?]]",
        "Stems ending in <b>-t</b> or <b>-d</b> add an <b>e</b> to make it pronounceable: [[du arbeitest]], [[er arbeitet]], [[ihr arbeitet]].",
        "Watch [[sein]]: [[wir sind]], [[ihr seid]], [[sie sind]]."
      ],
      info: [
        { type: "conj", title: "🧮 Regular verbs and sein · tap a form · quiz me", verbs: [
          { inf: "wohnen", en: "to live", forms: ["ich wohn|e", "du wohn|st", "er wohn|t", "wir wohn|en", "ihr wohn|t", "sie wohn|en"] },
          { inf: "arbeiten", en: "to work", forms: ["ich arbeit|e", "du arbeit|est", "er arbeit|et", "wir arbeit|en", "ihr arbeit|et", "sie arbeit|en"] },
          { inf: "sein", en: "to be", forms: ["ich |bin", "du |bist", "er |ist", "wir |sind", "ihr |seid", "sie |sind"] }
        ], note: "Ending pattern: <b>e · st · t · en · t · en</b>. Learn it like a song!" },
        { type: "compare", title: "👥 Three kinds of ‘you’", cols: [
          { head: "du", en: "one person, informal", color: "#e8a317", pic: "🧑", lines: [["Wo wohnst du?", "Where do you live?"]] },
          { head: "ihr", en: "several people, informal", color: "#1f8a4c", pic: "🧑‍🤝‍🧑", lines: [["Wo wohnt ihr?", "Where do you (all) live?"]] },
          { head: "Sie", en: "one or several, formal", color: "#2f6db5", pic: "👔", lines: [["Wo wohnen Sie?", "Where do you live?"]] }
        ] }
      ],
      widget: {
        type: "combo", label: "Build the sentence · pick a subject and a verb",
        rows: [{ k: "wir", label: "wir (Yuki + Emre)" }, { k: "ihr", label: "ihr (Lisa + Malte)" }, { k: "sie", label: "sie (they)" }, { k: "Sie", label: "Sie (Herr Wolff)" }],
        cols: [{ k: "arbeiten", label: "⚒️ arbeiten im Hotel" }, { k: "wohnen", label: "🏡 wohnen in Leipzig" }, { k: "sein", label: "💍 sein verheiratet" }],
        out: {
          "wir|arbeiten": ["Wir arbeiten im Hotel.", "We work in a hotel."], "wir|wohnen": ["Wir wohnen in Leipzig.", "We live in Leipzig."], "wir|sein": ["Wir sind verheiratet.", "We're married."],
          "ihr|arbeiten": ["Ihr arbeitet im Hotel.", "You (all) work in a hotel.", "stem arbeit- + e + t"], "ihr|wohnen": ["Ihr wohnt in Leipzig.", "You (all) live in Leipzig."], "ihr|sein": ["Ihr seid verheiratet.", "You (all) are married.", "sein: ihr <b>seid</b>"],
          "sie|arbeiten": ["Sie arbeiten im Hotel.", "They work in a hotel."], "sie|wohnen": ["Sie wohnen in Leipzig.", "They live in Leipzig."], "sie|sein": ["Sie sind verheiratet.", "They're married."],
          "Sie|arbeiten": ["Arbeiten Sie im Hotel?", "Do you work in a hotel?", "formal Sie = same form as they"], "Sie|wohnen": ["Wohnen Sie in Leipzig?", "Do you live in Leipzig?"], "Sie|sein": ["Sind Sie verheiratet?", "Are you married?"]
        }
      }
    },
    {
      id: "g-beruf",
      title: "Jobs: [[Ich bin Lehrer.]] (no article) · feminine with [[-in]]",
      body: [
        "To say your job, use [[sein]] + job title <b>without an article</b>: [[Ich bin Ärztin.]] · [[Er ist Kellner.]] Or: [[Ich arbeite als Koch.]]",
        "Most female job titles add <b>-in</b>: [[der Lehrer]] → [[die Lehrerin]]. The plural is <b>-innen</b>: [[die Lehrerinnen]]. Some also take an umlaut: [[der Arzt]] → [[die Ärztin]], [[der Koch]] → [[die Köchin]].",
        "Workplaces: [[Ich arbeite bei Siemens / bei einer Firma.]] (company) · [[im Krankenhaus]], [[im Hotel]] · [[in einer Schule]]."
      ],
      info: [
        { type: "gender", title: "👩‍⚕️👨‍⚕️ He works as … / She works as …", cols: [
          { g: "m", badge: "der", head: "male", items: [["der Lehrer", "teacher"], ["der Arzt", "doctor"], ["der Koch", "cook"], ["der Student", "student"], ["der Kellner", "waiter"]] },
          { g: "f", badge: "die", head: "female · + in", items: [["die Lehrer|in", "teacher"], ["die Ärzt|in", "doctor (+ umlaut)"], ["die Köch|in", "cook (+ umlaut)"], ["die Student|in", "student"], ["die Kellner|in", "waitress"]], note: "Plural: die Lehrer<b>innen</b> (double n)" }
        ] },
        { type: "pics", title: "💼 Berufe · tap a job", items: [
          { t: "Ich bin Ärztin.", pic: "👩‍⚕️", en: "doctor" }, { t: "Ich bin Koch.", pic: "👨‍🍳", en: "cook" }, { t: "Ich bin Lehrerin.", pic: "👩‍🏫", en: "teacher" }, { t: "Ich bin Programmierer.", pic: "👨‍💻", en: "programmer" },
          { t: "Ich bin Friseurin.", pic: "💇‍♀️", en: "hairdresser" }, { t: "Ich bin Ingenieur.", pic: "👷‍♂️", en: "engineer" }, { t: "Ich bin Studentin.", pic: "👩‍🎓", en: "student" }, { t: "Ich bin Verkäufer.", pic: "🧑‍💼", en: "shop assistant" }
        ] }
      ],
      widget: {
        type: "sort", label: "Male or female? Sort the job titles",
        cols: [{ k: "m", label: "der … (male)", color: "#2f6db5" }, { k: "f", label: "die … -in (female)", color: "#d0263d" }],
        items: [{ t: "Ärztin", k: "f" }, { t: "Kellner", k: "m" }, { t: "Köchin", k: "f" }, { t: "Verkäufer", k: "m" }, { t: "Journalistin", k: "f" }, { t: "Friseur", k: "m" }, { t: "Programmiererin", k: "f" }, { t: "Student", k: "m" }]
      }
    },
    {
      id: "g-nicht",
      title: "Saying no with [[nicht]]",
      body: [
        "[[nicht]] negates a verb, an adjective or a whole statement: [[Ich arbeite nicht.]] · [[Er ist nicht verheiratet.]] · [[Das ist nicht richtig.]]",
        "Position: usually <b>at the end</b> of the sentence, or <b>before</b> the word it negates: [[Emre wohnt nicht in Leipzig.]] · [[Ich bin nicht müde.]]",
        "A job title can be negated with [[nicht]]: [[Er ist nicht Programmierer.]] (For nouns with ein you will learn [[kein]] in Lektion 5.)"
      ],
      info: { type: "compare", title: "➕ / ➖ Yes or no?", cols: [
        { head: "positiv", color: "#1f8a4c", lines: [["Ich arbeite am Montag.", "I work on Mondays."], ["Sie ist verheiratet.", "She's married."], ["Wir wohnen in Berlin.", "We live in Berlin."]] },
        { head: "negativ · nicht", color: "#d0263d", lines: [["Ich arbeite am Montag nicht.", "I don't work on Mondays."], ["Sie ist nicht verheiratet.", "She's not married."], ["Wir wohnen nicht in Berlin.", "We don't live in Berlin."]] }
      ], note: "No ‘do’ in German! ~~Ich do not arbeite~~ → just [[Ich arbeite nicht.]]" },
      widget: {
        type: "combo", label: "Make it negative · pick a person and a statement",
        rows: [{ k: "ich", label: "ich" }, { k: "emre", label: "Emre" }, { k: "wir", label: "wir" }],
        cols: [{ k: "verh", label: "💍 verheiratet sein" }, { k: "arb", label: "⚒️ am Sonntag arbeiten" }, { k: "berlin", label: "🏙️ in Berlin wohnen" }],
        out: {
          "ich|verh": ["Ich bin nicht verheiratet.", "I'm not married."], "ich|arb": ["Ich arbeite am Sonntag nicht.", "I don't work on Sundays."], "ich|berlin": ["Ich wohne nicht in Berlin.", "I don't live in Berlin."],
          "emre|verh": ["Emre ist nicht verheiratet.", "Emre isn't married."], "emre|arb": ["Emre arbeitet am Sonntag nicht.", "Emre doesn't work on Sundays."], "emre|berlin": ["Emre wohnt nicht in Berlin.", "Emre doesn't live in Berlin.", "nicht before the place"],
          "wir|verh": ["Wir sind nicht verheiratet.", "We're not married."], "wir|arb": ["Wir arbeiten am Sonntag nicht.", "We don't work on Sundays."], "wir|berlin": ["Wir wohnen nicht in Berlin.", "We don't live in Berlin."]
        }
      }
    },
    {
      id: "g-zahlen",
      title: "Numbers 0–100: units first, then tens · [[einundzwanzig]]",
      body: [
        "0–12 must be learned: [[null]], [[eins]], [[zwei]], [[drei]], [[vier]], [[fünf]], [[sechs]], [[sieben]], [[acht]], [[neun]], [[zehn]], [[elf]], [[zwölf]].",
        "13–19 = unit + zehn: [[dreizehn]], [[vierzehn]]… but [[sechzehn]] (no s) and [[siebzehn]] (no en).",
        "Tens end in -zig: [[zwanzig]], [[vierzig]]… but [[dreißig]] with ß! [[sechzig]], [[siebzig]] again shortened.",
        "21–99 are said <b>backwards</b>: unit + <b>und</b> + ten, all in one word: [[einundzwanzig]] (1 + 20), [[siebenundvierzig]] (7 + 40). Tip: write the second digit first when you listen!",
        "Phone numbers are often said in pairs: [[0157 24 68 19]] → null eins fünf sieben, vierundzwanzig, achtundsechzig, neunzehn."
      ],
      info: [
        { type: "numbers", title: "🔢 Tap a number · the tricky ones are highlighted", list: [1, 2, 3, 6, 7, 11, 12, 13, 16, 17, 20, 21, 30, 33, 40, 47, 60, 66, 70, 77, 88, 99, 100], hl: [16, 17, 30, 60, 70], math: { 21: "1 + 20", 33: "3 + 30", 47: "7 + 40", 66: "6 + 60", 77: "7 + 70", 88: "8 + 80", 99: "9 + 90" } },
        { type: "pattern", title: "🔄 21–99 · read them backwards", rows: [[{ opts: ["ein", "zwei", "drei", "vier", "fünf"] }, "und", { opts: ["zwanzig", "dreißig", "vierzig", "fünfzig"] }]], note: "[[fünfundfünfzig]] = 55 · [[zweiunddreißig]] = 32" }
      ],
      widget: { type: "numbers", min: 0, max: 100, label: "Zahlen 0–100 · hear it, read it, write it" }
    },
    {
      id: "g-profil",
      title: "Reading a business card and writing a short profile (Steckbrief)",
      body: [
        "A <b>Visitenkarte</b> gives name, job, company, address, phone and email. A <b>Steckbrief</b> (profile) lists the key facts.",
        "Writing a profile text: use one verb per fact, verb in position 2: [[Ich heiße…]] · [[Ich bin … Jahre alt.]] · [[Ich komme aus…]] · [[Ich wohne in…]] · [[Ich bin…]] (job) · [[Ich spreche…]] · [[Ich bin ledig / verheiratet.]]"
      ],
      info: [
        { type: "form", style: "badge", caption: "📇 A business card · tap a line", title: "Okafor Bau-Consulting", flag: "de", photo: "f4", fields: [["", "Amaka Okafor", "Amaka Okafor"], ["", "Bauingenieurin (M.Sc.)", "Bauingenieurin"], ["Adresse", "Karl-Liebknecht-Str. 12 · 04107 Leipzig", "Karl-Liebknecht-Straße zwölf, Leipzig"], ["Tel.", "0157 24 68 19", "null eins fünf sieben, vierundzwanzig, achtundsechzig, neunzehn"], ["E-Mail", "a.okafor@mail.de", "a Punkt okafor at mail Punkt de"]] },
        { type: "form", style: "fiche", caption: "📝 A Steckbrief · tap a line", title: "STECKBRIEF", photo: "m2", fields: [["Name", "Malte Brandt", "Ich heiße Malte Brandt."], ["Alter", "29", "Ich bin neunundzwanzig Jahre alt."], ["Wohnort", "Leipzig-Plagwitz", "Ich wohne in Leipzig, in Plagwitz."], ["Beruf", "Krankenpfleger", "Ich bin Krankenpfleger."], ["Familienstand", "ledig, mit Freundin", "Ich bin ledig. Ich wohne mit meiner Freundin zusammen."], ["Sprachen", "Deutsch, Englisch", "Ich spreche Deutsch und Englisch."]] }
      ],
      widget: {
        type: "combo", label: "Read the profile aloud · pick a person and a fact",
        rows: [{ k: "malte", label: "Malte (er)" }, { k: "amaka", label: "Amaka (sie)" }],
        cols: [{ k: "alter", label: "🎂 Alter" }, { k: "beruf", label: "💼 Beruf" }, { k: "stand", label: "💍 Familienstand" }],
        out: {
          "malte|alter": ["Er ist neunundzwanzig Jahre alt.", "He's 29."], "malte|beruf": ["Er ist Krankenpfleger.", "He's a nurse."], "malte|stand": ["Er ist ledig.", "He's single."],
          "amaka|alter": ["Sie ist dreiunddreißig Jahre alt.", "She's 33."], "amaka|beruf": ["Sie ist Bauingenieurin.", "She's a civil engineer."], "amaka|stand": ["Sie ist auch ledig.", "She's single too."]
        }
      }
    }
  ],

  expressions: [
    { fn: "Nach dem Beruf fragen", fnEn: "asking about jobs", icon: "💼", items: [
      ["Was sind Sie von Beruf?", "What is your profession?", "sie", true],
      ["Was machst du beruflich?", "What do you do for a living?", "du", true],
      ["Ich bin Ärztin. · Ich arbeite als Koch.", "I'm a doctor. · I work as a cook.", "std", true],
      ["Ich arbeite bei Siemens / im Krankenhaus.", "I work at Siemens / in a hospital.", "std"],
      ["Ich studiere Medizin. · Ich lerne Deutsch.", "I study medicine. · I'm learning German.", "std"],
      ["Ich arbeite (noch) nicht.", "I don't work (yet).", "std"]
    ] },
    { fn: "Angaben zur Person", fnEn: "personal details", icon: "🪪", items: [
      ["Wie alt sind Sie? · Wie alt bist du?", "How old are you?", "std", true],
      ["Ich bin 33 (Jahre alt).", "I'm 33 (years old).", "std", true],
      ["Sind Sie verheiratet? — Nein, ich bin ledig.", "Are you married? — No, I'm single.", "sie"],
      ["Wie ist Ihre Telefonnummer?", "What's your phone number?", "sie", true],
      ["Wie ist deine Handynummer?", "What's your mobile number?", "du"],
      ["Welche Sprachen sprechen Sie?", "Which languages do you speak?", "sie"]
    ] },
    { fn: "Etwas verneinen", fnEn: "saying no", icon: "🚫", items: [
      ["Nein, das ist nicht richtig.", "No, that's not right.", "std", true],
      ["Ich bin nicht verheiratet.", "I'm not married.", "std"],
      ["Er wohnt nicht in Leipzig.", "He doesn't live in Leipzig.", "std"]
    ] }
  ],
  flow: { type: "flow", title: "🗺️ Conversation map · small talk about jobs (du)", lanes: ["Lisa", "Amaka"], av: ["f1", "f4"], steps: [
    { s: 0, fr: "Was machst du beruflich?", en: "What do you do?" },
    { s: 1, fr: "Ich bin Ingenieurin. Und du?", en: "I'm an engineer. And you?" },
    { s: 0, fr: "Ich bin Programmiererin. Ich arbeite bei einer IT-Firma.", en: "I'm a programmer. I work at an IT company." },
    { s: 1, fr: "Arbeitest du gern?", en: "Do you like working?" },
    { s: 0, fr: "Ja, sehr gern!", en: "Yes, very much!", alt: ["Na ja, es geht.", "Nicht so gern."] }
  ] },

  sounds: {
    intro: "Numbers are the hardest part of A1 listening. Two traps: <b>-zehn</b> (13–19) and <b>-zig</b> (20, 40…90) sound similar, and 21–99 are said <b>backwards</b>. Listen for the end of the word!",
    letters: [
      { l: "-zehn", name: "[tseːn] · 13–19", tip: "Long ‘ay’ sound and an n: [[dreizehn]], [[vierzehn]], [[achtzehn]].", ex: ["dreizehn", "vierzehn", "achtzehn", "neunzehn"] },
      { l: "-zig · -ßig", name: "[tsɪç] · 20–90", tip: "Short ‘i’ and the soft ‘ch’ sound of [[ich]]: [[vierzig]], [[achtzig]]; 30 has ß: [[dreißig]].", ex: ["zwanzig", "dreißig", "vierzig", "achtzig"] },
      { l: "z", name: "[ts] · zwei", tip: "German z is always ‘ts’, like in English ‘cats’: [[zwei]], [[zehn]], [[zwölf]], [[zusammen]].", ex: ["zwei", "zehn", "zwölf", "zusammen"] }
    ],
    pairs: [
      { a: ["dreizehn", "13"], b: ["dreißig", "30"], note: "-zehn / -ßig" },
      { a: ["vierzehn", "14"], b: ["vierzig", "40"], note: "-zehn / -zig" },
      { a: ["achtzehn", "18"], b: ["achtzig", "80"], note: "-zehn / -zig" },
      { a: ["fünfundzwanzig", "25"], b: ["zweiundfünfzig", "52"], note: "25 / 52" },
      { a: ["sechzehn", "16"], b: ["sechzig", "60"], note: "-zehn / -zig" },
      { a: ["Lehrer", "teacher (m)"], b: ["Lehrerin", "teacher (f)"], note: "-er / -erin" }
    ]
  },
  classify: {
    label: "👂 13–19 oder 20–90?", q: "Listen: is it a -zehn number (13–19) or a -zig number (20–90)?",
    options: ["-zehn (13–19)", "-zig (20–90)"],
    items: [
      { say: "dreizehn", a: 0 }, { say: "dreißig", a: 1 }, { say: "fünfzehn", a: 0 }, { say: "fünfzig", a: 1 }, { say: "siebzehn", a: 0 },
      { say: "siebzig", a: 1 }, { say: "neunzehn", a: 0 }, { say: "neunzig", a: 1 }, { say: "sechzehn", a: 0 }, { say: "sechzig", a: 1 }
    ]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Lisa ist Programmiererin.", ok: true },
    { type: "tf", tag: "Dialog 1", s: "Amaka arbeitet in Deutschland als Ingenieurin.", ok: false, explain: "« Hier in Deutschland arbeite ich noch nicht. »" },
    { type: "mcq", tag: "Dialog 1", q: "Was ist Jonas von Beruf?", options: ["Grafiker", "Programmierer", "Krankenpfleger"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Lisa und Malte sind verheiratet.", ok: false, explain: "« Wir sind nicht verheiratet. »" },
    { type: "mcq", tag: "Dialog 2", q: "Malte arbeitet …", options: ["im Krankenhaus", "im Hotel", "bei einer IT-Firma"], answer: 0 },
    { type: "mcq", tag: "Dialog 3", q: "Wie alt ist Jonas?", options: ["30", "33", "13"], answer: 0 },
    { type: "tf", tag: "Dialog 5", s: "Emre wohnt in Halle.", ok: true },
    { type: "fill", tag: "Konjugation", sentence: "Wir ___ beide im Hotel.", options: ["arbeiten", "arbeitet", "arbeite"], answer: 0 },
    { type: "fill", tag: "Konjugation", sentence: "Was macht ___ beruflich, Yuki und Emre?", options: ["ihr", "du", "wir"], answer: 0 },
    { type: "fill", tag: "Konjugation", sentence: "___ ihr verheiratet?", options: ["Seid", "Sind", "Seit"], answer: 0 },
    { type: "fill", tag: "Konjugation", sentence: "Er ___ im Krankenhaus.", options: ["arbeitet", "arbeit", "arbeitest"], answer: 0, explain: "Stem ends in -t → er arbeit<b>e</b>t." },
    { type: "fill", tag: "Konjugation", sentence: "Wo ___ Sie, Herr Wolff?", options: ["wohnen", "wohnt", "wohnst"], answer: 0 },
    { type: "type", tag: "Konjugation", q: "ihr-form: arbeiten → ihr …", answers: ["arbeitet", "ihr arbeitet"] },
    { type: "fill", tag: "Beruf", sentence: "Ich bin ___ .", options: ["Ärztin", "eine Ärztin", "die Ärztin"], answer: 0, explain: "No article with a job: Ich bin Ärztin." },
    { type: "fill", tag: "-in", sentence: "Herr Klein ist Koch. Frau Klein ist auch ___ .", options: ["Köchin", "Kochin", "Kocherin"], answer: 0 },
    { type: "type", tag: "-in", q: "Female form: der Lehrer → die …", answers: ["Lehrerin", "die Lehrerin"] },
    { type: "fill", tag: "nicht", sentence: "Emre wohnt ___ in Leipzig.", options: ["nicht", "nein", "kein"], answer: 0 },
    { type: "order", tag: "nicht", en: "I'm not married.", words: ["Ich", "bin", "nicht", "verheiratet."] },
    { type: "order", tag: "nicht", en: "We don't work on Mondays.", words: ["Wir", "arbeiten", "am", "Montag", "nicht."] },
    { type: "mcq", tag: "Zahlen", q: "« siebenundvierzig » = ?", options: ["47", "74", "17"], answer: 0 },
    { type: "mcq", tag: "Zahlen", q: "« dreißig » = ?", options: ["30", "13", "33"], answer: 0 },
    { type: "type", tag: "Zahlen", q: "Write 21 in words.", answers: ["einundzwanzig"] },
    { type: "type", tag: "Zahlen", q: "Write 16 in words.", answers: ["sechzehn"] },
    { type: "listen", tag: "Zahlen", q: "Which number?", say: "achtundsechzig", options: ["68", "86", "18"], answer: 0 },
    { type: "listen", tag: "Zahlen", q: "Which number?", say: "vierzehn", options: ["14", "40", "44"], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Was sind Sie von Beruf?", options: ["Ich bin Verkäuferin.", "Ich bin 25.", "Ich wohne in Köln."], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Sind Sie verheiratet?", options: ["Nein, ich bin geschieden.", "Nein, ich bin Lehrer.", "Ja, ich bin müde."], answer: 0 },
    { type: "reply", tag: "Was passt?", prompt: "Wie alt bist du?", options: ["Ich bin neunzehn.", "Ich bin aus Polen.", "Sehr gut, danke."], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "Was passt nicht? · Which one is not a job?", options: ["das Krankenhaus", "der Kellner", "die Friseurin", "der Koch"], answer: 0, explain: "das Krankenhaus is a workplace." },
    { type: "mcq", tag: "Wortschatz", q: "Someone whose husband or wife has died is …", options: ["verwitwet", "geschieden", "ledig"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What is the person's job?", say: "Ich heiße Paula, ich bin einundvierzig und ich arbeite als Friseurin in Dresden.", options: ["hairdresser", "nurse", "teacher"], answer: 0 }
  ],

  roleplays: [
    { title: "🎉 Auf der Party · Smalltalk", brief: "At a party, someone asks about your job. Use du.", memo: ["Ich bin…", "Ich arbeite bei / im…", "Und du?", "Ich bin … Jahre alt."], partner: "m5", you: "f2",
      turns: [
        { them: "Hallo! Ich bin Jonas. Was machst du beruflich?", themEn: "Hi! I'm Jonas. What do you do?", hint: "You're a cook at a hotel. Ask him back.", you: "Ich bin Köchin. Ich arbeite im Hotel. Und du?", youEn: "I'm a cook. I work in a hotel. And you?" },
        { them: "Ich bin Grafiker. Wohnst du hier in Leipzig?", themEn: "I'm a graphic designer. Do you live here in Leipzig?", hint: "Yes, in the Südvorstadt.", you: "Ja, ich wohne in der Südvorstadt.", youEn: "Yes, I live in the Südvorstadt." },
        { them: "Cool! Hast du WhatsApp? Deine Nummer?", themEn: "Cool! Have you got WhatsApp? Your number?", hint: "0176 – 35 – 92 – 18.", you: "Null eins sieben sechs, fünfunddreißig, zweiundneunzig, achtzehn.", youEn: "0176 – 35 – 92 – 18." }
      ] },
    { title: "🏢 Im Büro · Ihre Daten", brief: "At the town hall, an official asks for your personal details. Be formal.", memo: ["Ich bin … Jahre alt.", "Ich bin ledig / verheiratet…", "Ich bin … von Beruf.", "Ich spreche…"], partner: "m6", you: "m3",
      turns: [
        { them: "Wie alt sind Sie?", themEn: "How old are you?", hint: "You're 42.", you: "Ich bin zweiundvierzig Jahre alt.", youEn: "I'm 42 years old." },
        { them: "Sind Sie verheiratet?", themEn: "Are you married?", hint: "Yes, married, with two children? Just say: yes, married.", you: "Ja, ich bin verheiratet.", youEn: "Yes, I'm married." },
        { them: "Und was sind Sie von Beruf?", themEn: "And what's your job?", hint: "You're a bus driver (Busfahrer).", you: "Ich bin Busfahrer.", youEn: "I'm a bus driver." },
        { them: "Welche Sprachen sprechen Sie?", themEn: "Which languages do you speak?", hint: "Arabic, French and a bit of German.", you: "Ich spreche Arabisch, Französisch und ein bisschen Deutsch.", youEn: "I speak Arabic, French and a little German." }
      ] },
    { title: "👥 Im Kurs · ihr und wir", brief: "The teacher asks you and your friend (who works with you) about your work. Answer for both of you with wir.", memo: ["Wir sind…", "Wir arbeiten…", "Wir wohnen (nicht)…"], partner: "f3", you: "m1",
      turns: [
        { them: "Was macht ihr beruflich?", themEn: "What do you two do?", hint: "You're both students.", you: "Wir sind beide Studenten.", youEn: "We're both students." },
        { them: "Was studiert ihr?", themEn: "What are you studying?", hint: "You study medicine.", you: "Wir studieren Medizin.", youEn: "We study medicine." },
        { them: "Wohnt ihr zusammen?", themEn: "Do you live together?", hint: "No, you don't live together.", you: "Nein, wir wohnen nicht zusammen.", youEn: "No, we don't live together." }
      ] }
  ],

  projekte: [
    { title: "Projekt · Berufe-Steckbriefe", intro: "Make three profile cards (Steckbriefe) of people you know or famous people from Germany, Austria or Switzerland, then present one of them.",
      steps: [["Vorbereitung", ["Choose three people: a family member, a colleague, a famous German-speaking person (an athlete, a musician, a scientist…).", "Collect: name, age, home town, job, languages, marital status (if public)."]], ["Durchführung", ["Fill in a card for each person with the headings Name · Alter · Wohnort · Beruf · Sprachen.", "Write 4–5 sentences in the er / sie form."]], ["Präsentation", ["Read one profile aloud without the name: the others guess who it is.", "Ask questions: [[Ist er Musiker?]] — [[Nein, er ist nicht Musiker.]]"]]],
      phrases: ["Er / Sie ist … Jahre alt.", "Er / Sie ist … von Beruf.", "Er / Sie wohnt in …", "Er / Sie spricht …"] }
  ],
  pruefung: {
    skill: "Lesen, Teil 1 · Schreiben, Teil 1", title: "Goethe A1: personal details in forms",
    about: "The Goethe A1 <b>Schreiben</b> paper starts with a <b>form</b> (Formular): you read a short text about a person and fill in 5 gaps (name, age, number of children, job, address, payment…). In <b>Lesen</b>, you often read short texts and emails with personal details. You need numbers, jobs and marital status words.",
    tips: ["Read the whole text first, then look for each detail.", "Write the information exactly: numbers with digits, names with the right spelling.", "Know the form words: [[Vorname]], [[Familienname]], [[Alter]], [[Geburtsdatum]], [[Familienstand]], [[Beruf]], [[Wohnort]], [[Straße / Hausnummer]], [[PLZ]] (postcode).", "Familienstand words: ledig, verheiratet, geschieden, verwitwet."],
    docs: [{ type: "card", style: "receipt", caption: "📄 Read the text, then answer", title: "Sprachschule am Markt · Anmeldung", rows: [["Text", "Paul Meier, 36, ist Koch in einem Restaurant in Leipzig."], ["", "Er ist verheiratet und hat zwei Kinder."], ["", "Er wohnt in der Gohliser Straße 8, 04155 Leipzig."], ["", "Er möchte einen Englischkurs am Abend machen."]], foot: "Fill in the form for Paul" }],
    items: [
      { type: "mcq", q: "Familienstand?", options: ["verheiratet", "ledig", "geschieden"], answer: 0 },
      { type: "mcq", q: "Alter?", options: ["36", "63", "26"], answer: 0 },
      { type: "mcq", q: "Beruf?", options: ["Koch", "Kellner", "Lehrer"], answer: 0 },
      { type: "mcq", q: "Postleitzahl (PLZ)?", options: ["04155", "8", "04107"], answer: 0 },
      { type: "mcq", q: "Kurs?", options: ["Englisch, abends", "Deutsch, morgens", "Kochen, abends"], answer: 0 }
    ]
  },
  spiel: {
    title: "Zahlen-Bingo · numbers in a hurry",
    intro: "Listen to each number and pick it from the card. Remember: 21–99 are said backwards!",
    items: [
      { type: "listen", q: "Which number?", say: "zweiundvierzig", options: ["42", "24", "12"], answer: 0 },
      { type: "listen", q: "Which number?", say: "neunundneunzig", options: ["99", "19", "90"], answer: 0 },
      { type: "listen", q: "Which number?", say: "siebzehn", options: ["17", "70", "71"], answer: 0 },
      { type: "listen", q: "Which number?", say: "dreiundsechzig", options: ["63", "36", "13"], answer: 0 },
      { type: "listen", q: "Which number?", say: "fünfzig", options: ["50", "15", "55"], answer: 0 },
      { type: "listen", q: "Which number?", say: "einundachtzig", options: ["81", "18", "88"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "bars", title: "💼 Popular jobs for apprentices in Germany (Ausbildung, rough ranking)", items: [
      { fr: "Kaufmann / Kauffrau im Einzelhandel", en: "retail sales", v: 100, pic: "🛍️" }, { fr: "Kfz-Mechatroniker", en: "car mechatronics", v: 85, pic: "🔧" },
      { fr: "Medizinische Fachangestellte", en: "medical assistant", v: 75, pic: "🩺" }, { fr: "Fachinformatiker", en: "IT specialist", v: 70, pic: "💻" }, { fr: "Verkäufer / Verkäuferin", en: "shop assistant", v: 65, pic: "🏷️" }
    ], unit: "", note: "Bars show a rough order of popularity, not exact figures. Many German jobs are learned in an <b>Ausbildung</b>: 2–3½ years, half at school, half in a company." }
  ],
  culture: [
    { icon: "🎓", kind: "Landeskunde", t: "Die duale Ausbildung", d: "In Germany, Austria and Switzerland, about half of young people learn a job in a <b>dual apprenticeship</b>: a few days a week at a vocational school (Berufsschule), the rest in a company, with a salary. Hairdressers, cooks, mechanics, nurses and office workers all train this way." },
    { icon: "📞", kind: "Landeskunde", t: "Phone numbers", d: "German mobile numbers start with <b>015…, 016… or 017…</b>; landlines start with an area code, e.g. <b>030</b> Berlin, <b>089</b> Munich, <b>0341</b> Leipzig. The country code is +49 (Germany), +43 (Austria), +41 (Switzerland)." },
    { icon: "👩‍⚕️", kind: "Sprache", t: "Lehrer*innen, Lehrer:innen", d: "To include all genders, many Germans write <b>Lehrer*innen</b>, <b>Lehrer:innen</b> or <b>Lehrende</b>. You'll see this in emails, job ads and at university. In speech some people make a tiny pause: Lehrer–innen." },
    { icon: "🙊", kind: "Klischee?", t: "« Germans ask about your job straight away. »", d: "Partly true: <i>Was machst du beruflich?</i> is a normal small-talk question. But questions about <b>salary</b> (Gehalt) are not polite, and age and marital status are private, except at the office!" },
    { icon: "✉️", kind: "Übrigens", t: "The @ sign", d: "In email addresses, Germans say <b>at</b> (like English) or <b>Klammeraffe</b> (‘bracket monkey’), and the dot is <b>Punkt</b>: a.okafor@mail.de = a Punkt okafor at mail Punkt de." }
  ],
  tips: [
    { icon: "🎵", t: "e · st · t · en · t · en", d: "Sing the endings: ich wohn<b>e</b>, du wohn<b>st</b>, er wohn<b>t</b>, wir wohn<b>en</b>, ihr wohn<b>t</b>, sie wohn<b>en</b>." },
    { icon: "🔄", t: "Write numbers backwards", d: "When you hear [[siebenundachtzig]], write the 7 first, then the 8 in front of it: <b>87</b>." },
    { icon: "🚫", t: "No article for jobs", d: "[[Ich bin Lehrer.]] not ~~Ich bin ein Lehrer~~." }
  ],
  mistakes: [
    ["Ich bin eine Ärztin.", "Ich bin Ärztin.", "no article with jobs"],
    ["Ihr arbeitt.", "Ihr arbeitet.", "-t stem → extra e"],
    ["Ihr sind verheiratet.", "Ihr seid verheiratet.", "sein: ihr seid"],
    ["Ich nicht arbeite.", "Ich arbeite nicht.", "nicht after the verb"],
    ["Ich habe 30 Jahre.", "Ich bin 30 Jahre alt.", "age with sein"],
    ["zweizig", "zwanzig", "20 = zwanzig"],
    ["dreizig", "dreißig", "30 with ß"],
    ["zwanzigeins", "einundzwanzig", "unit first"]
  ]
});
