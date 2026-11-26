// Lektion 19 · Früher hatte er lange Haare! (Menschen A1, Modul 7, book pp. 107–110: Aussehen und Charakter)
// Topic: describing people's appearance and character · small talk · reacting with surprise
// Grammar: Präteritum of sein and haben (war, hatte) · Perfekt of inseparable verbs (be-, ver-, er-, ent-, ge-) · word formation with un-
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l19", rubrique: 7, num: 19,
  title: "He used to have long hair!",
  titleFr: "Früher hatte er lange Haare!",
  pages: "Book pp. 107–110 · Aussehen und Charakter",
  opener: { fr: "Ist das wirklich Herr Brandt? Früher hatte er lange Haare und war so schlank! — Ja, das war vor dreißig Jahren.", en: "Is that really Mr Brandt? He used to have long hair and was so slim! — Yes, that was thirty years ago." },
  hero: { scene: "maison", people: { "Malte": "m2", "Amaka": "f4", "Herr Brandt": "m4" } },
  situations: [
    ["🧑", "Aussehen", "appearance: [[groß]], [[klein]], [[schlank]], [[lange / kurze Haare]], [[ein Bart]], [[eine Brille]]"],
    ["💛", "Charakter", "character: [[nett]], [[lustig]], [[ruhig]], [[freundlich]], [[ungeduldig]], [[unpünktlich]]"],
    ["📸", "Früher und heute", "[[Früher war er …]] · [[Damals hatte sie …]] · [[Heute ist er …]]"],
    ["😲", "Erstaunt reagieren", "[[Wirklich?]] · [[Echt?]] · [[Das gibt's doch nicht!]] · [[Das glaube ich nicht!]]"],
    ["☕", "Smalltalk", "[[Kennst du …?]] · [[Woher kennt ihr euch?]] · [[Wie war das damals?]]"]
  ],
  goals: [
    "Describe what people look like: [[Er ist groß und hat kurze, graue Haare.]] · [[Sie trägt eine Brille.]]",
    "Describe character: [[Sie ist sehr nett und lustig.]] · [[Er ist manchmal ungeduldig.]]",
    "Talk about the past with [[war]] and [[hatte]]: [[Früher war ich schüchtern.]] · [[Wir hatten keinen Fernseher.]]",
    "Form the Perfekt of verbs with <b>be-, ver-, er-, ent-, ge-</b> (no ge-): [[bekommen]] → [[bekommen]], [[verstehen]] → [[verstanden]], [[erzählen]] → [[erzählt]]",
    "Make opposites with [[un-]]: [[freundlich]] → [[unfreundlich]], [[pünktlich]] → [[unpünktlich]]",
    "Make small talk and react with surprise: [[Echt? Das gibt's doch nicht!]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "describing people · small talk · reacting with surprise"],
    ["🧩", "Grammatik", "Präteritum war / hatte · Perfekt without ge- (be-, ver-, er-…) · un-"],
    ["🗂️", "Wortschatz", "hair, face, body · character adjectives · then and now"],
    ["🔊", "Aussprache", "surprised intonation: Wirklich?! · unstressed be-, ver-, er- · stressed un-"],
    ["⭐", "The phrase to learn first", "[[Früher hatte ich lange Haare. — Echt? Das gibt's doch nicht!]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "Old photos", titleFr: "Bei Familie Brandt · Ist das wirklich Papa?",
      note: "Malte and Amaka look at old family photos. Listen to [[war]], [[hatte]] and to surprised reactions.",
      scene: "maison", people: { "Amaka": "f4", "Malte": "m2", "Herr Brandt": "m4" },
      lines: [
        ["Amaka", "Wer ist denn der Mann hier mit den langen Haaren und der Gitarre?", "Who's the man here with the long hair and the guitar?"],
        ["Malte", "Das ist mein Vater! Das Foto ist von 1990.", "That's my father! The photo is from 1990."],
        ["Amaka", "Wirklich? Das gibt's doch nicht! Er war ja so schlank und hatte keinen Bart!", "Really? I don't believe it! He was so slim and didn't have a beard!"],
        ["Herr Brandt", "Ja, ja, damals hatte ich auch noch keinen Bauch. Ich war Sänger in einer Rockband.", "Yes, yes, back then I didn't have a belly either. I was a singer in a rock band."],
        ["Amaka", "Echt? Und warum haben Sie aufgehört?", "Really? And why did you stop?"],
        ["Herr Brandt", "Wir hatten kein Geld und keine Fans! Dann habe ich eine Ausbildung bei der Bank begonnen.", "We had no money and no fans! Then I started an apprenticeship at the bank."]
      ],
      glossary: [["die Haare", "the hair"], ["Das gibt's doch nicht!", "I don't believe it!"], ["schlank", "slim"], ["der Bart", "the beard"], ["damals", "back then"], ["aufhören", "to stop"]]
    },
    {
      id: "d2", n: 2, title: "What does he look like?", titleFr: "Am Telefon · Wie sieht er aus?",
      note: "Lisa is picking up Jonas's cousin from the station but has never met him. Listen to descriptions of appearance.",
      scene: "gare", people: { "Lisa": "f1", "Jonas": "m5" }, phone: ["Lisa", "Jonas"],
      lines: [
        ["Lisa", "Jonas, ich bin am Bahnhof. Wie sieht dein Cousin aus? Ich kenne ihn ja nicht.", "Jonas, I'm at the station. What does your cousin look like? I don't know him."],
        ["Jonas", "Felix ist sehr groß, fast zwei Meter, und ziemlich dünn.", "Felix is very tall, almost two metres, and pretty thin."],
        ["Lisa", "Und seine Haare?", "And his hair?"],
        ["Jonas", "Er hat kurze, rote Haare und einen Bart. Und er trägt meistens eine Brille.", "He has short red hair and a beard. And he usually wears glasses."],
        ["Lisa", "Ah, ich glaube, ich sehe ihn! Mit einer grünen Jacke und einem großen Rucksack?", "Ah, I think I can see him! With a green jacket and a big rucksack?"],
        ["Jonas", "Genau, das ist er. Er ist ein bisschen schüchtern, aber sehr nett!", "Exactly, that's him. He's a bit shy, but very nice!"]
      ],
      glossary: [["Wie sieht er aus?", "What does he look like?"], ["groß ↔ klein", "tall ↔ short"], ["dünn", "thin"], ["kurze, rote Haare", "short red hair"], ["eine Brille tragen", "to wear glasses"], ["schüchtern", "shy"]]
    },
    {
      id: "d3", n: 3, title: "My first teacher", titleFr: "Im Kurs · Wie war Ihre erste Lehrerin?",
      note: "Frau Lorenz asks about the students' first teachers. Listen to character adjectives and to [[war]] / [[waren]].",
      scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Emre": "m3", "Yuki": "f2" },
      lines: [
        ["Frau Lorenz", "Erinnern Sie sich an Ihre erste Lehrerin oder Ihren ersten Lehrer? Wie war sie oder er?", "Do you remember your first teacher? What was she or he like?"],
        ["Emre", "Meine erste Lehrerin war sehr streng, aber gerecht. Wir hatten alle ein bisschen Angst vor ihr.", "My first teacher was very strict, but fair. We were all a bit afraid of her."],
        ["Yuki", "Mein Lehrer war total lustig. Er hat uns immer Geschichten erzählt.", "My teacher was really funny. He always told us stories."],
        ["Frau Lorenz", "Und waren Sie gute Schüler?", "And were you good pupils?"],
        ["Emre", "Ich war ziemlich faul und manchmal unpünktlich. Aber in Mathe war ich gut!", "I was pretty lazy and sometimes late. But I was good at maths!"],
        ["Yuki", "Ich war sehr ruhig. Ich habe nie etwas gesagt!", "I was very quiet. I never said anything!"],
        ["Frau Lorenz", "Das glaube ich nicht, Yuki! Heute sprechen Sie im Kurs am meisten.", "I don't believe that, Yuki! Today you talk the most in class."]
      ],
      glossary: [["sich erinnern an", "to remember"], ["streng", "strict"], ["gerecht", "fair"], ["Angst haben vor", "to be afraid of"], ["erzählt (erzählen)", "told"], ["faul ↔ fleißig", "lazy ↔ hard-working"]]
    },
    {
      id: "d4", n: 4, title: "I didn't understand!", titleFr: "Nach dem Kurs · Hast du das verstanden?",
      note: "Tomás and Amaka talk after a hard lesson. Listen to participles <b>without ge-</b>: [[verstanden]], [[bekommen]], [[vergessen]], [[erklärt]].",
      scene: "classe", people: { "Tomás": "m1", "Amaka": "f4" },
      lines: [
        ["Tomás", "Hast du die Grammatik heute verstanden? Ich habe gar nichts verstanden!", "Did you understand the grammar today? I didn't understand a thing!"],
        ["Amaka", "Ein bisschen. Frau Lorenz hat es gut erklärt, aber es war schwer.", "A bit. Frau Lorenz explained it well, but it was hard."],
        ["Tomás", "Und ich habe meine Hausaufgaben vergessen. Schon wieder!", "And I forgot my homework. Again!"],
        ["Amaka", "Oh je. Hast du schon deine Note vom Test bekommen?", "Oh dear. Have you got your mark from the test yet?"],
        ["Tomás", "Ja, eine Zwei! Ich habe viel wiederholt.", "Yes, a two! I revised a lot."],
        ["Amaka", "Echt? Glückwunsch! Dann kannst du mir die Grammatik ja erklären!", "Really? Congratulations! Then you can explain the grammar to me!"]
      ],
      glossary: [["verstanden (verstehen)", "understood"], ["erklärt (erklären)", "explained"], ["vergessen", "forgotten"], ["bekommen", "got, received"], ["die Note", "the mark, grade"], ["wiederholt (wiederholen)", "revised"]]
    },
    {
      id: "d5", n: 5, title: "We met twenty years ago!", titleFr: "Auf der Party · Woher kennt ihr euch?",
      note: "At a party, Frau Lorenz meets an old friend from school. Listen to small talk: [[Woher kennt ihr euch?]] and to [[un-]] adjectives.",
      scene: "fete", people: { "Frau Lorenz": "f3", "Otto": "m4", "Emre": "m3" },
      lines: [
        ["Emre", "Frau Lorenz! Und Sie sind Otto, oder? Woher kennen Sie sich?", "Frau Lorenz! And you're Otto, aren't you? How do you know each other?"],
        ["Frau Lorenz", "Wir waren zusammen in der Schule, in der gleichen Klasse. Das war vor zwanzig Jahren!", "We were at school together, in the same class. That was twenty years ago!"],
        ["Otto", "Damals war Sabine total unordentlich. Ihr Schreibtisch war ein Chaos!", "Back then Sabine was really untidy. Her desk was chaos!"],
        ["Emre", "Wirklich? Das glaube ich nicht! Heute ist sie so ordentlich!", "Really? I don't believe it! Today she's so tidy!"],
        ["Frau Lorenz", "Und Otto war immer unpünktlich. Er hat oft den Bus verpasst.", "And Otto was always late. He often missed the bus."],
        ["Otto", "Das stimmt leider. Aber heute habe ich ein Haus im Wald und brauche keinen Bus mehr!", "Unfortunately that's true. But today I have a house in the forest and don't need a bus any more!"]
      ],
      glossary: [["Woher kennt ihr euch?", "How do you know each other?"], ["in der gleichen Klasse", "in the same class"], ["unordentlich ↔ ordentlich", "untidy ↔ tidy"], ["unpünktlich", "unpunctual, late"], ["verpasst (verpassen)", "missed"], ["Das stimmt.", "That's true."]]
    }
  ],

  vocab: [
    { t: "das Aussehen", g: "n", en: "appearance", pic: "🪞", cat: "Aussehen" },
    { t: "die Haare", g: "pl", en: "the hair", pic: "💇", cat: "Aussehen", note: "usually plural: [[lange / kurze / blonde Haare]]" },
    { t: "der Bart", pl: "die Bärte", g: "m", en: "the beard", pic: "🧔", cat: "Aussehen" },
    { t: "die Brille", pl: "die Brillen", g: "f", en: "the glasses", pic: "👓", cat: "Aussehen", note: "singular in German: [[eine Brille]]" },
    { t: "der Bauch", pl: "die Bäuche", g: "m", en: "the belly", pic: "🫃", cat: "Aussehen" },
    { t: "groß", en: "tall, big", pic: "🦒", cat: "Aussehen" },
    { t: "klein", en: "short, small", pic: "🐭", cat: "Aussehen" },
    { t: "schlank", en: "slim", pic: "🧍", cat: "Aussehen" },
    { t: "dünn", en: "thin", pic: "🥢", cat: "Aussehen" },
    { t: "dick", en: "fat, thick", pic: "🍩", cat: "Aussehen" },
    { t: "blond", en: "blond", pic: "👱", cat: "Aussehen" },
    { t: "lockig", en: "curly", pic: "🌀", cat: "Aussehen" },
    { t: "glatt", en: "straight (hair)", pic: "📏", cat: "Aussehen" },
    { t: "hübsch", en: "pretty", pic: "🌸", cat: "Aussehen" },
    { t: "alt", en: "old", pic: "👴", cat: "Aussehen" },
    { t: "jung", en: "young", pic: "🧒", cat: "Aussehen" },
    { t: "der Charakter", pl: "die Charaktere", g: "m", en: "the character", pic: "💛", cat: "Charakter" },
    { t: "nett", en: "nice", pic: "😊", cat: "Charakter" },
    { t: "freundlich", en: "friendly", pic: "🤗", cat: "Charakter", note: "↔ [[unfreundlich]]" },
    { t: "lustig", en: "funny", pic: "😂", cat: "Charakter" },
    { t: "ruhig", en: "quiet, calm", pic: "😌", cat: "Charakter" },
    { t: "schüchtern", en: "shy", pic: "🙈", cat: "Charakter" },
    { t: "streng", en: "strict", pic: "😠", cat: "Charakter" },
    { t: "geduldig", en: "patient", pic: "🧘", cat: "Charakter", note: "↔ [[ungeduldig]]" },
    { t: "fleißig", en: "hard-working", pic: "🐝", cat: "Charakter" },
    { t: "faul", en: "lazy", pic: "🦥", cat: "Charakter" },
    { t: "ordentlich", en: "tidy", pic: "🗂️", cat: "Charakter", note: "↔ [[unordentlich]]" },
    { t: "pünktlich", en: "punctual", pic: "⏱️", cat: "Charakter", note: "↔ [[unpünktlich]]" },
    { t: "früher", en: "in the past, used to", pic: "📼", cat: "Früher und heute" },
    { t: "damals", en: "back then", pic: "🕰️", cat: "Früher und heute" },
    { t: "heute", en: "today, nowadays", pic: "📱", cat: "Früher und heute" },
    { t: "aussehen", en: "to look (like)", pic: "👀", cat: "Verben", note: "[[Wie sieht er aus?]] · [[du siehst aus]]" },
    { t: "tragen", en: "to wear; carry", pic: "👕", cat: "Verben", note: "[[du trägst]], [[er trägt]]" },
    { t: "erzählen", en: "to tell", pic: "🗨️", cat: "Verben", note: "Perfekt: [[hat erzählt]]" },
    { t: "verstehen", en: "to understand", pic: "💡", cat: "Verben", note: "Perfekt: [[hat verstanden]]" },
    { t: "bekommen", en: "to get, receive", pic: "📬", cat: "Verben", note: "Perfekt: [[hat bekommen]] · ≠ become!" },
    { t: "Wirklich?", en: "Really?", pic: "😲", cat: "Reagieren" },
    { t: "Das gibt's doch nicht!", en: "I don't believe it!", pic: "🤯", cat: "Reagieren" }
  ],

  grammar: [
    {
      id: "g-aussehen",
      title: "Describing people: [[Er ist groß.]] · [[Sie hat lange Haare.]] · [[Er trägt eine Brille.]]",
      body: [
        "[[sein]] + adjective for body and character: [[Er ist groß und schlank.]] · [[Sie ist sehr nett.]]",
        "[[haben]] + adjective + noun for features: [[Sie hat lange, blonde Haare.]] · [[Er hat einen Bart.]] · [[Er hat blaue Augen.]] (adjective endings: just learn these chunks for now).",
        "[[tragen]] for glasses, clothes, jewellery: [[Sie trägt eine Brille.]] (careful: [[du trägst]], [[er trägt]]). Ask: [[Wie sieht er aus?]] · [[Wie ist sie?]] (= what's she like?)"
      ],
      info: [
        { type: "tree", title: "👥 Who's who? · tap a person", rows: [[
          { n: "Herr Brandt", k: "m4", rel: "Glatze, Brille", say: "Herr Brandt hat eine Glatze und trägt eine Brille." },
          { n: "Malte", k: "m2", rel: "kurze Haare, Bart", say: "Malte hat kurze, schwarze Haare und einen Bart." },
          { n: "Lisa", k: "f1", rel: "lange, rote Haare", say: "Lisa hat lange, rote Haare." },
          { n: "Amaka", k: "f4", rel: "lockige Haare", say: "Amaka hat lockige, schwarze Haare." },
          { n: "Frau Brandt", k: "f6", rel: "graue Haare, Brille", say: "Frau Brandt hat graue Haare und trägt eine Brille." }
        ]], note: "Tap a person to hear the description." },
        { type: "pattern", title: "🧩 Sentence frames for descriptions", rows: [
          ["Er / Sie ist", { opts: ["groß", "klein", "schlank", "jung", "alt"] }, "."],
          ["Er / Sie hat", { opts: ["lange", "kurze", "lockige", "blonde"] }, "Haare."],
          ["Er hat", { opts: ["einen Bart", "blaue Augen", "eine Glatze"], g: "m" }, "."],
          ["Sie trägt", { opts: ["eine Brille", "einen Hut", "Ohrringe"], g: "f" }, "."]
        ] }
      ],
      widget: {
        type: "sort", label: "Aussehen or Charakter?",
        cols: [{ k: "a", label: "🪞 Aussehen", color: "#2f6db5" }, { k: "c", label: "💛 Charakter", color: "#e8a317" }],
        items: [{ t: "groß", k: "a" }, { t: "lustig", k: "c" }, { t: "schlank", k: "a" }, { t: "geduldig", k: "c" }, { t: "lockige Haare", k: "a" }, { t: "schüchtern", k: "c" }, { t: "einen Bart", k: "a" }, { t: "fleißig", k: "c" }, { t: "eine Brille", k: "a" }, { t: "streng", k: "c" }]
      }
    },
    {
      id: "g-war-hatte",
      title: "The past of [[sein]] and [[haben]]: [[war]] and [[hatte]] (Präteritum)",
      body: [
        "For [[sein]] and [[haben]] Germans don't usually use the Perfekt ([[ist gewesen]], [[hat gehabt]]) but the short <b>Präteritum</b>: [[Ich war müde.]] · [[Wir hatten keine Zeit.]]",
        "Forms: [[ich war]], [[du warst]], [[er war]], [[wir waren]], [[ihr wart]], [[sie waren]] · [[ich hatte]], [[du hattest]], [[er hatte]], [[wir hatten]], [[ihr hattet]], [[sie hatten]]. As with modal verbs: [[ich]] = [[er]] (no -t).",
        "Typical time words: [[früher]] (in the past / used to), [[damals]] (back then), [[als Kind]] (as a child), [[vor zwanzig Jahren]]. Contrast with [[heute]]: [[Früher hatte er lange Haare, heute hat er eine Glatze.]]"
      ],
      info: [
        { type: "conj", title: "🕰️ war · hatte · tap a form · quiz me", verbs: [
          { inf: "sein → war", en: "to be → was", forms: ["ich |war", "du |warst", "er |war", "wir |waren", "ihr |wart", "sie |waren"] },
          { inf: "haben → hatte", en: "to have → had", forms: ["ich |hatte", "du |hattest", "er |hatte", "wir |hatten", "ihr |hattet", "sie |hatten"] }
        ], note: "Also [[wollte]] (L17): [[Ich wollte Sänger werden.]] Same endings!" },
        { type: "compare", title: "📸 Früher und heute · Herr Brandt", cols: [
          { head: "früher (1990)", en: "", color: "#7b4fb5", pic: "🎸", lines: [["Er war schlank.", "He was slim."], ["Er hatte lange Haare.", "He had long hair."], ["Er hatte keinen Bart.", "He didn't have a beard."], ["Er war Sänger.", "He was a singer."]] },
          { head: "heute", en: "", color: "#0f7b6c", pic: "👓", lines: [["Er hat einen Bauch.", "He has a belly."], ["Er hat eine Glatze.", "He's bald."], ["Er hat einen Bart.", "He has a beard."], ["Er ist Bankkaufmann.", "He's a bank clerk."]] }
        ] }
      ],
      widget: {
        type: "combo", label: "Früher … · pick a person and a memory",
        rows: [{ k: "ich", label: "ich" }, { k: "du", label: "du (Frage)" }, { k: "er", label: "Herr Brandt" }, { k: "wir", label: "wir" }],
        cols: [{ k: "haare", label: "💇 lange Haare haben" }, { k: "schuecht", label: "🙈 schüchtern sein" }, { k: "zeit", label: "⏳ keine Zeit haben" }],
        out: {
          "ich|haare": ["Früher hatte ich lange Haare.", "I used to have long hair.", "ich <b>hatte</b>"], "ich|schuecht": ["Als Kind war ich schüchtern.", "As a child I was shy.", "ich <b>war</b>"], "ich|zeit": ["Ich hatte keine Zeit.", "I had no time."],
          "du|haare": ["Hattest du früher lange Haare?", "Did you use to have long hair?", "du <b>hattest</b>"], "du|schuecht": ["Warst du als Kind schüchtern?", "Were you shy as a child?", "du <b>warst</b>"], "du|zeit": ["Hattest du keine Zeit?", "Didn't you have time?"],
          "er|haare": ["Früher hatte er lange Haare.", "He used to have long hair."], "er|schuecht": ["Er war nie schüchtern.", "He was never shy."], "er|zeit": ["Er hatte keine Zeit.", "He had no time."],
          "wir|haare": ["Damals hatten wir alle lange Haare.", "Back then we all had long hair.", "wir <b>hatten</b>"], "wir|schuecht": ["Wir waren schüchtern.", "We were shy.", "wir <b>waren</b>"], "wir|zeit": ["Wir hatten keine Zeit.", "We had no time."]
        }
      }
    },
    {
      id: "g-ohne-ge",
      title: "Perfekt without [[ge-]]: [[verstanden]], [[bekommen]], [[erzählt]] · and opposites with [[un-]]",
      body: [
        "Verbs with an <b>inseparable prefix</b> (<b>be-, ver-, er-, ent-, ge-, zer-, emp-</b>) don't add <b>ge-</b> in the Perfekt: [[besuchen]] → [[besucht]], [[erklären]] → [[erklärt]], [[verstehen]] → [[verstanden]], [[bekommen]] → [[bekommen]], [[vergessen]] → [[vergessen]], [[gefallen]] → [[gefallen]].",
        "These prefixes are never stressed and never separate: [[ver<b>STEH</b>en]] (compare separable [[<b>AN</b>kommen]] → [[angekommen]]).",
        "<b>un-</b> + adjective = the opposite: [[freundlich]] → [[unfreundlich]], [[pünktlich]] → [[unpünktlich]], [[geduldig]] → [[ungeduldig]], [[ordentlich]] → [[unordentlich]], [[glücklich]] → [[unglücklich]]. Not every adjective works: [[nett]] ↔ [[unfreundlich]] (not *unnett*)!"
      ],
      info: [
        { type: "compare", title: "✂️ separable vs 🔒 inseparable", cols: [
          { head: "trennbar (stressed)", en: "ge- in the middle", color: "#e8a317", pic: "✂️", lines: [["ankommen → angekommen", "arrived"], ["einkaufen → eingekauft", "shopped"], ["anrufen → angerufen", "called"]] },
          { head: "untrennbar (not stressed)", en: "no ge-", color: "#7b4fb5", pic: "🔒", lines: [["bekommen → bekommen", "got"], ["verstehen → verstanden", "understood"], ["erzählen → erzählt", "told"], ["vergessen → vergessen", "forgotten"]] }
        ], note: "⚠️ [[bekommen]] = to <b>get</b>, not to ‘become’ (= [[werden]])! [[Ich bekomme ein Steak.]] = I'll have a steak." },
        { type: "merge", title: "🔄 un- + adjective = the opposite", rows: [
          { a: "un", b: "freundlich", r: "unfreundlich", ex: "Der Kellner war unfreundlich.", en: "unfriendly" },
          { a: "un", b: "pünktlich", r: "unpünktlich", ex: "Otto war immer unpünktlich.", en: "unpunctual" },
          { a: "un", b: "geduldig", r: "ungeduldig", ex: "Sei nicht so ungeduldig!", en: "impatient" },
          { a: "un", b: "ordentlich", r: "unordentlich", ex: "Mein Zimmer ist unordentlich.", en: "untidy" },
          { a: "un", b: "glücklich", r: "unglücklich", ex: "Er war unglücklich.", en: "unhappy" }
        ] }
      ],
      widget: {
        type: "sort", label: "Partizip: with ge- or without?",
        cols: [{ k: "ge", label: "with ge-", color: "#0f7b6c" }, { k: "no", label: "without ge-", color: "#7b4fb5" }],
        items: [{ t: "verstanden", k: "no" }, { t: "gemacht", k: "ge" }, { t: "erzählt", k: "no" }, { t: "angerufen", k: "ge" }, { t: "bekommen", k: "no" }, { t: "geschlafen", k: "ge" }, { t: "besucht", k: "no" }, { t: "eingekauft", k: "ge" }, { t: "vergessen", k: "no" }, { t: "telefoniert", k: "no" }]
      }
    }
  ],

  expressions: [
    { fn: "Personen beschreiben", fnEn: "describing people", icon: "🧑", items: [
      ["Wie sieht er / sie aus?", "What does he / she look like?", "std", true],
      ["Er ist groß und hat kurze Haare.", "He's tall and has short hair.", "std", true],
      ["Sie trägt eine Brille.", "She wears glasses.", "std"],
      ["Wie ist er / sie? — Sehr nett und lustig.", "What's he / she like? — Very nice and funny.", "std", true]
    ] },
    { fn: "Früher und heute", fnEn: "then and now", icon: "📸", items: [
      ["Früher war ich … / hatte ich …", "I used to be … / have …", "std", true],
      ["Als Kind war ich sehr schüchtern.", "As a child I was very shy.", "std"],
      ["Das war vor zwanzig Jahren.", "That was twenty years ago.", "std"]
    ] },
    { fn: "Smalltalk", fnEn: "small talk", icon: "☕", items: [
      ["Woher kennt ihr euch? / Woher kennen Sie sich?", "How do you know each other?", "std", true],
      ["Wir waren zusammen in der Schule.", "We were at school together.", "std"],
      ["Kennst du … ?", "Do you know …?", "du"]
    ] },
    { fn: "Erstaunt reagieren", fnEn: "reacting with surprise", icon: "😲", items: [
      ["Wirklich? / Echt?", "Really?", "std", true],
      ["Das gibt's doch nicht!", "I don't believe it!", "std", true],
      ["Das glaube ich nicht!", "I don't believe that!", "std"],
      ["Das stimmt.", "That's true.", "std"]
    ] }
  ],

  sounds: {
    intro: "Surprise has its own melody: high and long: [[Wiiirklich?!]] · [[Echt?!]] And inseparable prefixes (be-, ver-, er-) are never stressed: [[verSTEHen]], [[beKOMmen]], [[erZÄHlen]].",
    letters: [
      { l: "Erstaunt", name: "↗ Wirklich?!", tip: "Start high, stretch the stressed vowel: [[Wirklich?]] · [[Echt?]] · [[Das gibt's doch nicht!]]", ex: ["Wirklich?", "Echt?", "Das gibt's doch nicht!", "Das glaube ich nicht!"] },
      { l: "be- · ver- · er-", name: "unstressed", tip: "Short and weak: [[bekommen]], [[verstanden]], [[erzählt]], [[vergessen]]. The stress is on the verb stem.", ex: ["bekommen", "verstanden", "erzählt", "vergessen"] },
      { l: "un-", name: "UNfreundlich", tip: "un- is stressed: [[UNfreundlich]], [[UNpünktlich]], [[UNgeduldig]].", ex: ["unfreundlich", "unpünktlich", "ungeduldig", "unordentlich"] }
    ],
    pairs: [
      { a: ["Er war müde.", "He was tired."], b: ["Er ist müde.", "He is tired."], note: "past / present" },
      { a: ["ich hatte", "I had"], b: ["ich habe", "I have"], note: "" },
      { a: ["angekommen", "arrived"], b: ["bekommen", "received"], note: "ge / no ge" },
      { a: ["pünktlich", "punctual"], b: ["unpünktlich", "late"], note: "un-" },
      { a: ["Wirklich.", "Really. (statement)"], b: ["Wirklich?!", "Really?! (surprised)"], note: "↘ / ↗" }
    ]
  },
  classify: {
    label: "👂 früher oder heute?", q: "Listen: is the sentence about the past (früher) or the present (heute)?",
    options: ["📼 früher", "📱 heute"],
    items: [{ say: "Er hatte lange Haare.", a: 0 }, { say: "Er hat lange Haare.", a: 1 }, { say: "Wir waren in der gleichen Klasse.", a: 0 }, { say: "Sie ist sehr fleißig.", a: 1 }, { say: "Ich war als Kind schüchtern.", a: 0 }, { say: "Hast du einen Bart?", a: 1 }, { say: "Hattet ihr einen Hund?", a: 0 }, { say: "Wo warst du?", a: 0 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Herr Brandt hatte 1990 einen Bart.", ok: false, explain: "« … und hatte keinen Bart! »" },
    { type: "mcq", tag: "Dialog 1", q: "Was war Herr Brandt früher?", options: ["Sänger in einer Rockband", "Lehrer", "Koch"], answer: 0 },
    { type: "mcq", tag: "Dialog 2", q: "Wie sieht Felix aus?", options: ["groß, dünn, rote Haare, Bart", "klein, blond, Brille", "groß, dick, lange Haare"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Felix ist ein bisschen schüchtern.", ok: true },
    { type: "tf", tag: "Dialog 3", s: "Emres erste Lehrerin war sehr streng.", ok: true },
    { type: "mcq", tag: "Dialog 4", q: "Welche Note hat Tomás bekommen?", options: ["eine Zwei", "eine Vier", "eine Eins"], answer: 0 },
    { type: "tf", tag: "Dialog 5", s: "Frau Lorenz war früher sehr ordentlich.", ok: false, explain: "« Damals war Sabine total unordentlich. »" },
    { type: "fill", tag: "war / hatte", sentence: "Früher ___ ich lange Haare.", options: ["hatte", "hatten", "war"], answer: 0 },
    { type: "fill", tag: "war / hatte", sentence: "Wo ___ du gestern?", options: ["warst", "war", "wart"], answer: 0 },
    { type: "fill", tag: "war / hatte", sentence: "Wir ___ keinen Fernseher.", options: ["hatten", "hattet", "waren"], answer: 0 },
    { type: "fill", tag: "war / hatte", sentence: "___ ihr zusammen in der Schule?", options: ["Wart", "Waren", "Warst"], answer: 0 },
    { type: "fill", tag: "Aussehen", sentence: "Sie ___ eine Brille.", options: ["trägt", "tragt", "hat an"], answer: 0 },
    { type: "fill", tag: "Partizip", sentence: "Hast du die Grammatik ___?", options: ["verstanden", "geverstanden", "verstehen"], answer: 0 },
    { type: "fill", tag: "Partizip", sentence: "Er hat uns eine Geschichte ___.", options: ["erzählt", "geerzählt", "erzählen"], answer: 0 },
    { type: "fill", tag: "Partizip", sentence: "Ich habe einen Brief ___.", options: ["bekommen", "gebekommen", "bekommt"], answer: 0 },
    { type: "fill", tag: "un-", sentence: "Er kommt immer zu spät. Er ist ___.", options: ["unpünktlich", "unruhig", "unnett"], answer: 0 },
    { type: "type", tag: "un-", q: "The opposite of geduldig?", answers: ["ungeduldig"] },
    { type: "type", tag: "war / hatte", q: "Präteritum: Ich bin müde. → Ich ___ müde.", answers: ["war", "Ich war müde."] },
    { type: "reply", tag: "Reagieren", prompt: "Früher war ich Profi-Fußballspieler!", options: ["Echt? Das gibt's doch nicht!", "Gute Besserung!", "Schon gut."], answer: 0 },
    { type: "reply", tag: "Beschreiben", prompt: "Wie sieht deine Schwester aus?", options: ["Sie ist klein und hat lockige Haare.", "Sie ist sehr nett.", "Sie sieht fern."], answer: 0 },
    { type: "reply", tag: "Smalltalk", prompt: "Woher kennt ihr euch?", options: ["Wir waren zusammen im Sprachkurs.", "Wir kennen uns.", "Aus Leipzig kommen."], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "As a child I was very quiet.", words: ["Als", "Kind", "war", "ich", "sehr", "ruhig."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "He has short hair and wears glasses.", words: ["Er", "hat", "kurze", "Haare", "und", "trägt", "eine", "Brille."] },
    { type: "mcq", tag: "Wortschatz", q: "Das Gegenteil von « fleißig » ist …", options: ["faul", "streng", "ruhig"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "« bekommen » means …", options: ["to get", "to become", "to come"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What does the woman look like?", say: "Meine Freundin ist ziemlich klein und schlank. Sie hat lange, schwarze Haare und trägt keine Brille.", options: ["small, slim, long black hair, no glasses", "tall, long black hair, glasses", "small, short blond hair"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What was the man like as a child?", say: "Als Kind war ich sehr laut und frech, aber heute bin ich ganz ruhig.", options: ["loud and cheeky", "quiet and shy", "lazy"], answer: 0 }
  ],

  roleplays: [
    { title: "👀 Wie sieht er aus?", brief: "You're meeting a friend's brother at the airport. Phone your friend and ask what he looks like.", memo: ["Wie sieht er aus?", "Hat er …?", "Trägt er …?"], partner: "f1", you: "m3",
      turns: [
        { them: "Hallo! Bist du schon am Flughafen?", themEn: "Hi! Are you at the airport yet?", hint: "Yes. Ask what her brother looks like.", you: "Ja. Wie sieht dein Bruder aus?", youEn: "Yes. What does your brother look like?" },
        { them: "Er ist groß und hat kurze, blonde Haare.", themEn: "He's tall and has short blond hair.", hint: "Ask if he wears glasses.", you: "Trägt er eine Brille?", youEn: "Does he wear glasses?" },
        { them: "Nein, aber er hat einen Bart.", themEn: "No, but he has a beard.", hint: "You think you see him: with a red jacket?", you: "Ah, ich glaube, ich sehe ihn! Mit einer roten Jacke?", youEn: "Ah, I think I can see him! With a red jacket?" }
      ] },
    { title: "📸 Alte Fotos", brief: "A friend shows you an old photo of himself. React with surprise and ask questions.", memo: ["Wirklich? / Echt?", "Das gibt's doch nicht!", "Warst du …? / Hattest du …?"], partner: "m2", you: "f2",
      turns: [
        { them: "Schau mal, das bin ich mit sechzehn!", themEn: "Look, that's me at sixteen!", hint: "React with surprise.", you: "Echt? Das gibt's doch nicht!", youEn: "Really? I don't believe it!" },
        { them: "Ja, damals hatte ich grüne Haare!", themEn: "Yes, back then I had green hair!", hint: "Ask if he was in a band.", you: "Warst du in einer Band?", youEn: "Were you in a band?" },
        { them: "Ja, ich war Schlagzeuger. Aber ich war ganz schlecht!", themEn: "Yes, I was the drummer. But I was really bad!", hint: "Say you don't believe that.", you: "Das glaube ich nicht!", youEn: "I don't believe that!" }
      ] }
  ],

  projekte: [
    { title: "Projekt · Früher und heute", intro: "Make a ‘then and now’ poster about yourself or a famous person from D-A-CH.",
      steps: [["Vorbereitung", ["Find (or draw) a photo from then and one from now.", "Note appearance, character, job, hobbies then and now."]], ["Durchführung", ["Write 4 sentences with [[war]] / [[hatte]] and 4 in the present: [[Früher hatte ich …, heute habe ich …]]", "Use at least two un-adjectives."]], ["Präsentation", ["Show only the ‘then’ photo. The class guesses who it is.", "The others react: [[Echt? Das gibt's doch nicht!]]"]]],
      phrases: ["Früher war ich …", "Damals hatte ich …", "Heute bin ich …", "Als Kind wollte ich …"],
      model: { type: "compare", title: "📸 Yuki · then and now · tap a line", cols: [
        { head: "Yuki mit 10", color: "#7b4fb5", pic: "👧", lines: [["Ich war sehr schüchtern.", "I was very shy."], ["Ich hatte kurze Haare und eine Brille.", "I had short hair and glasses."], ["Ich wollte Pianistin werden.", "I wanted to be a pianist."]] },
        { head: "Yuki heute", color: "#0f7b6c", pic: "👩", lines: [["Ich bin offen und lustig.", "I'm open and funny."], ["Ich habe lange Haare und keine Brille.", "I have long hair and no glasses."], ["Ich studiere Architektur.", "I study architecture."]] }
      ] } }
  ],
  pruefung: {
    skill: "Hören, Teil 1", title: "Goethe A1 listening part 1: short everyday conversations",
    about: "In <b>Hören Teil 1</b> you hear six short conversations <b>twice</b> and choose a, b or c. Sometimes the answer is a <b>description</b> (which person?), a number, a time or a place.",
    tips: ["Read the question and options before listening.", "Often all three options are mentioned: listen for the final, correct one ([[nicht …, sondern …]], [[Nein, …]]).", "In the second listening, check your answer."],
    docs: [{ type: "card", style: "board", caption: "🎧 Read the transcripts (in the exam you only hear them)", title: "GESPRÄCHE", sub: "Welche Person?", rows: [["1", "— Ist das deine Schwester, die mit den langen Haaren? — Nein, meine Schwester hat kurze Haare und trägt eine Brille."], ["2", "— War der Film gut? — Na ja, er war ziemlich langweilig."], ["3", "— Wie war deine Lehrerin? — Sehr streng, aber gerecht."], ["4", "— Hattest du früher einen Hund? — Nein, eine Katze."]] }],
    items: [
      { type: "mcq", q: "1 · Die Schwester hat …", options: ["kurze Haare und eine Brille", "lange Haare", "lange Haare und eine Brille"], answer: 0 },
      { type: "mcq", q: "2 · Der Film war …", options: ["langweilig", "super", "lustig"], answer: 0 },
      { type: "mcq", q: "3 · Die Lehrerin war …", options: ["streng", "faul", "lustig"], answer: 0 },
      { type: "mcq", q: "4 · Früher hatte die Person …", options: ["eine Katze", "einen Hund", "keine Tiere"], answer: 0 }
    ]
  },
  spiel: {
    title: "Gegenteile · find the opposite",
    intro: "Choose the opposite.",
    items: [
      { type: "mcq", q: "freundlich ↔", options: ["unfreundlich", "unfreund", "nicht freundlicher"], answer: 0 },
      { type: "mcq", q: "groß ↔", options: ["klein", "dick", "jung"], answer: 0 },
      { type: "mcq", q: "fleißig ↔", options: ["faul", "streng", "ungeduldig"], answer: 0 },
      { type: "mcq", q: "lange Haare ↔", options: ["kurze Haare", "keine Brille", "lockige Haare"], answer: 0 },
      { type: "mcq", q: "ordentlich ↔", options: ["unordentlich", "unpünktlich", "ruhig"], answer: 0 },
      { type: "mcq", q: "alt ↔", options: ["jung", "neu", "klein"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "bars", title: "📊 What do people find most important in a friend? (example class survey)", unit: "", items: [
      { fr: "ehrlich", en: "honest", v: 15, pic: "🤝" }, { fr: "lustig", en: "funny", v: 12, pic: "😂" }, { fr: "zuverlässig", en: "reliable", v: 11, pic: "🔒" },
      { fr: "geduldig", en: "patient", v: 7, pic: "🧘" }, { fr: "pünktlich", en: "punctual", v: 6, pic: "⏱️" }, { fr: "gut aussehend", en: "good-looking", v: 2, pic: "😎" }
    ], source: "Invented class survey, 16 students, several answers possible.", note: "Your turn: [[Für mich ist … am wichtigsten.]]" }
  ],
  culture: [
    { icon: "🎓", kind: "Landeskunde", t: "Noten von 1 bis 6", d: "German schools grade from <b>1 (sehr gut)</b> to <b>6 (ungenügend)</b>: so a <b>Zwei</b> is good! Austria uses 1–5. Switzerland is the other way round: <b>6</b> is the best mark!" },
    { icon: "🫂", kind: "Landeskunde", t: "Klassentreffen", d: "School reunions (<b>Klassentreffen</b>) are popular, often 10, 20 or 25 years after the <b>Abitur</b>. A favourite topic: [[Weißt du noch …?]] (Do you remember …?) and [[Du hast dich gar nicht verändert!]] (You haven't changed at all!)." },
    { icon: "🗣️", kind: "Übrigens", t: "Komplimente zum Aussehen", d: "In German-speaking countries, comments on someone's body or weight ([[Du bist dick geworden!]]) are considered impolite, even among friends. Compliments on clothes or a haircut are fine: [[Die Frisur steht dir super!]]" },
    { icon: "🇦🇹", kind: "D-A-CH", t: "Smalltalk über das Wetter", d: "When small talk gets difficult, the weather, holidays and (in Austria) food are always safe topics. Politics and money are usually avoided with people you don't know well." },
    { icon: "🙃", kind: "Klischee?", t: "« Germans have no sense of humour. »", d: "Not true! German humour is often dry, ironic and wordplay-based. Comedy, cabaret (<b>Kabarett</b>, especially in Austria) and carnival speeches are hugely popular." }
  ],
  tips: [
    { icon: "🕰️", t: "war / hatte, not Perfekt", d: "For sein and haben in the past, use [[war]] and [[hatte]]: they're shorter and more natural." },
    { icon: "🔒", t: "be-, ver-, er-: no ge-", d: "[[verstanden]], [[bekommen]], [[erzählt]], [[besucht]], [[vergessen]]." },
    { icon: "⚠️", t: "bekommen ≠ become", d: "[[bekommen]] = to get. ‘Become’ = [[werden]]." }
  ],
  mistakes: [
    ["Ich bin gewesen müde.", "Ich war müde.", "use war"],
    ["Er hatten lange Haare.", "Er hatte lange Haare.", "er hatte"],
    ["Du warest in Berlin?", "Warst du in Berlin?", "du warst"],
    ["Ich habe es geverstanden.", "Ich habe es verstanden.", "ver-: no ge-"],
    ["Ich habe einen Brief gebekommen.", "Ich habe einen Brief bekommen.", "be-: no ge-"],
    ["Ich will Lehrer bekommen.", "Ich will Lehrer werden.", "become = werden"],
    ["Sie hat eine Brillen.", "Sie trägt eine Brille.", "eine Brille (singular)"],
    ["Er ist unnett.", "Er ist unfreundlich.", "not every adjective takes un-"]
  ]
});
