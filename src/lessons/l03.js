// Lektion 3 · Meine Familie (Menschen A1, Modul 1, book pp. 19–22: Familie, Sprachen)
// Topic: talking about your family · languages you speak
// Grammar: yes/no questions · ja, nein, doch · possessive articles mein / dein · verbs with a vowel change (sprechen, sehen, lesen)
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l03", rubrique: 1, num: 3,
  title: "My family",
  titleFr: "Meine Familie",
  pages: "Book pp. 19–22 · Familie, Sprachen",
  opener: { fr: "Das ist meine Oma. Sie spricht vier Sprachen!", en: "That's my grandma. She speaks four languages!" },
  hero: { scene: "appartement", people: { "Emre": "m3", "Yuki": "f2", "Selin": "k2" } },
  situations: [
    ["👨‍👩‍👧‍👦", "Meine Familie", "family members: [[Das ist meine Mutter.]] · [[Das ist mein Bruder.]]"],
    ["🖼️", "Fotos zeigen", "show photos: [[Wer ist das?]] · [[Ist das dein Vater?]] — [[Nein, das ist mein Onkel.]]"],
    ["🌐", "Sprachen", "languages: [[Sprichst du Englisch?]] · [[Ja, sehr gut.]] · [[Nur ein bisschen.]]"],
    ["🙃", "Doch!", "contradict a negative question: [[Sprichst du kein Spanisch?]] — [[Doch!]]"],
    ["🎬", "Familie im Film", "understand short scenes about family life"]
  ],
  goals: [
    "Name your family members: [[die Mutter]], [[der Vater]], [[die Eltern]], [[der Bruder]], [[die Schwester]], [[die Großeltern]]…",
    "Say whose it is with [[mein]] / [[meine]] and [[dein]] / [[deine]]: [[mein Vater]], [[meine Mutter]], [[meine Eltern]]",
    "Ask yes/no questions with the verb first: [[Wohnst du in Berlin?]] · [[Sprechen Sie Englisch?]]",
    "Answer with [[ja]], [[nein]] and [[doch]] (yes to a negative question)",
    "Use verbs with a vowel change: [[sprechen]] → [[du sprichst]], [[sehen]] → [[er sieht]], [[lesen]] → [[sie liest]]",
    "Talk about the languages you speak and how well: [[sehr gut]], [[gut]], [[ein bisschen]], [[nicht so gut]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "family · photos · languages and how well you speak them"],
    ["🧩", "Grammatik", "yes/no questions · ja, nein, doch · mein / dein · sprechen, sehen, lesen"],
    ["🗂️", "Wortschatz", "family members · languages · how well"],
    ["🔊", "Aussprache", "intonation: W-questions ↘, yes/no questions ↗"],
    ["⭐", "The phrase to learn first", "[[Das ist meine Familie: mein Vater, meine Mutter und mein Bruder.]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "Family photos", titleFr: "Bei Emre · Familienfotos",
      note: "Yuki visits Emre and looks at family photos. Listen to [[mein]] / [[meine]] and to yes/no questions: the voice goes <b>up</b> ↗.",
      scene: "appartement", people: { "Yuki": "f2", "Emre": "m3" },
      lines: [
        ["Yuki", "Oh, schöne Fotos! Ist das deine Familie?", "Oh, nice photos! Is that your family?"],
        ["Emre", "Ja. Das sind meine Eltern, in Izmir. Mein Vater ist Taxifahrer und meine Mutter ist Lehrerin.", "Yes. Those are my parents, in Izmir. My father is a taxi driver and my mother is a teacher."],
        ["Yuki", "Und wer ist das? Ist das dein Bruder?", "And who's that? Is that your brother?"],
        ["Emre", "Nein, das ist mein Cousin Kerem. Mein Bruder ist hier, mit seiner Tochter.", "No, that's my cousin Kerem. My brother is here, with his daughter."],
        ["Yuki", "Oh, wie süß! Wie heißt sie?", "Oh, how sweet! What's her name?"],
        ["Emre", "Selin. Sie ist sechs. Sie ist meine Nichte.", "Selin. She's six. She's my niece."],
        ["Yuki", "Hast du auch Geschwister in Deutschland?", "Do you also have brothers or sisters in Germany?"],
        ["Emre", "Ja, meine Schwester wohnt in Köln.", "Yes, my sister lives in Cologne."]
      ],
      glossary: [["die Eltern", "the parents"], ["die Geschwister", "brothers and sisters"], ["mein / meine", "my"], ["dein / deine", "your (du)"]]
    },
    {
      id: "d2", n: 2, title: "Which languages?", titleFr: "Im Kurs · Sprichst du Englisch?",
      note: "Tomás and Yuki talk about languages. Listen to the vowel change: [[sprechen]] → [[du sprichst]], [[er spricht]].",
      scene: "classe", people: { "Tomás": "m1", "Yuki": "f2" },
      lines: [
        ["Tomás", "Yuki, sprichst du Englisch?", "Yuki, do you speak English?"],
        ["Yuki", "Ja, ich spreche Englisch ganz gut. Und Japanisch natürlich.", "Yes, I speak English quite well. And Japanese, of course."],
        ["Tomás", "Sprichst du auch Spanisch?", "Do you speak Spanish too?"],
        ["Yuki", "Nein, leider nicht. Und du? Du sprichst Spanisch und Katalanisch, oder?", "No, unfortunately not. And you? You speak Spanish and Catalan, right?"],
        ["Tomás", "Genau. Und meine Mutter spricht auch Französisch. Sie liest jeden Tag französische Zeitungen.", "Exactly. And my mother speaks French too. She reads French newspapers every day."],
        ["Yuki", "Toll! Und dein Vater?", "Great! And your father?"],
        ["Tomás", "Mein Vater spricht nur Spanisch. Aber er sieht gern deutsche Krimis!", "My father only speaks Spanish. But he likes watching German crime series!"]
      ],
      glossary: [["Sprichst du …?", "Do you speak …?"], ["ganz gut", "quite well"], ["natürlich", "of course"], ["Er sieht gern …", "He likes watching …"]]
    },
    {
      id: "d3", n: 3, title: "Ja, nein, doch!", titleFr: "Am Telefon · Doch!",
      note: "Amaka phones her brother Chidi in Lagos. Listen to [[doch]]: it's a ‘yes’ that contradicts a negative question.",
      scene: "appartement", people: { "Amaka": "f4", "Chidi": "m7" }, phone: ["Amaka", "Chidi"],
      lines: [
        ["Chidi", "Hallo, Schwesterchen! Lernst du schon Deutsch?", "Hi, little sister! Are you learning German already?"],
        ["Amaka", "Ja, natürlich! Jeden Tag.", "Yes, of course! Every day."],
        ["Chidi", "Hast du keine Freunde in Leipzig?", "Haven't you got any friends in Leipzig?"],
        ["Amaka", "Doch! Ich habe schon viele Freunde: Tomás, Yuki, Jonas …", "Yes, I have! I already have lots of friends: Tomás, Yuki, Jonas …"],
        ["Chidi", "Und Mama? Ist sie nicht traurig?", "And Mum? Isn't she sad?"],
        ["Amaka", "Doch, ein bisschen. Aber wir telefonieren jeden Sonntag.", "Yes, a little. But we phone every Sunday."],
        ["Chidi", "Sprichst du Deutsch mit deinen Freunden?", "Do you speak German with your friends?"],
        ["Amaka", "Nein, noch nicht immer. Manchmal auch Englisch.", "No, not always yet. Sometimes English too."]
      ],
      glossary: [["Doch!", "Yes! (contradicting a negative question)"], ["traurig", "sad"], ["jeden Sonntag", "every Sunday"], ["manchmal", "sometimes"]]
    },
    {
      id: "d4", n: 4, title: "A big family", titleFr: "Im Park · Eine große Familie",
      note: "Malte shows Amaka his family tree on his phone. Follow the relationships on the tree in the grammar tab.",
      scene: "jardin", people: { "Malte": "m2", "Amaka": "f4" },
      lines: [
        ["Malte", "Schau mal, das ist meine Familie. Wir sind sehr viele!", "Look, this is my family. There are lots of us!"],
        ["Amaka", "Wer ist das? Deine Großeltern?", "Who's that? Your grandparents?"],
        ["Malte", "Ja, das sind meine Oma Erika und mein Opa Karl. Sie wohnen in Rostock.", "Yes, that's my grandma Erika and my grandpa Karl. They live in Rostock."],
        ["Amaka", "Und die Frau hier?", "And the woman here?"],
        ["Malte", "Das ist meine Tante Petra, die Schwester von meiner Mutter. Sie hat drei Kinder.", "That's my aunt Petra, my mother's sister. She has three children."],
        ["Amaka", "Hast du Geschwister?", "Do you have brothers or sisters?"],
        ["Malte", "Nein, ich habe keine Geschwister. Ich bin Einzelkind. Aber ich habe sieben Cousins und Cousinen!", "No, I don't have any brothers or sisters. I'm an only child. But I have seven cousins!"]
      ],
      glossary: [["die Großeltern", "the grandparents"], ["die Oma · der Opa", "grandma · grandpa"], ["die Tante", "the aunt"], ["das Einzelkind", "the only child"]]
    },
    {
      id: "d5", n: 5, title: "Little Selin", titleFr: "Bei Emre · Selin fragt",
      note: "Emre's niece Selin asks Yuki lots of questions. Children use [[du]] with everyone.",
      scene: "appartement", people: { "Selin": "k2", "Yuki": "f2" },
      lines: [
        ["Selin", "Bist du Emres Freundin?", "Are you Emre's girlfriend?"],
        ["Yuki", "Nein! Ich bin eine Freundin aus dem Deutschkurs.", "No! I'm a friend from the German course."],
        ["Selin", "Hast du Kinder?", "Do you have children?"],
        ["Yuki", "Nein, ich habe keine Kinder. Aber ich habe zwei Brüder in Japan.", "No, I don't have children. But I have two brothers in Japan."],
        ["Selin", "Sprechen deine Brüder Deutsch?", "Do your brothers speak German?"],
        ["Yuki", "Nein, nur Japanisch und Englisch.", "No, only Japanese and English."],
        ["Selin", "Ich spreche Türkisch und Deutsch. Und ich lese schon!", "I speak Turkish and German. And I can already read!"]
      ],
      glossary: [["die Freundin", "the (girl)friend"], ["die Kinder", "the children"], ["die Brüder", "the brothers"], ["nur", "only"]]
    }
  ],

  vocab: [
    { t: "die Familie", pl: "die Familien", g: "f", en: "the family", pic: "👨‍👩‍👧‍👦", cat: "Familie" },
    { t: "die Eltern", g: "pl", en: "the parents", pic: "👫", cat: "Familie" },
    { t: "die Mutter", pl: "die Mütter", g: "f", en: "the mother", pic: "👩", cat: "Familie", note: "[[die Mama]] (informal)" },
    { t: "der Vater", pl: "die Väter", g: "m", en: "the father", pic: "👨", cat: "Familie", note: "[[der Papa]] (informal)" },
    { t: "das Kind", pl: "die Kinder", g: "n", en: "the child", pic: "🧒", cat: "Familie" },
    { t: "die Tochter", pl: "die Töchter", g: "f", en: "the daughter", pic: "👧", cat: "Familie" },
    { t: "der Sohn", pl: "die Söhne", g: "m", en: "the son", pic: "👦", cat: "Familie" },
    { t: "die Geschwister", g: "pl", en: "brothers and sisters, siblings", pic: "👧👦", cat: "Familie" },
    { t: "der Bruder", pl: "die Brüder", g: "m", en: "the brother", pic: "🧑", cat: "Familie" },
    { t: "die Schwester", pl: "die Schwestern", g: "f", en: "the sister", pic: "👱‍♀️", cat: "Familie" },
    { t: "die Großeltern", g: "pl", en: "the grandparents", pic: "👵👴", cat: "Familie" },
    { t: "die Großmutter", pl: "die Großmütter", g: "f", en: "the grandmother", pic: "👵", cat: "Familie", note: "[[die Oma]]" },
    { t: "der Großvater", pl: "die Großväter", g: "m", en: "the grandfather", pic: "👴", cat: "Familie", note: "[[der Opa]]" },
    { t: "das Enkelkind", pl: "die Enkelkinder", g: "n", en: "the grandchild", pic: "🧒", cat: "Familie" },
    { t: "die Tante", pl: "die Tanten", g: "f", en: "the aunt", pic: "👩‍🦰", cat: "Familie" },
    { t: "der Onkel", pl: "die Onkel", g: "m", en: "the uncle", pic: "🧔", cat: "Familie" },
    { t: "der Cousin", pl: "die Cousins", g: "m", en: "the (male) cousin", pic: "🧑‍🦱", cat: "Familie" },
    { t: "die Cousine", pl: "die Cousinen", g: "f", en: "the (female) cousin", pic: "👩‍🦱", cat: "Familie" },
    { t: "die Nichte", pl: "die Nichten", g: "f", en: "the niece", pic: "👧", cat: "Familie" },
    { t: "der Neffe", pl: "die Neffen", g: "m", en: "the nephew", pic: "👦", cat: "Familie" },
    { t: "der Mann", pl: "die Männer", g: "m", en: "the man; the husband", pic: "🤵", cat: "Familie" },
    { t: "die Frau", pl: "die Frauen", g: "f", en: "the woman; the wife", pic: "👰", cat: "Familie" },
    { t: "der Freund", pl: "die Freunde", g: "m", en: "the friend; the boyfriend", pic: "🧑‍🤝‍🧑", cat: "Familie" },
    { t: "die Freundin", pl: "die Freundinnen", g: "f", en: "the friend; the girlfriend", pic: "👭", cat: "Familie" },
    { t: "das Foto", pl: "die Fotos", g: "n", en: "the photo", pic: "🖼️", cat: "Familie" },
    { t: "Deutsch", en: "German (language)", pic: "🇩🇪", cat: "Sprachen" },
    { t: "Englisch", en: "English", pic: "🇬🇧", cat: "Sprachen" },
    { t: "Französisch", en: "French", pic: "🇫🇷", cat: "Sprachen" },
    { t: "Spanisch", en: "Spanish", pic: "🇪🇸", cat: "Sprachen" },
    { t: "Türkisch", en: "Turkish", pic: "🇹🇷", cat: "Sprachen" },
    { t: "Arabisch", en: "Arabic", pic: "🌙", cat: "Sprachen" },
    { t: "Japanisch", en: "Japanese", pic: "🇯🇵", cat: "Sprachen" },
    { t: "Italienisch", en: "Italian", pic: "🇮🇹", cat: "Sprachen" },
    { t: "Russisch", en: "Russian", pic: "🪆", cat: "Sprachen" },
    { t: "sprechen", en: "to speak", pic: "🗣️", cat: "Verben", note: "e → i: [[du sprichst]], [[er spricht]]" },
    { t: "sehen", en: "to see; to watch", pic: "👀", cat: "Verben", note: "e → ie: [[du siehst]], [[er sieht]]" },
    { t: "lesen", en: "to read", pic: "📖", cat: "Verben", note: "e → ie: [[du liest]], [[er liest]]" },
    { t: "haben", en: "to have", pic: "🤲", cat: "Verben", note: "[[du hast]], [[er hat]]" },
    { t: "telefonieren", en: "to phone", pic: "📞", cat: "Verben" },
    { t: "ja", en: "yes", pic: "✅", cat: "Antworten" },
    { t: "nein", en: "no", pic: "❌", cat: "Antworten" },
    { t: "doch", en: "yes (after a negative question)", pic: "🔄", cat: "Antworten" },
    { t: "ein bisschen", en: "a little", pic: "🤏", cat: "Antworten" },
    { t: "natürlich", en: "of course", pic: "👍", cat: "Antworten" },
    { t: "nur", en: "only", pic: "☝️", cat: "Antworten" }
  ],

  grammar: [
    {
      id: "g-familie",
      title: "The family tree · [[der Vater]], [[die Mutter]], [[die Eltern]]",
      body: [
        "Many family words come in pairs: [[der Vater]] / [[die Mutter]] → [[die Eltern]] · [[der Bruder]] / [[die Schwester]] → [[die Geschwister]] · [[der Opa]] / [[die Oma]] → [[die Großeltern]].",
        "Plurals often take an umlaut: [[die Mütter]], [[die Väter]], [[die Brüder]], [[die Töchter]], [[die Söhne]].",
        "[[Freund]] / [[Freundin]] can mean friend or boyfriend/girlfriend. To be clear: [[ein Freund von mir]] = a friend of mine."
      ],
      info: [
        { type: "tree", title: "🌳 Malte's family · tap a person", rows: [
          [[{ n: "Erika", k: "f6", rel: "die Oma", g: "f", say: "Das ist meine Oma Erika." }, { n: "Karl", k: "m4", rel: "der Opa", g: "m", say: "Das ist mein Opa Karl." }]],
          [[{ n: "Petra", k: "f5", rel: "die Tante", g: "f", say: "Das ist meine Tante Petra." }, { n: "Uwe", k: "m6", rel: "der Onkel", g: "m", say: "Das ist mein Onkel Uwe." }], [{ n: "Sabine", k: "f3", rel: "die Mutter", g: "f", say: "Das ist meine Mutter." }, { n: "Jörg", k: "m5", rel: "der Vater", g: "m", say: "Das ist mein Vater." }]],
          [[{ n: "Lea", k: "k2", rel: "die Cousine", g: "f", say: "Das ist meine Cousine Lea." }], [{ n: "Ben", k: "k1", rel: "der Cousin", g: "m", say: "Das ist mein Cousin Ben." }], [{ n: "Malte", k: "m2", rel: "ich", me: true, say: "Das bin ich, Malte. Ich bin Einzelkind." }]]
        ], note: "Malte has no brothers or sisters: he's an [[n:Einzelkind]]." },
        { type: "gender", title: "👪 Family words by gender", cols: [
          { g: "m", badge: "der", head: "männlich", items: [["der Vater", "father"], ["der Sohn", "son"], ["der Bruder", "brother"], ["der Opa", "grandpa"], ["der Onkel", "uncle"]] },
          { g: "f", badge: "die", head: "weiblich", items: [["die Mutter", "mother"], ["die Tochter", "daughter"], ["die Schwester", "sister"], ["die Oma", "grandma"], ["die Tante", "aunt"]] },
          { g: "n", badge: "das", head: "neutral", items: [["das Kind", "child"], ["das Enkelkind", "grandchild"], ["das Baby", "baby"], ["das Einzelkind", "only child"]] },
          { g: "pl", badge: "die", head: "Plural", items: [["die Eltern", "parents"], ["die Geschwister", "siblings"], ["die Großeltern", "grandparents"], ["die Kinder", "children"]] }
        ] }
      ],
      widget: {
        type: "sort", label: "Who is it? Sort by gender",
        cols: [{ k: "m", label: "der", color: "#2f6db5" }, { k: "f", label: "die", color: "#d0263d" }, { k: "n", label: "das", color: "#1f8a4c" }, { k: "pl", label: "die (Pl.)", color: "#b8651b" }],
        items: [{ t: "Bruder", k: "m" }, { t: "Tochter", k: "f" }, { t: "Kind", k: "n" }, { t: "Eltern", k: "pl" }, { t: "Onkel", k: "m" }, { t: "Nichte", k: "f" }, { t: "Geschwister", k: "pl" }, { t: "Enkelkind", k: "n" }, { t: "Großvater", k: "m" }]
      }
    },
    {
      id: "g-poss",
      title: "Possessive articles: [[mein]] / [[meine]], [[dein]] / [[deine]]",
      body: [
        "‘My’ and ‘your’ follow the gender of the <b>noun</b> (not the owner): <b>der / das</b> word → [[mein]], [[dein]] · <b>die</b> word and plural → [[meine]], [[deine]].",
        "[[mein Vater]] (der) · [[mein Kind]] (das) · [[meine Mutter]] (die) · [[meine Eltern]] (plural).",
        "[[dein]] is for du: [[Ist das dein Bruder?]] For Sie, use [[Ihr]] / [[Ihre]] with a capital I: [[Ist das Ihre Tochter?]]"
      ],
      info: [
        { type: "compare", title: "🎯 mein or meine?", cols: [
          { head: "der → mein", color: "#2f6db5", lines: [["mein Vater", "my father"], ["mein Bruder", "my brother"], ["dein Opa", "your grandpa"]] },
          { head: "das → mein", color: "#1f8a4c", lines: [["mein Kind", "my child"], ["mein Foto", "my photo"], ["dein Handy", "your mobile"]] },
          { head: "die → meine", color: "#d0263d", lines: [["meine Mutter", "my mother"], ["meine Schwester", "my sister"], ["deine Oma", "your grandma"]] },
          { head: "Plural → meine", color: "#b8651b", lines: [["meine Eltern", "my parents"], ["meine Kinder", "my children"], ["deine Geschwister", "your siblings"]] }
        ], note: "Same pattern as [[ein]] / [[eine]] (Lektion 5): der/das → no ending, die/plural → <b>-e</b>." }
      ],
      widget: {
        type: "artikel", label: "mein, dein, Ihr · pick a word and a possessive", kinds: ["mein", "dein", "Ihr"], cases: ["nom"], frames: { nom: "Das ist {x}." },
        nouns: [{ t: "Vater", g: "m", pl: "Väter", pic: "👨", en: "father" }, { t: "Mutter", g: "f", pl: "Mütter", pic: "👩", en: "mother" }, { t: "Kind", g: "n", pl: "Kinder", pic: "🧒", en: "child" }, { t: "Bruder", g: "m", pl: "Brüder", pic: "🧑", en: "brother" }, { t: "Schwester", g: "f", pl: "Schwestern", pic: "👱‍♀️", en: "sister" }, { t: "Foto", g: "n", pl: "Fotos", pic: "🖼️", en: "photo" }]
      }
    },
    {
      id: "g-janein",
      title: "Yes/no questions (verb first) and the answers [[ja]], [[nein]], [[doch]]",
      body: [
        "In a yes/no question, the <b>verb comes first</b> (position 1): [[Wohnst du in Berlin?]] · [[Sprechen Sie Englisch?]] · [[Ist das dein Bruder?]] The voice goes <b>up</b> at the end ↗.",
        "Answer with [[Ja, …]] or [[Nein, …]].",
        "If the question is <b>negative</b> (with nicht or kein) and your answer is ‘yes’, say [[Doch!]]: [[Hast du keine Geschwister?]] — [[Doch, ich habe einen Bruder.]] · [[Wohnst du nicht in Leipzig?]] — [[Doch!]]"
      ],
      info: [
        { type: "sk", title: "🧱 W-question vs yes/no question", cols: ["p1", "v", "mf"], head: { p1: "Position 1", v: "Verb", mf: "the rest" }, rows: [
          { parts: [["Wo", "p1"], ["wohnst", "v"], ["du?", "mf"]], en: "W-question: verb in position 2 ↘" },
          { parts: [["—", "p1"], ["Wohnst", "v"], ["du in Berlin?", "mf"]], en: "yes/no question: verb in position 1 ↗" },
          { parts: [["—", "p1"], ["Sprechen", "v"], ["Sie Englisch?", "mf"]], en: "Do you speak English? ↗" },
          { parts: [["—", "p1"], ["Ist", "v"], ["das dein Bruder?", "mf"]], en: "Is that your brother? ↗" }
        ], note: "No ‘do’ in German questions: ~~Do you speak~~ → [[Sprichst du…?]]" },
        { type: "flow", title: "🔄 ja · nein · doch", lanes: ["Frage", "Antwort"], av: ["f4", "m7"], steps: [
          { s: 0, fr: "Hast du Geschwister?", en: "Do you have siblings?" }, { s: 1, fr: "Ja, ich habe eine Schwester.", en: "Yes, I have a sister.", alt: ["Nein, ich habe keine Geschwister."] },
          { s: 0, fr: "Hast du keine Geschwister?", en: "Haven't you got siblings?" }, { s: 1, fr: "Doch, ich habe eine Schwester!", en: "Yes I have, I have a sister!", alt: ["Nein, ich bin Einzelkind."] }
        ] }
      ],
      widget: {
        type: "sort", label: "ja, nein or doch? Choose the right first word",
        cols: [{ k: "ja", label: "Ja, …", color: "#1f8a4c" }, { k: "nein", label: "Nein, …", color: "#d0263d" }, { k: "doch", label: "Doch, …", color: "#7b4fb5" }],
        items: [
          { t: "Sprichst du Englisch? — …, sehr gut.", k: "ja", say: "Sprichst du Englisch? Ja, sehr gut." },
          { t: "Sprichst du nicht Englisch? — …, ein bisschen!", k: "doch", say: "Sprichst du nicht Englisch? Doch, ein bisschen!" },
          { t: "Bist du verheiratet? — …, ich bin ledig.", k: "nein", say: "Bist du verheiratet? Nein, ich bin ledig." },
          { t: "Hast du keine Kinder? — …, zwei!", k: "doch", say: "Hast du keine Kinder? Doch, zwei!" },
          { t: "Hast du keine Kinder? — …, ich habe keine Kinder.", k: "nein", say: "Hast du keine Kinder? Nein, ich habe keine Kinder." },
          { t: "Wohnt ihr in Köln? — …, in Köln-Ehrenfeld.", k: "ja", say: "Wohnt ihr in Köln? Ja, in Köln-Ehrenfeld." }
        ]
      }
    },
    {
      id: "g-vokal",
      title: "Verbs with a vowel change: [[sprechen]] → [[du sprichst]], [[lesen]] → [[er liest]] · and [[haben]]",
      body: [
        "Some verbs change their stem vowel <b>only with du and er / sie / es</b>. The endings stay regular.",
        "<b>e → i</b>: [[sprechen]] → [[du sprichst]], [[er spricht]] · also [[essen]] (du isst), [[helfen]], [[geben]].",
        "<b>e → ie</b>: [[sehen]] → [[du siehst]], [[er sieht]] · [[lesen]] → [[du liest]], [[er liest]] (stem ends in s, so du adds only -t).",
        "[[haben]] (to have) is slightly irregular: [[ich habe]], [[du hast]], [[er hat]], [[wir haben]], [[ihr habt]], [[sie haben]]."
      ],
      info: { type: "conj", title: "🔀 The vowel changes only with du and er/sie/es · quiz me", verbs: [
        { inf: "sprechen", en: "to speak", forms: ["ich sprech|e", "du spr|ichst", "er spr|icht", "wir sprech|en", "ihr sprech|t", "sie sprech|en"] },
        { inf: "lesen", en: "to read", forms: ["ich les|e", "du l|iest", "er l|iest", "wir les|en", "ihr les|t", "sie les|en"] },
        { inf: "haben", en: "to have", forms: ["ich hab|e", "du ha|st", "er ha|t", "wir hab|en", "ihr hab|t", "sie hab|en"] }
      ], note: "Highlighted = the part that changes. In the dictionary these verbs are often marked: <i>sprechen (spricht)</i>." },
      widget: {
        type: "combo", label: "Who speaks, reads, watches? · pick a person and a verb",
        rows: [{ k: "ich", label: "ich" }, { k: "du", label: "du" }, { k: "er", label: "Tomás' Vater (er)" }, { k: "wir", label: "wir" }],
        cols: [{ k: "spr", label: "🗣️ sprechen · Spanisch" }, { k: "les", label: "📖 lesen · die Zeitung" }, { k: "seh", label: "📺 sehen · Krimis" }],
        out: {
          "ich|spr": ["Ich spreche Spanisch.", "I speak Spanish."], "ich|les": ["Ich lese die Zeitung.", "I read the newspaper."], "ich|seh": ["Ich sehe gern Krimis.", "I like watching crime series."],
          "du|spr": ["Du sprichst Spanisch.", "You speak Spanish.", "e → i"], "du|les": ["Du liest die Zeitung.", "You read the newspaper.", "e → ie; du lies<b>t</b> (no extra s)"], "du|seh": ["Du siehst gern Krimis.", "You like watching crime series.", "e → ie"],
          "er|spr": ["Er spricht Spanisch.", "He speaks Spanish.", "e → i"], "er|les": ["Er liest die Zeitung.", "He reads the newspaper."], "er|seh": ["Er sieht gern Krimis.", "He likes watching crime series."],
          "wir|spr": ["Wir sprechen Spanisch.", "We speak Spanish.", "no change with wir"], "wir|les": ["Wir lesen die Zeitung.", "We read the newspaper."], "wir|seh": ["Wir sehen gern Krimis.", "We like watching crime series."]
        }
      }
    },
    {
      id: "g-sprachen",
      title: "Languages and how well you speak them",
      body: [
        "Languages have no article and are written with a capital letter: [[Ich spreche Deutsch, Englisch und Arabisch.]] Most end in [[-isch]].",
        "How well: [[sehr gut]] · [[gut]] · [[ganz gut]] · [[ein bisschen]] · [[nicht so gut]] · [[nur ein paar Wörter]]. Your first language: [[Meine Muttersprache ist Igbo.]]"
      ],
      info: { type: "scale", title: "🌐 Wie gut sprichst du Deutsch?", colors: ["#fbe3ee", "#1f8a4c"], items: [
        { v: 5, fr: "nur ein paar Wörter", en: "only a few words", pic: "🌱" }, { v: 28, fr: "ein bisschen", en: "a little", pic: "🤏" }, { v: 52, fr: "ganz gut", en: "quite well", pic: "🙂" }, { v: 76, fr: "gut", en: "well", pic: "😃" }, { v: 96, fr: "sehr gut", en: "very well", pic: "🏆" }
      ], ends: ["A1 🙂", "C2 🤩"] },
      widget: {
        type: "combo", label: "Talk about languages · pick a person and a level",
        rows: [{ k: "ich", label: "Ich · Deutsch" }, { k: "yuki", label: "Yuki · Englisch" }, { k: "selin", label: "Selin · Türkisch" }],
        cols: [{ k: "bis", label: "🤏 a little" }, { k: "gut", label: "🙂 quite well" }, { k: "sehr", label: "🏆 very well" }],
        out: {
          "ich|bis": ["Ich spreche ein bisschen Deutsch.", "I speak a little German."], "ich|gut": ["Ich spreche ganz gut Deutsch.", "I speak German quite well."], "ich|sehr": ["Ich spreche sehr gut Deutsch.", "I speak German very well."],
          "yuki|bis": ["Yuki spricht ein bisschen Englisch.", "Yuki speaks a little English."], "yuki|gut": ["Yuki spricht ganz gut Englisch.", "Yuki speaks English quite well."], "yuki|sehr": ["Yuki spricht sehr gut Englisch.", "Yuki speaks English very well."],
          "selin|bis": ["Selin spricht ein bisschen Türkisch.", "Selin speaks a little Turkish."], "selin|gut": ["Selin spricht ganz gut Türkisch.", "Selin speaks Turkish quite well."], "selin|sehr": ["Selin spricht sehr gut Türkisch. Das ist ihre Muttersprache.", "Selin speaks Turkish very well. It's her mother tongue."]
        }
      }
    }
  ],

  expressions: [
    { fn: "Über die Familie sprechen", fnEn: "family", icon: "👨‍👩‍👧", items: [
      ["Das ist meine Mutter. · Das sind meine Eltern.", "This is my mother. · These are my parents.", "std", true],
      ["Hast du Geschwister?", "Do you have brothers or sisters?", "du", true],
      ["Ich habe einen Bruder und eine Schwester.", "I have a brother and a sister.", "std", true],
      ["Ich habe keine Geschwister. Ich bin Einzelkind.", "I don't have siblings. I'm an only child.", "std"],
      ["Haben Sie Kinder?", "Do you have children?", "sie"],
      ["Wer ist das? · Ist das dein Vater?", "Who's that? · Is that your father?", "std", true]
    ] },
    { fn: "Über Sprachen sprechen", fnEn: "languages", icon: "🌐", items: [
      ["Welche Sprachen sprechen Sie?", "Which languages do you speak?", "sie", true],
      ["Sprichst du Englisch?", "Do you speak English?", "du", true],
      ["Ich spreche sehr gut / ein bisschen Deutsch.", "I speak very good / a little German.", "std", true],
      ["Meine Muttersprache ist …", "My mother tongue is …", "std"],
      ["Ich lerne Deutsch.", "I'm learning German.", "std"]
    ] },
    { fn: "Antworten", fnEn: "answering", icon: "🔄", items: [
      ["Ja, genau. · Ja, natürlich.", "Yes, exactly. · Yes, of course.", "std"],
      ["Nein, leider nicht.", "No, unfortunately not.", "std", true],
      ["Doch!", "Yes! (after a negative question)", "std", true]
    ] }
  ],
  flow: { type: "flow", title: "🗺️ Conversation map · showing a photo", lanes: ["Yuki", "Emre"], av: ["f2", "m3"], steps: [
    { s: 0, fr: "Ist das deine Familie?", en: "Is that your family?" },
    { s: 1, fr: "Ja, das sind meine Eltern.", en: "Yes, those are my parents." },
    { s: 0, fr: "Und wer ist das? Dein Bruder?", en: "And who's that? Your brother?" },
    { s: 1, fr: "Nein, das ist mein Cousin.", en: "No, that's my cousin.", alt: ["Ja, das ist mein Bruder."] },
    { s: 0, fr: "Hast du keine Geschwister?", en: "Haven't you got any siblings?" },
    { s: 1, fr: "Doch, eine Schwester. Sie wohnt in Köln.", en: "Yes I have, a sister. She lives in Cologne." }
  ] },

  sounds: {
    intro: "Melody matters: in a <b>W-question</b> the voice goes <b>down</b> at the end ↘ ([[Wo wohnst du?]]). In a <b>yes/no question</b> it goes <b>up</b> ↗ ([[Wohnst du in Köln?]]). Also: the German <b>r</b> and the ending <b>-er</b>.",
    letters: [
      { l: "↘", name: "W-Frage", tip: "Falling melody: [[Wer ist das?]] · [[Woher kommst du?]] · [[Was sprichst du?]]", ex: ["Wer ist das?", "Woher kommst du?", "Wie heißt deine Schwester?"] },
      { l: "↗", name: "Ja/Nein-Frage", tip: "Rising melody: [[Ist das dein Bruder?]] · [[Hast du Kinder?]] · [[Sprichst du Englisch?]]", ex: ["Ist das dein Bruder?", "Hast du Kinder?", "Sprichst du Englisch?"] },
      { l: "-er", name: "[ɐ] · Vater", tip: "At the end of a word, -er sounds like a short ‘uh’, no rolled r: [[Vater]], [[Mutter]], [[Bruder]], [[Schwester]], [[Kinder]].", ex: ["Vater", "Mutter", "Bruder", "Schwester"] }
    ],
    pairs: [
      { a: ["Wo wohnst du?", "W-question ↘"], b: ["Wohnst du hier?", "yes/no question ↗"], note: "↘ / ↗" },
      { a: ["Er spricht Englisch.", "statement"], b: ["Spricht er Englisch?", "question"], note: "verb 2 / verb 1" },
      { a: ["der Bruder", "the brother"], b: ["die Brüder", "the brothers"], note: "u / ü" },
      { a: ["die Mutter", "the mother"], b: ["die Mütter", "the mothers"], note: "u / ü" },
      { a: ["der Sohn", "the son"], b: ["die Söhne", "the sons"], note: "o / ö" },
      { a: ["mein", "my (der, das)"], b: ["meine", "my (die, plural)"], note: "mein / meine" }
    ]
  },
  classify: {
    label: "👂 Frage oder Aussage?", q: "Listen: is it a yes/no question ↗ or a statement ↘?",
    options: ["Frage ↗", "Aussage ↘"],
    items: [
      { say: "Hast du Geschwister?", a: 0 }, { say: "Du hast Geschwister.", a: 1 }, { say: "Spricht sie Englisch?", a: 0 }, { say: "Sie spricht Englisch.", a: 1 },
      { say: "Ist das deine Mutter?", a: 0 }, { say: "Das ist meine Mutter.", a: 1 }, { say: "Wohnen sie in Köln?", a: 0 }, { say: "Sie wohnen in Köln.", a: 1 }
    ]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Emres Vater ist Taxifahrer.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Kerem ist Emres …", options: ["Cousin", "Bruder", "Onkel"], answer: 0 },
    { type: "tf", tag: "Dialog 1", s: "Emres Schwester wohnt in Köln.", ok: true },
    { type: "tf", tag: "Dialog 2", s: "Yuki spricht Spanisch.", ok: false, explain: "« Nein, leider nicht. »" },
    { type: "mcq", tag: "Dialog 2", q: "Tomás' Mutter spricht auch …", options: ["Französisch", "Japanisch", "Türkisch"], answer: 0 },
    { type: "tf", tag: "Dialog 3", s: "Amaka hat keine Freunde in Leipzig.", ok: false, explain: "« Doch! Ich habe schon viele Freunde. »" },
    { type: "tf", tag: "Dialog 4", s: "Malte hat keine Geschwister.", ok: true },
    { type: "fill", tag: "mein / meine", sentence: "Das ist ___ Mutter.", options: ["meine", "mein", "meinen"], answer: 0 },
    { type: "fill", tag: "mein / meine", sentence: "Das ist ___ Bruder Chidi.", options: ["mein", "meine", "meiner"], answer: 0 },
    { type: "fill", tag: "mein / meine", sentence: "Das sind ___ Eltern.", options: ["meine", "mein", "meinen"], answer: 0 },
    { type: "fill", tag: "dein / deine", sentence: "Ist das ___ Kind?", options: ["dein", "deine", "deinen"], answer: 0, explain: "das Kind → dein Kind" },
    { type: "fill", tag: "Ihr / Ihre", sentence: "Frau Lorenz, ist das ___ Tochter?", options: ["Ihre", "deine", "Ihr"], answer: 0 },
    { type: "fill", tag: "Vokalwechsel", sentence: "Mein Vater ___ nur Spanisch.", options: ["spricht", "sprecht", "sprichst"], answer: 0 },
    { type: "fill", tag: "Vokalwechsel", sentence: "___ du gern Krimis?", options: ["Siehst", "Sehst", "Sieht"], answer: 0 },
    { type: "fill", tag: "Vokalwechsel", sentence: "Selin ___ schon!", options: ["liest", "lest", "lesst"], answer: 0 },
    { type: "fill", tag: "haben", sentence: "___ du Geschwister?", options: ["Hast", "Habst", "Hat"], answer: 0 },
    { type: "type", tag: "Vokalwechsel", q: "du-form: sprechen → du …", answers: ["sprichst", "du sprichst"] },
    { type: "type", tag: "haben", q: "er-form: haben → er …", answers: ["hat", "er hat"] },
    { type: "reply", tag: "ja · nein · doch", prompt: "Hast du keine Kinder?", options: ["Doch, eine Tochter.", "Ja, eine Tochter.", "Nein, eine Tochter."], answer: 0 },
    { type: "reply", tag: "ja · nein · doch", prompt: "Sprechen Sie Englisch?", options: ["Ja, ein bisschen.", "Doch, ein bisschen.", "Nein, sehr gut."], answer: 0 },
    { type: "reply", tag: "ja · nein · doch", prompt: "Wohnst du nicht in Leipzig?", options: ["Doch, in Leipzig-Gohlis.", "Ja, in Leipzig-Gohlis.", "Nein, in Leipzig-Gohlis."], answer: 0 },
    { type: "order", tag: "Ja/Nein-Frage", en: "Do you speak Spanish?", words: ["Sprichst", "du", "Spanisch?"] },
    { type: "order", tag: "Ja/Nein-Frage", en: "Is that your sister?", words: ["Ist", "das", "deine", "Schwester?"] },
    { type: "mcq", tag: "Familie", q: "Die Mutter von meiner Mutter ist meine …", options: ["Großmutter", "Tante", "Schwester"], answer: 0 },
    { type: "mcq", tag: "Familie", q: "Der Bruder von meinem Vater ist mein …", options: ["Onkel", "Neffe", "Cousin"], answer: 0 },
    { type: "mcq", tag: "Familie", q: "Die Tochter von meinem Bruder ist meine …", options: ["Nichte", "Cousine", "Tante"], answer: 0 },
    { type: "mcq", tag: "Plural", q: "Plural: der Bruder → die …", options: ["Brüder", "Bruders", "Brudern"], answer: 0 },
    { type: "listen", tag: "Hören", q: "How many siblings does the person have?", say: "Ich habe zwei Schwestern und einen Bruder.", options: ["three", "two", "one"], answer: 0 },
    { type: "listen", tag: "Hören", q: "Is it a question?", say: "Spricht deine Oma Deutsch?", options: ["yes, a yes/no question", "no, a statement"], answer: 0 }
  ],

  roleplays: [
    { title: "🖼️ Fotos zeigen", brief: "Show a friend a photo of your family. Answer her questions.", memo: ["Das ist mein…", "Das ist meine…", "Er / Sie wohnt in…", "Er / Sie spricht…"], partner: "f2", you: "m3",
      turns: [
        { them: "Ist das deine Familie?", themEn: "Is that your family?", hint: "Yes: your parents and your sister.", you: "Ja, das sind meine Eltern und meine Schwester.", youEn: "Yes, those are my parents and my sister." },
        { them: "Wie heißt deine Schwester?", themEn: "What's your sister's name?", hint: "Her name is Ayşe; she's 25.", you: "Sie heißt Ayşe. Sie ist fünfundzwanzig.", youEn: "Her name is Ayşe. She's 25." },
        { them: "Spricht sie Deutsch?", themEn: "Does she speak German?", hint: "Yes, very well; she lives in Cologne.", you: "Ja, sehr gut. Sie wohnt in Köln.", youEn: "Yes, very well. She lives in Cologne." },
        { them: "Hast du keine Brüder?", themEn: "Haven't you got any brothers?", hint: "Yes you have: one brother.", you: "Doch, ich habe einen Bruder.", youEn: "Yes I have, one brother." }
      ] },
    { title: "🌐 Im Sprachcafé · Sprachen", brief: "At a language café, a stranger asks about your languages. Use Sie.", memo: ["Meine Muttersprache ist…", "Ich spreche … sehr gut / ein bisschen.", "Ich lerne…"], partner: "m6", you: "f4",
      turns: [
        { them: "Welche Sprachen sprechen Sie?", themEn: "Which languages do you speak?", hint: "English, Igbo and a bit of German.", you: "Ich spreche Englisch, Igbo und ein bisschen Deutsch.", youEn: "I speak English, Igbo and a little German." },
        { them: "Was ist Ihre Muttersprache?", themEn: "What's your mother tongue?", hint: "Igbo.", you: "Meine Muttersprache ist Igbo.", youEn: "My mother tongue is Igbo." },
        { them: "Sprechen Sie auch Französisch?", themEn: "Do you speak French too?", hint: "No, unfortunately not.", you: "Nein, leider nicht.", youEn: "No, unfortunately not." }
      ] }
  ],

  projekte: [
    { title: "Projekt · Mein Familienbaum", intro: "Draw your family tree (real or invented) and present it in German.",
      steps: [["Vorbereitung", ["Draw three generations: grandparents, parents, aunts/uncles, you, siblings, cousins.", "Under each person write the name, the relationship and the town."]], ["Durchführung", ["Write 6–8 sentences: [[Das ist mein…]] / [[Das ist meine…]] + one detail (job, town, languages).", "Use at least one er/sie form of sprechen, lesen or sehen."]], ["Präsentation", ["Present your tree. The others ask yes/no questions: [[Hast du Geschwister?]] [[Spricht deine Oma Englisch?]]"]]],
      phrases: ["Das ist mein Vater …", "Das ist meine Oma …", "Er wohnt in …", "Sie spricht …", "Ich habe keine…"] }
  ],
  pruefung: {
    skill: "Sprechen, Teil 2", title: "Goethe A1, speaking part 2: asking and answering questions",
    about: "In <b>Sprechen Teil 2</b>, everyone draws cards with a <b>topic</b> (e.g. Familie) and a <b>word</b> (e.g. Geschwister). You ask a partner a question with your word, and you answer your partner's question. Short questions are perfect: [[Hast du Geschwister?]]",
    tips: ["Make a question with the word on your card: <b>Familie · Kinder</b> → [[Hast du Kinder?]]", "W-question or yes/no question: both are fine.", "Answer with one or two full sentences: [[Ja, ich habe zwei Kinder.]]", "Use du with your partner (or Sie if the examiner says so)."],
    items: [
      { type: "mcq", q: "Card: Familie · « Bruder ». Which question is good?", options: ["Hast du einen Bruder?", "Bruder?", "Du Bruder hast?"], answer: 0 },
      { type: "mcq", q: "Card: Sprachen · « Englisch ». Which question is good?", options: ["Sprichst du Englisch?", "Sprechst du Englisch?", "Du sprichst Englisch?"], answer: 0 },
      { type: "mcq", q: "Partner: « Wo wohnen deine Eltern? » Good answer:", options: ["Meine Eltern wohnen in Hamburg.", "Meine Eltern sind Hamburg.", "Ja, in Hamburg."], answer: 0 },
      { type: "mcq", q: "Partner: « Hast du keine Kinder? » You have a son. You say:", options: ["Doch, ich habe einen Sohn.", "Ja, ich habe einen Sohn.", "Nein, ich habe einen Sohn."], answer: 0 },
      { type: "listen", q: "What is the question about?", say: "Wie alt ist deine Mutter?", options: ["the mother's age", "the mother's job", "the mother's town"], answer: 0 }
    ]
  },
  spiel: {
    title: "Familienrätsel · family riddles",
    intro: "Who am I talking about?",
    items: [
      { type: "mcq", q: "Der Sohn von meiner Tante ist mein …", options: ["Cousin", "Neffe", "Onkel"], answer: 0 },
      { type: "mcq", q: "Die Eltern von meinen Eltern sind meine …", options: ["Großeltern", "Geschwister", "Enkelkinder"], answer: 0 },
      { type: "mcq", q: "Der Sohn von meiner Schwester ist mein …", options: ["Neffe", "Cousin", "Bruder"], answer: 0 },
      { type: "mcq", q: "Ich bin die Tochter von deinem Opa, aber nicht deine Mutter. Ich bin deine …", options: ["Tante", "Schwester", "Nichte"], answer: 0 },
      { type: "mcq", q: "Ich habe keine Geschwister. Ich bin …", options: ["Einzelkind", "Enkelkind", "ledig"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "bars", title: "🏠 How people live in Germany (households, rough shares)", items: [
      { fr: "allein", en: "alone (single households)", v: 41, pic: "🧍" }, { fr: "zu zweit", en: "two people", v: 33, pic: "👫" }, { fr: "zu dritt", en: "three people", v: 12, pic: "👨‍👩‍👦" }, { fr: "zu viert oder mehr", en: "four or more", v: 14, pic: "👨‍👩‍👧‍👦" }
    ], unit: " %", source: "Approximate figures; Germany's statistics office (Destatis) publishes the current numbers.", note: "Around four in ten households in Germany are single-person households, more in big cities." }
  ],
  culture: [
    { icon: "👶", kind: "Landeskunde", t: "Small families", d: "Families in Germany are fairly small: on average fewer than two children per woman. Many families have one or two children, and many grandparents live in another town." },
    { icon: "🍼", kind: "Landeskunde", t: "Elternzeit", d: "In Germany, mothers and fathers can take <b>Elternzeit</b> (parental leave) and get <b>Elterngeld</b> (parental allowance). More and more fathers take a few months off." },
    { icon: "🌐", kind: "D-A-CH", t: "Mehrsprachig", d: "Switzerland has four official languages: German, French, Italian and Romansh. In Germany and Austria, many families speak another language at home too: Turkish, Russian, Polish, Arabic…" },
    { icon: "👵", kind: "Sprache", t: "Oma, Opa, Mama, Papa", d: "In everyday German people say <b>Oma</b> and <b>Opa</b> (not Großmutter / Großvater), and children say <b>Mama</b> and <b>Papa</b>. The formal words appear in forms and documents." },
    { icon: "🙃", kind: "Klischee?", t: "« German has no word for ‘siblings’. »", d: "It does: <b>die Geschwister</b>. It's very common: [[Hast du Geschwister?]] is a typical first question." }
  ],
  tips: [
    { icon: "🎯", t: "mein = ein", d: "Possessives take the same endings as ein: [[ein Bruder]] → [[mein Bruder]], [[eine Schwester]] → [[meine Schwester]]." },
    { icon: "🔄", t: "doch = ‘yes, actually!’", d: "Only after a negative question or statement: [[Du kommst nicht?]] — [[Doch!]]" },
    { icon: "🗣️", t: "Vowel change only with du and er", d: "[[ich spreche]], [[du sprichst]], [[er spricht]], but [[wir sprechen]]." }
  ],
  mistakes: [
    ["Das ist mein Mutter.", "Das ist meine Mutter.", "die Mutter → meine"],
    ["Das ist meine Bruder.", "Das ist mein Bruder.", "der Bruder → mein"],
    ["Du sprechst Englisch?", "Sprichst du Englisch?", "e → i; verb first"],
    ["Er lest die Zeitung.", "Er liest die Zeitung.", "e → ie"],
    ["Hast du keine Kinder? — Ja, zwei.", "Doch, zwei.", "doch after a negative question"],
    ["Ich spreche deutsch.", "Ich spreche Deutsch.", "languages: capital letter"],
    ["Du habst Geschwister?", "Hast du Geschwister?", "haben: du hast"],
    ["Meine Eltern ist in Izmir.", "Meine Eltern sind in Izmir.", "plural → sind"]
  ]
});
