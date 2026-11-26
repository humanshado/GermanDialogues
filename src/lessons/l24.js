// Lektion 24 · Alles Gute! (Menschen A1, Modul 8, book pp. 131–134: Feste und Feiern)
// Topic: celebrations · invitations · congratulating · expressing wishes and dreams
// Grammar: Konjunktiv II with würde (+ hätte, wäre as chunks) · ordinal numbers and dates (am ersten Mai)
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l24", rubrique: 8, num: 24,
  title: "All the best!",
  titleFr: "Alles Gute!",
  pages: "Book pp. 131–134 · Feste und Feiern",
  opener: { fr: "Herzlichen Glückwunsch zum Geburtstag! — Danke! Am liebsten würde ich jeden Tag feiern!", en: "Happy birthday! — Thanks! I'd love to celebrate every day!" },
  hero: { scene: "fete", people: { "Amaka": "f4", "Malte": "m2", "Yuki": "f2", "Tomás": "m1" } },
  situations: [
    ["🎂", "Feste", "celebrations: [[der Geburtstag]], [[die Hochzeit]], [[der Abschluss]], [[die Einweihungsparty]], [[das Jubiläum]]"],
    ["💌", "Einladungen", "invitations: [[Ich lade dich herzlich ein.]] · [[Kommst du?]] · [[Ich komme gern!]] · [[Leider kann ich nicht.]]"],
    ["🥂", "Gratulieren", "congratulating: [[Herzlichen Glückwunsch!]] · [[Alles Gute!]] · [[Ich gratuliere dir!]]"],
    ["🌠", "Wünsche", "wishes: [[Ich würde gern …]] · [[Am liebsten würde ich …]] · [[Ich hätte gern …]]"],
    ["📅", "Daten", "dates: [[am ersten Mai]] · [[am dritten Oktober]] · [[der 24. Dezember]]"]
  ],
  goals: [
    "Name celebrations and what people do: [[feiern]], [[einladen]], [[schenken]], [[gratulieren]], [[anstoßen]]",
    "Write and answer an invitation: accept, decline, give a reason",
    "Congratulate and wish people well: [[Herzlichen Glückwunsch zum Geburtstag / zur Hochzeit!]] · [[Alles Gute!]]",
    "Express wishes and dreams with [[würde]] + infinitive: [[Ich würde gern nach Hawaii fliegen.]] · and the chunks [[Ich hätte gern …]], [[Das wäre toll!]]",
    "Use ordinal numbers for dates: [[der erste]], [[der zweite]], [[der dritte]], [[der siebte]], [[der zwanzigste]] · [[am 3. Oktober]]",
    "Talk about festivals in D-A-CH and in your country"
  ],
  glance: [
    ["🗣️", "Kommunikation", "invitations · accepting and declining · congratulating · wishes"],
    ["🧩", "Grammatik", "Konjunktiv II: würde + Infinitiv (hätte, wäre) · Ordinalzahlen · am + date"],
    ["🗂️", "Wortschatz", "celebrations · presents · party words"],
    ["🔊", "Aussprache", "the ü in würde, Glückwunsch · ordinals: -te / -ste"],
    ["⭐", "The phrase to learn first", "[[Herzlichen Glückwunsch! — Danke! Kommst du zu meiner Party am zwanzigsten?]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "Happy birthday!", titleFr: "Im Kurs · Herzlichen Glückwunsch!",
      note: "It's Amaka's birthday. Listen to congratulations and to ordinal numbers: [[am zwanzigsten]], [[der dreißigste]].",
      scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Amaka": "f4", "Tomás": "m1" },
      lines: [
        ["Tomás", "Amaka! Herzlichen Glückwunsch zum Geburtstag! Alles Gute!", "Amaka! Happy birthday! All the best!"],
        ["Amaka", "Oh, danke! Woher weißt du das?", "Oh, thanks! How do you know?"],
        ["Tomás", "Es steht auf der Kursliste: Amaka Okafor, geboren am zwanzigsten Mai.", "It's on the course list: Amaka Okafor, born on the twentieth of May."],
        ["Frau Lorenz", "Dann gratuliere ich auch! Wie alt werden Sie, wenn ich fragen darf?", "Then I congratulate you too! How old are you turning, if I may ask?"],
        ["Amaka", "Dreißig! Mein dreißigster Geburtstag. Ich feiere am Samstag. Sie sind alle herzlich eingeladen!", "Thirty! My thirtieth birthday. I'm celebrating on Saturday. You're all warmly invited!"],
        ["Frau Lorenz", "Wie schön! Dann singen wir jetzt etwas für Sie, auf Deutsch natürlich!", "How lovely! Then let's sing something for you now, in German of course!"]
      ],
      glossary: [["Herzlichen Glückwunsch zum Geburtstag!", "Happy birthday!"], ["Alles Gute!", "All the best!"], ["geboren am …", "born on …"], ["gratulieren", "to congratulate"], ["Wie alt werden Sie?", "How old are you turning?"], ["herzlich eingeladen", "warmly invited"]]
    },
    {
      id: "d2", n: 2, title: "The invitation", titleFr: "Per Nachricht · Kommst du zu meiner Party?",
      note: "Amaka's invitation and the replies arrive by message. Listen to accepting and declining politely.",
      scene: "appartement", people: { "Amaka": "f4", "Jonas": "m5", "Lisa": "f1" }, phone: ["Amaka", "Jonas", "Lisa"],
      lines: [
        ["Amaka", "Hallo ihr Lieben! Ich werde dreißig und lade euch ein: Samstag, 23. Mai, ab 19 Uhr bei mir. Bitte sagt bis Mittwoch Bescheid!", "Hi everyone! I'm turning thirty and I'm inviting you: Saturday, 23rd May, from 7 p.m. at my place. Please let me know by Wednesday!"],
        ["Jonas", "Super, danke für die Einladung! Ich komme sehr gern. Soll ich etwas mitbringen?", "Great, thanks for the invitation! I'd love to come. Shall I bring anything?"],
        ["Amaka", "Vielleicht einen Salat? Das wäre toll!", "Maybe a salad? That would be great!"],
        ["Lisa", "Liebe Amaka, vielen Dank! Leider kann ich nicht kommen, denn ich bin an dem Wochenende bei meinen Eltern. Ich würde so gern mitfeiern!", "Dear Amaka, thank you so much! Unfortunately I can't come, because I'm at my parents' that weekend. I'd love to celebrate with you!"],
        ["Amaka", "Schade! Dann feiern wir später zusammen, nur wir zwei.", "Pity! Then we'll celebrate later, just the two of us."],
        ["Lisa", "Sehr gern! Ich wünsche dir eine tolle Party!", "I'd love to! I wish you a great party!"]
      ],
      glossary: [["einladen / die Einladung", "to invite / the invitation"], ["Bescheid sagen", "to let someone know"], ["Ich komme gern.", "I'd love to come."], ["Das wäre toll!", "That would be great!"], ["Ich würde so gern …", "I'd so love to …"], ["Schade!", "Pity!"]]
    },
    {
      id: "d3", n: 3, title: "What would you wish for?", titleFr: "Auf der Party · Was würdest du dir wünschen?",
      note: "At Amaka's party the friends play a game: ‘What would you do if …?’ Listen to [[würde]] + infinitive.",
      scene: "fete", people: { "Malte": "m2", "Yuki": "f2", "Amaka": "f4" },
      lines: [
        ["Malte", "Okay, neue Frage: Du hast drei Wünsche frei. Was würdest du dir wünschen, Yuki?", "OK, new question: you have three wishes. What would you wish for, Yuki?"],
        ["Yuki", "Hm … Ich würde gern ein Jahr lang um die Welt reisen. Und ich würde gern perfekt Deutsch sprechen!", "Hm … I'd like to travel round the world for a year. And I'd like to speak perfect German!"],
        ["Amaka", "Und der dritte Wunsch?", "And the third wish?"],
        ["Yuki", "Ich hätte gern einen Hund. Aber unser Vermieter erlaubt keine Tiere.", "I'd like to have a dog. But our landlord doesn't allow pets."],
        ["Malte", "Und du, Amaka? Es ist dein Geburtstag!", "And you, Amaka? It's your birthday!"],
        ["Amaka", "Am liebsten würde ich jeden Tag feiern, mit euch allen! Das wäre mein Traum.", "Most of all I'd like to celebrate every day, with all of you! That would be my dream."]
      ],
      glossary: [["Du hast drei Wünsche frei.", "You have three wishes."], ["Was würdest du …?", "What would you …?"], ["Ich würde gern …", "I'd like to …"], ["Ich hätte gern …", "I'd like to have …"], ["Am liebsten würde ich …", "Most of all I'd like to …"], ["Das wäre …", "That would be …"]]
    },
    {
      id: "d4", n: 4, title: "A wedding in Lagos", titleFr: "Im Café · Eine Hochzeit in Lagos",
      note: "Amaka tells Emre about her sister's wedding in Nigeria. Listen to the dates and to celebration words.",
      scene: "cafe", people: { "Emre": "m3", "Amaka": "f4" },
      lines: [
        ["Emre", "Fliegst du im Sommer nach Nigeria?", "Are you flying to Nigeria in summer?"],
        ["Amaka", "Ja! Meine Schwester heiratet am siebten August. Ich fliege schon am ersten.", "Yes! My sister's getting married on the seventh of August. I'm flying on the first."],
        ["Emre", "Toll! Wie feiert man in Nigeria eine Hochzeit?", "Great! How do people celebrate a wedding in Nigeria?"],
        ["Amaka", "Sehr groß und sehr laut! Es kommen oft fünfhundert Gäste. Alle tragen die gleichen Farben, und wir tanzen die ganze Nacht.", "Very big and very loud! Often five hundred guests come. Everyone wears the same colours, and we dance all night."],
        ["Emre", "Fünfhundert? Bei der Hochzeit von meinem Cousin in Izmir waren es auch dreihundert. Und das Essen?", "Five hundred? At my cousin's wedding in Izmir there were three hundred too. And the food?"],
        ["Amaka", "Jollof-Reis natürlich! Ich würde dich gern mitnehmen. Das wäre ein Erlebnis für dich!", "Jollof rice, of course! I'd love to take you along. That would be an experience for you!"]
      ],
      glossary: [["heiraten / die Hochzeit", "to marry / the wedding"], ["am siebten August", "on the seventh of August"], ["der Gast, die Gäste", "the guest(s)"], ["die ganze Nacht", "all night"], ["mitnehmen", "to take along"], ["das Erlebnis", "the experience"]]
    },
    {
      id: "d5", n: 5, title: "The end of the course", titleFr: "Im Kurs · Die Abschlussparty",
      note: "The last day of the A1 course. Listen to congratulations, thanks and wishes for the future.",
      scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Tomás": "m1", "Yuki": "f2", "Emre": "m3" },
      lines: [
        ["Frau Lorenz", "Liebe Kursteilnehmer, Sie haben alle die A1-Prüfung bestanden. Herzlichen Glückwunsch!", "Dear course participants, you have all passed the A1 exam. Congratulations!"],
        ["Tomás", "Danke! Ohne Sie hätten wir das nie geschafft.", "Thank you! We'd never have made it without you."],
        ["Yuki", "Wir haben ein Geschenk für Sie, von uns allen. Und eine Karte.", "We have a present for you, from all of us. And a card."],
        ["Frau Lorenz", "Oh, das ist aber nett! Vielen Dank! Was würden Sie jetzt gern machen?", "Oh, that's so kind! Thank you very much! What would you like to do now?"],
        ["Emre", "Ich würde gern sofort den A2-Kurs machen. Mit Ihnen natürlich!", "I'd like to do the A2 course straight away. With you, of course!"],
        ["Frau Lorenz", "Das wäre schön! Also: Prost, auf Sie alle und auf Deutsch!", "That would be nice! So: cheers, to all of you and to German!"]
      ],
      glossary: [["der Kursteilnehmer", "the course participant"], ["bestanden (bestehen)", "passed (an exam)"], ["das Geschenk", "the present"], ["die Karte", "the card"], ["Prost! / Auf …!", "Cheers! / Here's to …!"]]
    }
  ],

  vocab: [
    { t: "das Fest", pl: "die Feste", g: "n", en: "the celebration, festival", pic: "🎉", cat: "Feste" },
    { t: "die Feier", pl: "die Feiern", g: "f", en: "the party, celebration", pic: "🥳", cat: "Feste" },
    { t: "der Geburtstag", pl: "die Geburtstage", g: "m", en: "the birthday", pic: "🎂", cat: "Feste" },
    { t: "die Hochzeit", pl: "die Hochzeiten", g: "f", en: "the wedding", pic: "💒", cat: "Feste" },
    { t: "das Jubiläum", pl: "die Jubiläen", g: "n", en: "the anniversary, jubilee", pic: "🏅", cat: "Feste" },
    { t: "der Abschluss", pl: "die Abschlüsse", g: "m", en: "the graduation, end (of a course)", pic: "🎓", cat: "Feste" },
    { t: "der Feiertag", pl: "die Feiertage", g: "m", en: "the public holiday", pic: "📅", cat: "Feste" },
    { t: "Weihnachten", en: "Christmas", pic: "🎄", cat: "Feste" },
    { t: "Ostern", en: "Easter", pic: "🐣", cat: "Feste" },
    { t: "die Einladung", pl: "die Einladungen", g: "f", en: "the invitation", pic: "💌", cat: "Feiern" },
    { t: "der Gast", pl: "die Gäste", g: "m", en: "the guest", pic: "🧑‍🤝‍🧑", cat: "Feiern" },
    { t: "das Geschenk", pl: "die Geschenke", g: "n", en: "the present", pic: "🎁", cat: "Feiern" },
    { t: "die Karte", pl: "die Karten", g: "f", en: "the card", pic: "💳", cat: "Feiern", note: "[[die Glückwunschkarte]]" },
    { t: "der Kuchen", pl: "die Kuchen", g: "m", en: "the cake", pic: "🍰", cat: "Feiern" },
    { t: "die Kerze", pl: "die Kerzen", g: "f", en: "the candle", pic: "🕯️", cat: "Feiern" },
    { t: "der Sekt", g: "m", en: "sparkling wine", pic: "🥂", cat: "Feiern" },
    { t: "die Musik", g: "f", en: "the music", pic: "🎶", cat: "Feiern" },
    { t: "feiern", en: "to celebrate", pic: "🎊", cat: "Verben" },
    { t: "einladen", en: "to invite", pic: "📨", cat: "Verben", note: "[[Ich lade dich ein.]] · [[du lädst ein]]" },
    { t: "gratulieren", en: "to congratulate", pic: "🤝", cat: "Verben", note: "+ Dativ: [[Ich gratuliere dir!]]" },
    { t: "schenken", en: "to give (a present)", pic: "🎁", cat: "Verben" },
    { t: "heiraten", en: "to marry", pic: "💍", cat: "Verben" },
    { t: "anstoßen", en: "to clink glasses", pic: "🥂", cat: "Verben", note: "[[Wir stoßen auf dich an!]]" },
    { t: "wünschen", en: "to wish", pic: "🌠", cat: "Verben", note: "[[Ich wünsche dir alles Gute.]]" },
    { t: "Bescheid sagen", en: "to let (someone) know", pic: "📲", cat: "Verben" },
    { t: "würde", en: "would (+ infinitive)", pic: "💭", cat: "Konjunktiv", note: "[[ich würde]], [[du würdest]], [[er würde]]" },
    { t: "hätte", en: "would have", pic: "🤲", cat: "Konjunktiv", note: "[[Ich hätte gern …]]" },
    { t: "wäre", en: "would be", pic: "✨", cat: "Konjunktiv", note: "[[Das wäre toll!]]" },
    { t: "Herzlichen Glückwunsch!", en: "Congratulations! / Happy birthday!", pic: "🎉", cat: "Wünsche" },
    { t: "Alles Gute!", en: "All the best!", pic: "🍀", cat: "Wünsche" },
    { t: "Viel Glück!", en: "Good luck!", pic: "🤞", cat: "Wünsche" },
    { t: "Viel Spaß!", en: "Have fun!", pic: "😄", cat: "Wünsche" },
    { t: "Prost!", en: "Cheers!", pic: "🍻", cat: "Wünsche" },
    { t: "Schade!", en: "Pity! What a shame!", pic: "😕", cat: "Wünsche" },
    { t: "erste", en: "first", pic: "1️⃣", cat: "Ordinalzahlen", note: "[[der erste Mai]] · [[am ersten Mai]]" },
    { t: "dritte", en: "third", pic: "3️⃣", cat: "Ordinalzahlen" },
    { t: "siebte", en: "seventh", pic: "7️⃣", cat: "Ordinalzahlen" }
  ],

  grammar: [
    {
      id: "g-wuerde",
      title: "Wishes and dreams: [[würde]] + infinitive · [[Ich würde gern nach Hawaii fliegen.]]",
      body: [
        "To talk about wishes, dreams and things that aren't real, German uses the <b>Konjunktiv II</b>. The easiest form: [[würde]] + infinitive at the end: [[Ich würde gern ein Jahr reisen.]] · [[Was würdest du machen?]]",
        "Forms: [[ich würde]], [[du würdest]], [[er würde]], [[wir würden]], [[ihr würdet]], [[sie / Sie würden]]. With [[gern]] (I'd like to), [[lieber]] (I'd rather), [[am liebsten]] (most of all I'd like to).",
        "For [[haben]] and [[sein]], use the short forms as chunks: [[Ich hätte gern einen Hund.]] (I'd like to have) · [[Das wäre toll!]] (That would be great!) · [[Ich hätte gern ein Stück Kuchen.]] (polite ordering!)."
      ],
      info: [
        { type: "conj", title: "💭 würde · tap a form · quiz me", verbs: [
          { inf: "werden → würde", en: "would", forms: ["ich |würde", "du |würdest", "er |würde", "wir |würden", "ihr |würdet", "sie |würden"] },
          { inf: "haben → hätte", en: "would have", forms: ["ich |hätte", "du |hättest", "er |hätte", "wir |hätten", "ihr |hättet", "sie |hätten"] }
        ], note: "Look: [[würde]] / [[hätte]] / [[wäre]] = the past forms [[wurde]], [[hatte]], [[war]] + <b>umlaut</b>." },
        { type: "sk", title: "🧱 würde (Pos. 2) … infinitive (end)", rows: [
          { parts: [["Ich", "p1"], ["würde", "v"], ["gern um die Welt", "mf"], ["reisen.", "end"]], en: "I'd like to travel round the world." },
          { parts: [["Am liebsten", "p1"], ["würde", "v"], ["ich jeden Tag", "mf"], ["feiern.", "end"]], en: "Most of all I'd like to party every day." },
          { parts: [["Was", "p1"], ["würdest", "v"], ["du dir", "mf"], ["wünschen?", "end"]], en: "What would you wish for?" },
          { parts: [["Würden", "v"], ["Sie gern nach Wien", "mf"], ["fahren?", "end"]], en: "Would you like to go to Vienna?" }
        ] },
        { type: "compare", title: "🌍 Reality vs dream", cols: [
          { head: "Realität (Indikativ)", color: "#2f6db5", pic: "🏢", lines: [["Ich arbeite im Büro.", "I work in an office."], ["Ich habe keinen Hund.", "I don't have a dog."], ["Das ist schwer.", "That's hard."]] },
          { head: "Traum (Konjunktiv II)", color: "#a3407e", pic: "🏝️", lines: [["Ich würde gern am Strand arbeiten.", "I'd like to work on the beach."], ["Ich hätte gern einen Hund.", "I'd like to have a dog."], ["Das wäre schön!", "That would be nice!"]] }
        ] }
      ],
      widget: {
        type: "combo", label: "Dream machine · pick a person and a dream",
        rows: [{ k: "ich", label: "ich" }, { k: "du", label: "du (Frage)" }, { k: "yuki", label: "Yuki" }, { k: "wir", label: "wir" }],
        cols: [{ k: "reisen", label: "🌍 um die Welt reisen" }, { k: "hund", label: "🐶 einen Hund haben" }, { k: "toll", label: "✨ toll sein" }],
        out: {
          "ich|reisen": ["Ich würde gern um die Welt reisen.", "I'd like to travel round the world.", "würde + infinitive at the end"], "ich|hund": ["Ich hätte gern einen Hund.", "I'd like to have a dog.", "haben → <b>hätte</b>"], "ich|toll": ["Das wäre toll!", "That would be great!", "sein → <b>wäre</b>"],
          "du|reisen": ["Würdest du gern um die Welt reisen?", "Would you like to travel round the world?", "du <b>würdest</b>"], "du|hund": ["Hättest du gern einen Hund?", "Would you like a dog?", "du <b>hättest</b>"], "du|toll": ["Wäre das nicht toll?", "Wouldn't that be great?"],
          "yuki|reisen": ["Yuki würde gern ein Jahr reisen.", "Yuki would like to travel for a year."], "yuki|hund": ["Yuki hätte gern einen Hund.", "Yuki would like to have a dog."], "yuki|toll": ["Für Yuki wäre das ein Traum.", "For Yuki that would be a dream."],
          "wir|reisen": ["Wir würden gern zusammen reisen.", "We'd like to travel together.", "wir <b>würden</b>"], "wir|hund": ["Wir hätten gern einen Hund.", "We'd like to have a dog."], "wir|toll": ["Das wäre für uns toll!", "That would be great for us!"]
        }
      }
    },
    {
      id: "g-ordinal",
      title: "Ordinal numbers and dates: [[der erste]], [[der zweite]], [[der dritte]] · [[am 3. Oktober]]",
      body: [
        "1–19: number + <b>-te</b>: [[der zweite]], [[der vierte]], [[der zehnte]], [[der neunzehnte]]. Irregular: [[der erste]] (1.), [[der dritte]] (3.), [[der siebte]] (7.), [[der achte]] (8.: just one t).",
        "From 20: number + <b>-ste</b>: [[der zwanzigste]], [[der einundzwanzigste]], [[der dreißigste]], [[der hundertste]]. In writing: a <b>full stop</b> after the number: [[der 3.]] = der dritte.",
        "Dates: [[Heute ist der dritte Oktober.]] (Nominativ: -e) · on a date: [[am]] + <b>-en</b>: [[am dritten Oktober]], [[am 24. Dezember]] (= am vierundzwanzigsten). [[Wann hast du Geburtstag? — Am zwanzigsten Mai.]] Also: [[mein dreißigster Geburtstag]], [[im dritten Stock]]."
      ],
      info: [
        { type: "numbers", title: "🔢 Ordinal numbers · tap to hear", list: [["1.", "der erste"], ["2.", "der zweite"], ["3.", "der dritte"], ["4.", "der vierte"], ["5.", "der fünfte"], ["6.", "der sechste"], ["7.", "der siebte"], ["8.", "der achte"], ["10.", "der zehnte"], ["19.", "der neunzehnte"], ["20.", "der zwanzigste"], ["21.", "der einundzwanzigste"], ["30.", "der dreißigste"], ["31.", "der einunddreißigste"]], hl: ["1.", "3.", "7.", "8."], note: "Highlighted: the irregular ones. 1–19 take <b>-te</b>, from 20 <b>-ste</b>." },
        { type: "card", style: "receipt", caption: "📅 Important dates in Germany · tap a line", title: "FEIERTAGE & FESTE", sub: "Deutschland", rows: [
          ["1. Januar", "Neujahr", "Am ersten Januar ist Neujahr."], ["1. Mai", "Tag der Arbeit", "Am ersten Mai ist der Tag der Arbeit."], ["3. Oktober", "Tag der Deutschen Einheit", "Am dritten Oktober ist der Tag der Deutschen Einheit."],
          ["24. Dezember", "Heiligabend", "Am vierundzwanzigsten Dezember ist Heiligabend."], ["25./26. Dezember", "Weihnachten", "Am fünfundzwanzigsten und sechsundzwanzigsten Dezember ist Weihnachten."], ["31. Dezember", "Silvester", "Am einunddreißigsten Dezember ist Silvester."]
        ], foot: "🇦🇹 26. Oktober: Nationalfeiertag · 🇨🇭 1. August: Bundesfeiertag" }
      ],
      widget: { type: "date", label: "Dates · hear, read and say them" }
    },
    {
      id: "g-einladung",
      title: "Invitations: inviting, accepting, declining · congratulating",
      body: [
        "Invite: [[Ich lade dich / euch / Sie herzlich ein.]] · [[Kommst du zu meiner Party?]] · [[Hast du am Samstag Zeit?]] (separable: [[ein|laden]] → [[Ich lade dich ein.]])",
        "Accept: [[Danke für die Einladung! Ich komme gern.]] · [[Gern! Soll ich etwas mitbringen?]] Decline politely with a reason: [[Vielen Dank, aber leider kann ich nicht, denn …]] · [[Schade, da bin ich nicht da.]] · [[Ich würde so gern kommen, aber …]]",
        "Congratulate (+ zu): [[Herzlichen Glückwunsch zum Geburtstag / zur Hochzeit / zum Abschluss!]] · [[Alles Gute!]] · [[Ich gratuliere dir!]] (gratulieren + Dativ). Reply: [[Danke (schön)!]]"
      ],
      info: [
        { type: "sms", title: "💌 Amaka's invitation · tap a line", with: "Gruppe: Kurs A1 🎉", msgs: [
          { t: "Hallo ihr Lieben! 🎂 Ich werde 30!", en: "Hi everyone! I'm turning 30!" },
          { t: "Ich lade euch herzlich zu meiner Geburtstagsparty ein: am Samstag, den 23. Mai, ab 19 Uhr, Lindenstraße 12, 3. Stock.", en: "I warmly invite you to my birthday party: on Saturday 23rd May, from 7 p.m., Lindenstraße 12, 3rd floor." },
          { t: "Es gibt nigerianisches Essen und viel Musik! 💃", en: "There'll be Nigerian food and lots of music!" },
          { t: "Bitte sagt bis Mittwoch Bescheid. Ich freue mich auf euch! Amaka", en: "Please let me know by Wednesday. Looking forward to seeing you! Amaka" },
          { t: "Super! Ich komme gern. Soll ich einen Salat mitbringen? Jonas", en: "Great! I'd love to come. Shall I bring a salad? Jonas", me: true },
          { t: "Danke! Leider kann ich nicht, denn ich bin bei meinen Eltern. Feier schön! Lisa", en: "Thanks! Unfortunately I can't, because I'm at my parents'. Have a great party! Lisa", me: true }
        ] },
        { type: "merge", title: "🎉 Herzlichen Glückwunsch zu + Dativ", rows: [
          { a: "zu", b: "dem Geburtstag", r: "zum Geburtstag", g: "m", ex: "Herzlichen Glückwunsch zum Geburtstag!", en: "Happy birthday!" },
          { a: "zu", b: "der Hochzeit", r: "zur Hochzeit", g: "f", ex: "Herzlichen Glückwunsch zur Hochzeit!", en: "Congratulations on your wedding!" },
          { a: "zu", b: "dem Abschluss", r: "zum Abschluss", g: "m", ex: "Herzlichen Glückwunsch zum Abschluss!", en: "Congratulations on graduating!" },
          { a: "zu", b: "dem Baby", r: "zum Baby", g: "n", ex: "Herzlichen Glückwunsch zum Baby!", en: "Congratulations on the baby!" }
        ] }
      ],
      widget: {
        type: "sort", label: "Accepting or declining?",
        cols: [{ k: "ja", label: "✅ zusagen", color: "#1f8a4c" }, { k: "nein", label: "❌ absagen", color: "#d0263d" }],
        items: [{ t: "Ich komme gern!", k: "ja" }, { t: "Leider kann ich nicht.", k: "nein" }, { t: "Soll ich etwas mitbringen?", k: "ja" }, { t: "Schade, da bin ich nicht da.", k: "nein" }, { t: "Danke für die Einladung, ich bin dabei!", k: "ja" }, { t: "Ich würde so gern kommen, aber …", k: "nein" }]
      }
    }
  ],

  expressions: [
    { fn: "Einladen", fnEn: "inviting", icon: "💌", items: [
      ["Ich lade dich / euch / Sie herzlich ein.", "I warmly invite you.", "std", true],
      ["Kommst du zu meiner Party am …?", "Are you coming to my party on …?", "du", true],
      ["Bitte sag / sagt bis … Bescheid.", "Please let me know by …", "du"]
    ] },
    { fn: "Zusagen und absagen", fnEn: "accepting and declining", icon: "✅", items: [
      ["Danke für die Einladung! Ich komme gern.", "Thanks for the invitation! I'd love to come.", "std", true],
      ["Soll ich etwas mitbringen?", "Shall I bring anything?", "std", true],
      ["Leider kann ich nicht, denn …", "Unfortunately I can't, because …", "std", true],
      ["Schade! Ich würde so gern kommen.", "Pity! I'd love to come.", "std"]
    ] },
    { fn: "Gratulieren und wünschen", fnEn: "congratulating and wishing", icon: "🥂", items: [
      ["Herzlichen Glückwunsch (zum Geburtstag)!", "Happy birthday! / Congratulations!", "std", true],
      ["Alles Gute (zum Geburtstag)!", "All the best (on your birthday)!", "std", true],
      ["Ich gratuliere dir / Ihnen!", "Congratulations!", "std"],
      ["Viel Glück! / Viel Spaß! / Feier schön!", "Good luck! / Have fun! / Enjoy the party!", "std", true],
      ["Prost! Auf dich!", "Cheers! To you!", "du"]
    ] },
    { fn: "Wünsche äußern", fnEn: "expressing wishes", icon: "🌠", items: [
      ["Ich würde gern …", "I'd like to …", "std", true],
      ["Am liebsten würde ich …", "Most of all I'd like to …", "std", true],
      ["Ich hätte gern …", "I'd like (to have) …", "std", true],
      ["Das wäre toll / schön / ein Traum!", "That would be great / nice / a dream!", "std", true]
    ] }
  ],

  sounds: {
    intro: "At parties you hear a lot of <b>ü</b>: [[würde]], [[Glückwunsch]], [[wünschen]]. Round your lips: [[würde]] (would) ≠ [[wurde]] (became). And ordinal endings: <b>-te</b> up to 19 ([[der vierte]]), <b>-ste</b> from 20 ([[der zwanzigste]]).",
    letters: [
      { l: "ü", name: "[ʏ] · würde", tip: "Say ‘i’ with rounded lips: [[würde]], [[Glückwunsch]], [[wünschen]], [[fünfte]].", ex: ["ich würde", "der Glückwunsch", "wünschen", "der fünfte"] },
      { l: "-te / -ste", name: "vierte · zwanzigste", tip: "Clear t at the end: [[der vierte]], [[der zehnte]]; from 20 add s: [[der zwanzigste]], [[der dreißigste]].", ex: ["der vierte", "der zehnte", "der zwanzigste", "der dreißigste"] },
      { l: "ä (hätte, wäre)", name: "[ɛ] · hätte", tip: "Short open e in [[hätte]], long in [[wäre]]: [[Ich hätte gern …]] · [[Das wäre toll!]]", ex: ["Ich hätte gern …", "Das wäre toll!", "hätten", "wären"] }
    ],
    pairs: [
      { a: ["ich wurde", "I became"], b: ["ich würde", "I would"], note: "u / ü" },
      { a: ["ich hatte", "I had"], b: ["ich hätte", "I would have"], note: "a / ä" },
      { a: ["Das war toll.", "That was great."], b: ["Das wäre toll.", "That would be great."], note: "war / wäre" },
      { a: ["am dritten Mai", "on the 3rd of May"], b: ["der dritte Mai", "the 3rd of May"], note: "-en / -e" },
      { a: ["der siebte", "the seventh"], b: ["der achte", "the eighth"], note: "irregular" }
    ]
  },
  classify: {
    label: "👂 Realität oder Wunsch?", q: "Listen: is it reality (indicative) or a wish (würde / hätte / wäre)?",
    options: ["🏢 Realität", "🌠 Wunsch"],
    items: [{ say: "Ich reise nach Japan.", a: 0 }, { say: "Ich würde gern nach Japan reisen.", a: 1 }, { say: "Das war toll!", a: 0 }, { say: "Das wäre toll!", a: 1 }, { say: "Ich hatte einen Hund.", a: 0 }, { say: "Ich hätte gern einen Hund.", a: 1 }, { say: "Wir feiern jeden Tag.", a: 0 }, { say: "Am liebsten würden wir jeden Tag feiern.", a: 1 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Amaka hat am zwanzigsten Mai Geburtstag.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Wie alt wird Amaka?", options: ["30", "13", "20"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Lisa kommt zur Party.", ok: false, explain: "Sie ist bei ihren Eltern." },
    { type: "mcq", tag: "Dialog 2", q: "Was bringt Jonas mit?", options: ["einen Salat", "einen Kuchen", "Sekt"], answer: 0 },
    { type: "mcq", tag: "Dialog 3", q: "Was hätte Yuki gern?", options: ["einen Hund", "eine Katze", "ein Auto"], answer: 0 },
    { type: "tf", tag: "Dialog 4", s: "Amakas Schwester heiratet am siebten August.", ok: true },
    { type: "tf", tag: "Dialog 5", s: "Alle haben die A1-Prüfung bestanden.", ok: true },
    { type: "fill", tag: "würde", sentence: "Ich ___ gern nach Hawaii fliegen.", options: ["würde", "wurde", "werde"], answer: 0 },
    { type: "fill", tag: "würde", sentence: "Was ___ du am liebsten machen?", options: ["würdest", "würde", "wurdest"], answer: 0 },
    { type: "fill", tag: "würde", sentence: "Wir ___ gern ein Haus am Meer haben.", options: ["hätten", "hatten", "würden"], answer: 0 },
    { type: "fill", tag: "würde", sentence: "Eine Party am Strand? Das ___ toll!", options: ["wäre", "war", "würde"], answer: 0 },
    { type: "fill", tag: "Ordinalzahlen", sentence: "Heute ist der ___ Mai. (1.)", options: ["erste", "einste", "eins"], answer: 0 },
    { type: "fill", tag: "Ordinalzahlen", sentence: "Mein Geburtstag ist am ___ Juli. (7.)", options: ["siebten", "siebenten", "siebte"], answer: 0 },
    { type: "fill", tag: "Ordinalzahlen", sentence: "Am ___ Dezember ist Heiligabend. (24.)", options: ["vierundzwanzigsten", "vierundzwanzigten", "vierundzwanzig"], answer: 0 },
    { type: "fill", tag: "Glückwunsch", sentence: "Herzlichen Glückwunsch ___ Hochzeit!", options: ["zur", "zum", "zu die"], answer: 0 },
    { type: "fill", tag: "Einladung", sentence: "Ich ___ dich zu meiner Party ein.", options: ["lade", "lädst", "einlade"], answer: 0 },
    { type: "type", tag: "Ordinalzahlen", q: "3. Oktober → am ___ Oktober", answers: ["dritten", "am dritten Oktober"] },
    { type: "type", tag: "würde", q: "Make a wish: ich / gern / Pilot werden (würde)", answers: ["Ich würde gern Pilot werden.", "Ich würde gern Pilotin werden."] },
    { type: "reply", tag: "Gratulieren", prompt: "Heute habe ich Geburtstag!", options: ["Herzlichen Glückwunsch! Alles Gute!", "Gute Besserung!", "Frohe Ostern!"], answer: 0 },
    { type: "reply", tag: "Einladung", prompt: "Kommst du am Samstag zu meiner Party?", options: ["Danke für die Einladung! Ich komme gern.", "Danke, gleichfalls!", "Ich lade dich ein."], answer: 0 },
    { type: "reply", tag: "Einladung", prompt: "Kommst du zur Hochzeit?", options: ["Ich würde so gern kommen, aber leider kann ich nicht.", "Ich würde nicht gern.", "Herzlichen Glückwunsch!"], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "Most of all I'd like to celebrate every day.", words: ["Am", "liebsten", "würde", "ich", "jeden", "Tag", "feiern."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "Happy birthday!", words: ["Herzlichen", "Glückwunsch", "zum", "Geburtstag!"] },
    { type: "mcq", tag: "Wortschatz", q: "Was gibt man zum Geburtstag?", options: ["ein Geschenk", "eine Krankmeldung", "einen Fahrschein"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "« Prost! » sagt man …", options: ["beim Anstoßen", "zum Abschied", "beim Arzt"], answer: 0 },
    { type: "listen", tag: "Hören", q: "When is the party?", say: "Meine Party ist am Freitag, dem einunddreißigsten Oktober, ab acht Uhr.", options: ["Friday 31st October, from 8", "Friday 13th October, from 8", "Friday 31st October, from 6"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What would the man like to do?", say: "Wenn ich Zeit hätte, würde ich am liebsten ein Jahr in Australien leben.", options: ["live in Australia for a year", "visit Austria", "work in Australia for a week"], answer: 0 }
  ],

  roleplays: [
    { title: "💌 Eine Einladung", brief: "A friend invites you to a party. Accept, ask what to bring and confirm the date.", memo: ["Danke für die Einladung!", "Ich komme gern.", "Soll ich … mitbringen?", "am …ten"], partner: "f4", you: "m5",
      turns: [
        { them: "Ich habe am Samstag Geburtstag und mache eine Party. Kommst du?", themEn: "It's my birthday on Saturday and I'm having a party. Are you coming?", hint: "Congratulate in advance? No: thank her and accept.", you: "Danke für die Einladung! Ich komme sehr gern.", youEn: "Thanks for the invitation! I'd love to come." },
        { them: "Super! Die Party ist am dreiundzwanzigsten, ab sieben.", themEn: "Great! The party is on the 23rd, from seven.", hint: "Ask if you should bring something.", you: "Soll ich etwas mitbringen?", youEn: "Shall I bring anything?" },
        { them: "Vielleicht einen Salat? Das wäre toll!", themEn: "Maybe a salad? That would be great!", hint: "Agree; say you're looking forward to it.", you: "Klar, mache ich! Ich freue mich!", youEn: "Sure, will do! I'm looking forward to it!" }
      ] },
    { title: "🌠 Drei Wünsche", brief: "Play the party game: you have three wishes. Answer with würde, hätte, wäre.", memo: ["Ich würde gern …", "Ich hätte gern …", "Das wäre …", "Am liebsten würde ich …"], partner: "m2", you: "f1",
      turns: [
        { them: "Du hast drei Wünsche frei. Was würdest du dir wünschen?", themEn: "You have three wishes. What would you wish for?", hint: "You'd like to live by the sea.", you: "Ich würde gern am Meer wohnen.", youEn: "I'd like to live by the sea." },
        { them: "Schön! Und der zweite Wunsch?", themEn: "Nice! And the second wish?", hint: "You'd like to have a big garden.", you: "Ich hätte gern einen großen Garten.", youEn: "I'd like to have a big garden." },
        { them: "Und der dritte?", themEn: "And the third?", hint: "Most of all you'd like to travel with all your friends: that would be a dream!", you: "Am liebsten würde ich mit allen Freunden reisen. Das wäre ein Traum!", youEn: "Most of all I'd like to travel with all my friends. That would be a dream!" }
      ] }
  ],

  projekte: [
    { title: "Projekt · Unser Festkalender", intro: "Make a calendar of the class's favourite celebrations (from D-A-CH and from your countries), with dates in words.",
      steps: [["Vorbereitung", ["Each person chooses one celebration: name, date, what people do, eat, say.", "Find the German greeting for it."]], ["Durchführung", ["Write a calendar page: [[Am … feiern wir …]] with the date as an ordinal.", "Add one wish with würde: [[Ich würde gern einmal … feiern.]]"]], ["Präsentation", ["Present your celebration and teach the class the greeting.", "Finish with a class party: invite each other, congratulate, say Prost!"]]],
      phrases: ["Am … feiern wir …", "Man isst / trinkt / trägt …", "Man sagt: …", "Ich würde gern einmal …"],
      model: { type: "card", style: "label", caption: "📅 Our class festival calendar · tap a line", title: "UNSER FESTKALENDER", sub: "Kurs A1 · Leipzig", rows: [["6. Januar", "Heilige Drei Könige (Spanien) · Tomás", "Am sechsten Januar feiern wir in Spanien die Heiligen Drei Könige."], ["Februar", "Karneval (Rheinland) · Lisa", "Im Februar feiert man im Rheinland Karneval."], ["7. Juli", "Tanabata (Japan) · Yuki", "Am siebten Juli feiert man in Japan Tanabata."], ["1. Oktober", "Unabhängigkeitstag (Nigeria) · Amaka", "Am ersten Oktober feiert Nigeria den Unabhängigkeitstag."], ["24. Dezember", "Heiligabend (Deutschland) · Malte", "Am vierundzwanzigsten Dezember ist Heiligabend."]], foot: "Prost, auf alle Feste! 🥂" } }
  ],
  pruefung: {
    skill: "Lesen, Teil 1", title: "Goethe A1 reading part 1: an e-mail or invitation",
    about: "In <b>Lesen Teil 1</b> you read one or two short <b>e-mails or messages</b> (often an invitation) and decide if five statements are <b>richtig</b> or <b>falsch</b>.",
    tips: ["Check dates, times and places carefully: [[am 23.]] ≠ [[am 13.]], [[ab 19 Uhr]].", "Note who does what: who brings what, who comes, who can't.", "[[leider]] and [[aber]] often signal the important information."],
    docs: [{ type: "sms", title: "💌 Read the e-mail", with: "E-Mail von Malte", msgs: [
      { t: "Liebe Freunde, am Samstag, dem 14. Juni, spielt meine Band zum ersten Mal ein richtiges Konzert!" },
      { t: "Es ist im Café Mokka in der Lindenstraße und beginnt um 20 Uhr. Der Eintritt ist kostenlos." },
      { t: "Danach feiern wir bei mir: Bringt bitte etwas zu trinken mit, Essen gibt es genug." },
      { t: "Ich würde mich sehr freuen! Sagt bitte bis Donnerstag Bescheid. Malte" }
    ] }],
    items: [
      { type: "tf", s: "Maltes Band hat schon viele Konzerte gespielt.", ok: false, explain: "zum ersten Mal" },
      { type: "tf", s: "Das Konzert ist im Café Mokka.", ok: true },
      { type: "tf", s: "Man muss für das Konzert bezahlen.", ok: false, explain: "kostenlos" },
      { type: "tf", s: "Die Gäste sollen Getränke mitbringen.", ok: true },
      { type: "tf", s: "Man soll bis Samstag Bescheid sagen.", ok: false, explain: "bis Donnerstag" }
    ]
  },
  spiel: {
    title: "Welcher Glückwunsch? · the right wish",
    intro: "What do you say in each situation?",
    items: [
      { type: "mcq", q: "🎂 Your friend's birthday", options: ["Herzlichen Glückwunsch zum Geburtstag!", "Frohe Weihnachten!", "Gute Besserung!"], answer: 0 },
      { type: "mcq", q: "💒 A wedding", options: ["Herzlichen Glückwunsch zur Hochzeit!", "Gute Reise!", "Guten Appetit!"], answer: 0 },
      { type: "mcq", q: "📝 Your friend has an exam tomorrow", options: ["Viel Glück!", "Prost!", "Frohe Ostern!"], answer: 0 },
      { type: "mcq", q: "🥂 Raising your glass", options: ["Prost!", "Gleichfalls!", "Tschüs!"], answer: 0 },
      { type: "mcq", q: "🎆 31st December", options: ["Guten Rutsch!", "Frohe Ostern!", "Alles Gute zum Geburtstag!"], answer: 0 },
      { type: "mcq", q: "🤒 Your friend is ill", options: ["Gute Besserung!", "Viel Spaß!", "Herzlichen Glückwunsch!"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "timeline", title: "🎂 A German birthday · step by step", ends: ["vorher", "der Tag", "danach"], items: [
      { x: 6, fr: "Nicht vorher gratulieren: Das bringt Unglück!", en: "Don't congratulate early: it's bad luck!", pic: "🙅" },
      { x: 28, fr: "Um Mitternacht: reinfeiern", en: "At midnight: party into the birthday", pic: "🕛" },
      { x: 50, fr: "Am Geburtstag: Kuchen für die Kollegen mitbringen", en: "On the day: bring cake for colleagues", pic: "🍰" },
      { x: 72, fr: "Das Geburtstagskind lädt ein und bezahlt", en: "The birthday person invites and pays", pic: "💶" },
      { x: 94, fr: "Geschenke sofort auspacken", en: "Open presents straight away", pic: "🎁" }
    ] }
  ],
  culture: [
    { icon: "🎂", kind: "Landeskunde", t: "Geburtstage", d: "In Germany, the birthday person often invites friends and pays, and brings cake to work for colleagues. Congratulating <b>before</b> the day is considered bad luck, but <b>reinfeiern</b> (partying until midnight to celebrate the moment the birthday starts) is popular." },
    { icon: "💒", kind: "Landeskunde", t: "Hochzeiten", d: "Couples first marry at the registry office (<b>Standesamt</b>); a church wedding is optional. On the evening before, friends smash old crockery at the <b>Polterabend</b>: the shards are said to bring luck, and the couple has to sweep them up together!" },
    { icon: "🎄", kind: "Übrigens", t: "Weihnachten", d: "The most important day of Christmas in German-speaking countries is <b>Heiligabend</b> (24th December): presents are opened on the evening of the 24th, not the morning of the 25th. In Austria and southern Germany it's the <b>Christkind</b> who brings them." },
    { icon: "🇨🇭", kind: "D-A-CH", t: "Nationalfeiertage", d: "Germany: <b>3. Oktober</b> (German Unity Day). Austria: <b>26. Oktober</b> (National Day). Switzerland: <b>1. August</b>, with bonfires, lanterns and fireworks." },
    { icon: "🙃", kind: "Klischee?", t: "« Germans don't know how to party. »", d: "Think of carnival, Oktoberfest, the Berlin club scene, village <b>Schützenfeste</b>, summer festivals and New Year's fireworks: Germans celebrate a lot, often with careful planning (and a <b>Bescheid sagen</b> deadline!)." }
  ],
  tips: [
    { icon: "💭", t: "würde = would", d: "[[würde]] + infinitive at the end. For haben / sein use [[hätte]] / [[wäre]]." },
    { icon: "📅", t: "-te / -ste", d: "Up to 19 [[-te]], from 20 [[-ste]]; [[am]] + date ends in [[-en]]: [[am dritten Mai]]." },
    { icon: "⚠️", t: "Not before the day!", d: "Don't say [[Herzlichen Glückwunsch]] before the birthday: Germans find it unlucky." }
  ],
  mistakes: [
    ["Ich würde gern fliegen nach Hawaii.", "Ich würde gern nach Hawaii fliegen.", "infinitive at the end"],
    ["Ich wurde gern reisen.", "Ich würde gern reisen.", "würde (with ü)"],
    ["Das würde toll sein.", "Das wäre toll.", "sein → wäre"],
    ["Ich würde gern einen Hund haben.", "Ich hätte gern einen Hund.", "both OK, but hätte is more natural"],
    ["am drei Mai", "am dritten Mai", "ordinal + -en"],
    ["der zweiundzwanzigte", "der zweiundzwanzigste", "from 20: -ste"],
    ["Herzlichen Glückwunsch für den Geburtstag!", "Herzlichen Glückwunsch zum Geburtstag!", "zu + Dativ"],
    ["Ich gratuliere dich.", "Ich gratuliere dir.", "gratulieren + Dativ"]
  ]
});
