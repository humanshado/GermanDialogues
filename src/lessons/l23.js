// Lektion 23 · So ein Wetter! (Menschen A1, Modul 8, book pp. 127–130: Wetter)
// Topic: weather · seasons and holidays · giving reasons · a travel blog · writing a postcard
// Grammar: the conjunction denn · word formation with -los · points of the compass (im Norden …)
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l23", rubrique: 8, num: 23,
  title: "What weather!",
  titleFr: "So ein Wetter!",
  pages: "Book pp. 127–130 · Wetter",
  opener: { fr: "Wir bleiben heute zu Hause, denn es regnet schon wieder! — So ein Wetter! Und gestern war der Himmel noch wolkenlos.", en: "We're staying at home today, because it's raining again! — What weather! And yesterday the sky was still cloudless." },
  hero: { scene: "plage", people: { "Jonas": "m5", "Lisa": "f1", "Tomás": "m1" } },
  situations: [
    ["🌦️", "Das Wetter", "[[Die Sonne scheint.]] · [[Es regnet.]] · [[Es schneit.]] · [[Es ist windig / bewölkt / neblig.]]"],
    ["🌡️", "Temperaturen", "[[Es ist heiß / warm / kühl / kalt.]] · [[Es sind 25 Grad.]] · [[minus fünf Grad]]"],
    ["🧭", "Himmelsrichtungen", "[[im Norden]], [[im Süden]], [[im Osten]], [[im Westen]] · [[in Norddeutschland]]"],
    ["❓", "Gründe", "reasons: [[Ich gehe nicht schwimmen, denn das Wasser ist zu kalt.]]"],
    ["📮", "Postkarte", "writing a holiday postcard: [[Liebe Grüße aus …]]"]
  ],
  goals: [
    "Talk about the weather: [[Wie ist das Wetter?]] · [[Es ist sonnig und warm.]] · [[Morgen soll es regnen.]]",
    "Give temperatures and understand a simple weather forecast",
    "Use the points of the compass: [[Im Norden regnet es, im Süden scheint die Sonne.]]",
    "Give reasons with [[denn]] (word order stays normal!): [[…, denn es ist zu kalt.]]",
    "Build adjectives with [[-los]] (= without): [[wolkenlos]], [[arbeitslos]], [[kostenlos]], [[sprachlos]]",
    "Read a holiday blog and write a postcard"
  ],
  glance: [
    ["🗣️", "Kommunikation", "talking about the weather · giving reasons · a postcard"],
    ["🧩", "Grammatik", "denn · -los · es regnet / es schneit · im Norden"],
    ["🗂️", "Wortschatz", "weather · temperatures · compass points · holidays"],
    ["🔊", "Aussprache", "the s / z / ts sounds: Sonne, Süden, Grad … · long vowels: Regen, Schnee"],
    ["⭐", "The phrase to learn first", "[[Wie ist das Wetter bei euch? — Super! Die Sonne scheint und es sind 25 Grad.]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "How's the weather there?", titleFr: "Am Telefon · Wie ist das Wetter bei euch?",
      note: "Yuki phones her friend Mio in Japan. Listen to weather expressions and to temperatures in [[Grad]].",
      scene: "appartement", people: { "Yuki": "f2", "Mio": "f8" }, phone: ["Yuki", "Mio"],
      lines: [
        ["Mio", "Hallo Yuki! Wie ist das Wetter in Leipzig?", "Hi Yuki! How's the weather in Leipzig?"],
        ["Yuki", "Furchtbar! Es ist grau, es regnet seit drei Tagen und es sind nur acht Grad.", "Terrible! It's grey, it's been raining for three days and it's only eight degrees."],
        ["Mio", "Oh, bei uns in Tokio ist es sonnig. Es sind zweiundzwanzig Grad!", "Oh, here in Tokyo it's sunny. It's twenty-two degrees!"],
        ["Yuki", "Du hast es gut! Hier ist es auch so windig. Mein Regenschirm ist kaputt.", "Lucky you! It's so windy here too. My umbrella's broken."],
        ["Mio", "Und morgen?", "And tomorrow?"],
        ["Yuki", "Morgen soll es besser werden. Vielleicht scheint sogar die Sonne.", "Tomorrow it's supposed to get better. Maybe the sun will even shine."]
      ],
      glossary: [["Wie ist das Wetter?", "What's the weather like?"], ["Es regnet.", "It's raining."], ["acht Grad", "eight degrees"], ["sonnig", "sunny"], ["windig", "windy"], ["der Regenschirm", "the umbrella"]]
    },
    {
      id: "d2", n: 2, title: "Not today!", titleFr: "Am Telefon · Ich komme nicht, denn …",
      note: "Tomás invites Jonas to the lake. Listen to reasons with [[denn]]: the verb stays in position 2 after [[denn]].",
      scene: "appartement", people: { "Tomás": "m1", "Jonas": "m5" }, phone: ["Tomás", "Jonas"],
      lines: [
        ["Tomás", "Jonas, kommst du mit an den See? Es ist heute total heiß!", "Jonas, are you coming to the lake? It's really hot today!"],
        ["Jonas", "Heute nicht, denn ich muss arbeiten. Und am Nachmittag soll es gewittern.", "Not today, because I have to work. And it's supposed to storm in the afternoon."],
        ["Tomás", "Ein Gewitter? Aber der Himmel ist doch wolkenlos!", "A thunderstorm? But the sky is cloudless!"],
        ["Jonas", "Ja, jetzt noch. Aber hör dir den Wetterbericht an: Ab fünfzehn Uhr gibt es Gewitter und Hagel.", "Yes, for now. But listen to the weather forecast: from three p.m. there'll be thunderstorms and hail."],
        ["Tomás", "Dann gehen wir am Vormittag. Ich hole dich um zehn ab, denn mit dem Fahrrad ist es nicht weit.", "Then let's go in the morning. I'll pick you up at ten, because it's not far by bike."],
        ["Jonas", "Okay, überredet! Aber nur zwei Stunden.", "OK, you've talked me into it! But just two hours."]
      ],
      glossary: [["denn", "because"], ["gewittern / das Gewitter", "to storm / the thunderstorm"], ["wolkenlos", "cloudless"], ["der Wetterbericht", "the weather forecast"], ["der Hagel", "the hail"], ["Überredet!", "You've talked me into it!"]]
    },
    {
      id: "d3", n: 3, title: "The weather forecast", titleFr: "Im Radio · Der Wetterbericht",
      note: "Listen to a weather forecast for Germany. It uses the points of the compass: [[im Norden]], [[im Süden]], [[im Osten]], [[im Westen]].",
      scene: "appartement", staff: "Radio", people: { "Radio": "m6", "Amaka": "f4" },
      lines: [
        ["Radio", "Und jetzt das Wetter für morgen, Samstag. Im Norden und an der Küste ist es bewölkt und windig, bei zwölf bis fünfzehn Grad.", "And now the weather for tomorrow, Saturday. In the north and on the coast it'll be cloudy and windy, at twelve to fifteen degrees."],
        ["Radio", "Im Westen regnet es am Vormittag, am Nachmittag wird es freundlicher.", "In the west it'll rain in the morning; in the afternoon it'll brighten up."],
        ["Radio", "Im Osten und in der Mitte scheint die Sonne. Die Temperaturen steigen auf zweiundzwanzig Grad.", "In the east and the centre the sun will shine. Temperatures will rise to twenty-two degrees."],
        ["Radio", "Im Süden gibt es am Abend Gewitter. In den Alpen kann es über zweitausend Metern schneien.", "In the south there'll be thunderstorms in the evening. In the Alps it may snow above two thousand metres."],
        ["Amaka", "Super! Leipzig ist im Osten. Dann machen wir morgen das Picknick im Park!", "Great! Leipzig is in the east. Then we'll have the picnic in the park tomorrow!"]
      ],
      glossary: [["im Norden", "in the north"], ["die Küste", "the coast"], ["bewölkt", "cloudy"], ["Es wird freundlicher.", "It's brightening up."], ["steigen", "to rise"], ["schneien", "to snow"]]
    },
    {
      id: "d4", n: 4, title: "Rain on holiday", titleFr: "Im Urlaub · Der Urlaub ist ins Wasser gefallen",
      note: "Lisa is back from a holiday at the North Sea. Listen to the past and to the idiom [[ins Wasser fallen]] (= to be ruined, literally ‘to fall into the water’).",
      scene: "cafe", people: { "Lisa": "f1", "Emre": "m3" },
      lines: [
        ["Emre", "Na, wie war der Urlaub an der Nordsee? Du bist ja gar nicht braun!", "So, how was the holiday at the North Sea? You're not tanned at all!"],
        ["Lisa", "Frag lieber nicht! Es hat jeden Tag geregnet. Unser Urlaub ist total ins Wasser gefallen.", "Better not ask! It rained every day. Our holiday was a complete washout."],
        ["Emre", "Oh nein! Und was habt ihr gemacht?", "Oh no! And what did you do?"],
        ["Lisa", "Wir waren im Museum, im Kino und im Schwimmbad, denn am Strand war es zu kalt und zu windig.", "We went to the museum, the cinema and the swimming pool, because it was too cold and too windy on the beach."],
        ["Emre", "Und am letzten Tag?", "And on the last day?"],
        ["Lisa", "Am letzten Tag: Sonne, kein Wind, achtundzwanzig Grad! Und wir saßen schon im Zug. Ich war sprachlos!", "On the last day: sun, no wind, twenty-eight degrees! And we were already sitting on the train. I was speechless!"]
      ],
      glossary: [["braun", "brown; tanned"], ["Frag lieber nicht!", "Better not ask!"], ["ins Wasser fallen", "to be a washout (idiom)"], ["der Strand", "the beach"], ["sprachlos", "speechless"]]
    },
    {
      id: "d5", n: 5, title: "Snow!", titleFr: "Im Winter · Es schneit!",
      note: "Selin sees snow for the first time this winter. Listen to winter words and to [[-los]]: [[endlos]], [[kostenlos]].",
      scene: "montagne", people: { "Selin": "k2", "Frau Kaya": "f5" },
      lines: [
        ["Selin", "Mama, schau mal! Es schneit! Alles ist weiß!", "Mum, look! It's snowing! Everything's white!"],
        ["Frau Kaya", "Ja, und es ist eiskalt: minus sechs Grad. Zieh deine Mütze und die Handschuhe an!", "Yes, and it's freezing: minus six degrees. Put on your hat and gloves!"],
        ["Selin", "Können wir rodeln gehen? Der Schlitten ist im Keller.", "Can we go sledging? The sledge is in the cellar."],
        ["Frau Kaya", "Gut, aber nur eine Stunde, denn es wird früh dunkel.", "OK, but only for an hour, because it gets dark early."],
        ["Selin", "Und danach bauen wir einen Schneemann!", "And afterwards we'll build a snowman!"],
        ["Frau Kaya", "Okay. Und dann trinken wir heißen Kakao. Im Café am Park ist das Rodeln für Kinder sogar kostenlos!", "OK. And then we'll drink hot chocolate. At the café by the park, sledging for children is even free!"]
      ],
      glossary: [["Es schneit.", "It's snowing."], ["eiskalt", "freezing cold"], ["minus sechs Grad", "minus six degrees"], ["rodeln / der Schlitten", "to sledge / the sledge"], ["Es wird dunkel.", "It's getting dark."], ["kostenlos", "free of charge"]]
    }
  ],

  vocab: [
    { t: "das Wetter", g: "n", en: "the weather", pic: "🌦️", cat: "Wetter" },
    { t: "die Sonne", pl: "die Sonnen", g: "f", en: "the sun", pic: "☀️", cat: "Wetter", note: "[[Die Sonne scheint.]]" },
    { t: "der Regen", g: "m", en: "the rain", pic: "🌧️", cat: "Wetter", note: "[[Es regnet.]]" },
    { t: "der Schnee", g: "m", en: "the snow", pic: "❄️", cat: "Wetter", note: "[[Es schneit.]]" },
    { t: "der Wind", pl: "die Winde", g: "m", en: "the wind", pic: "💨", cat: "Wetter" },
    { t: "die Wolke", pl: "die Wolken", g: "f", en: "the cloud", pic: "☁️", cat: "Wetter" },
    { t: "das Gewitter", pl: "die Gewitter", g: "n", en: "the thunderstorm", pic: "⛈️", cat: "Wetter" },
    { t: "der Nebel", g: "m", en: "the fog", pic: "🌫️", cat: "Wetter" },
    { t: "der Himmel", g: "m", en: "the sky", pic: "🌌", cat: "Wetter" },
    { t: "das Grad", pl: "die Grad", g: "n", en: "the degree", pic: "🌡️", cat: "Wetter", note: "[[Es sind 20 Grad.]]" },
    { t: "die Temperatur", pl: "die Temperaturen", g: "f", en: "the temperature", pic: "🌡️", cat: "Wetter" },
    { t: "der Wetterbericht", pl: "die Wetterberichte", g: "m", en: "the weather forecast", pic: "📻", cat: "Wetter" },
    { t: "regnen", en: "to rain", pic: "☔", cat: "Wetterverben", note: "only [[es regnet]]" },
    { t: "schneien", en: "to snow", pic: "🌨️", cat: "Wetterverben", note: "only [[es schneit]]" },
    { t: "scheinen", en: "to shine", pic: "🌞", cat: "Wetterverben" },
    { t: "sonnig", en: "sunny", pic: "🌤️", cat: "Wetter-Adjektive" },
    { t: "bewölkt", en: "cloudy", pic: "🌥️", cat: "Wetter-Adjektive" },
    { t: "windig", en: "windy", pic: "🌬️", cat: "Wetter-Adjektive" },
    { t: "neblig", en: "foggy", pic: "🌫️", cat: "Wetter-Adjektive" },
    { t: "heiß", en: "hot", pic: "🥵", cat: "Wetter-Adjektive" },
    { t: "warm", en: "warm", pic: "😊", cat: "Wetter-Adjektive" },
    { t: "kühl", en: "cool", pic: "🍃", cat: "Wetter-Adjektive" },
    { t: "kalt", en: "cold", pic: "🥶", cat: "Wetter-Adjektive" },
    { t: "nass", en: "wet", pic: "💧", cat: "Wetter-Adjektive" },
    { t: "trocken", en: "dry", pic: "🏜️", cat: "Wetter-Adjektive" },
    { t: "der Norden", g: "m", en: "the north", pic: "⬆️", cat: "Himmelsrichtungen", note: "[[im Norden]]" },
    { t: "der Süden", g: "m", en: "the south", pic: "⬇️", cat: "Himmelsrichtungen" },
    { t: "der Osten", g: "m", en: "the east", pic: "➡️", cat: "Himmelsrichtungen" },
    { t: "der Westen", g: "m", en: "the west", pic: "⬅️", cat: "Himmelsrichtungen" },
    { t: "das Meer", pl: "die Meere", g: "n", en: "the sea", pic: "🌊", cat: "Urlaub", note: "[[am Meer]] · [[die Nordsee]], [[die Ostsee]]" },
    { t: "der Strand", pl: "die Strände", g: "m", en: "the beach", pic: "🏖️", cat: "Urlaub" },
    { t: "die Küste", pl: "die Küsten", g: "f", en: "the coast", pic: "🏝️", cat: "Urlaub" },
    { t: "die Berge", g: "pl", en: "the mountains", pic: "⛰️", cat: "Urlaub", note: "[[in den Bergen]]" },
    { t: "der Regenschirm", pl: "die Regenschirme", g: "m", en: "the umbrella", pic: "☂️", cat: "Urlaub" },
    { t: "die Postkarte", pl: "die Postkarten", g: "f", en: "the postcard", pic: "📮", cat: "Urlaub" },
    { t: "denn", en: "because (verb in position 2)", pic: "❓", cat: "Wörter" },
    { t: "kostenlos", en: "free of charge", pic: "🆓", cat: "Wörter" },
    { t: "wolkenlos", en: "cloudless", pic: "🔵", cat: "Wörter" }
  ],

  grammar: [
    {
      id: "g-wetter",
      title: "Talking about the weather: [[Es regnet.]] · [[Die Sonne scheint.]] · [[Es ist kalt.]]",
      body: [
        "Weather verbs use [[es]]: [[Es regnet.]] · [[Es schneit.]] · [[Es gewittert.]] · [[Es hagelt.]] Adjectives with [[es ist]]: [[Es ist sonnig / bewölkt / windig / neblig / heiß / kalt.]]",
        "Many weather adjectives come from nouns + <b>-ig</b>: [[die Sonne]] → [[sonnig]], [[der Wind]] → [[windig]], [[der Nebel]] → [[neblig]]. And [[die Wolke]] → [[bewölkt]].",
        "Temperatures: [[Es sind zwanzig Grad.]] (plural verb!) · [[Es ist ein Grad.]] · [[minus fünf Grad]] / [[fünf Grad unter null]]. Forecast: [[Morgen soll es regnen.]] (it's supposed to) · [[Es wird wärmer.]] (it's getting warmer)."
      ],
      info: [
        { type: "pics", title: "🌦️ Weather picture dictionary · tap", items: [
          { t: "Die Sonne scheint.", pic: "☀️", en: "The sun is shining." }, { t: "Es ist bewölkt.", pic: "☁️", en: "It's cloudy." }, { t: "Es regnet.", pic: "🌧️", en: "It's raining." },
          { t: "Es schneit.", pic: "🌨️", en: "It's snowing." }, { t: "Es ist windig.", pic: "💨", en: "It's windy." }, { t: "Es gibt ein Gewitter.", pic: "⛈️", en: "There's a thunderstorm." },
          { t: "Es ist neblig.", pic: "🌫️", en: "It's foggy." }, { t: "Es ist heiß.", pic: "🥵", en: "It's hot." }, { t: "Es ist eiskalt.", pic: "🥶", en: "It's freezing." }
        ] },
        { type: "scale", title: "🌡️ How warm is it?", colors: ["#3a6fd8", "#d0263d"], items: [
          { v: 4, fr: "minus zehn Grad: eiskalt", en: "−10°: freezing", pic: "🥶" }, { v: 24, fr: "zwei Grad: kalt", en: "2°: cold", pic: "🧣" }, { v: 44, fr: "zwölf Grad: kühl", en: "12°: cool", pic: "🧥" },
          { v: 66, fr: "zwanzig Grad: warm", en: "20°: warm", pic: "👕" }, { v: 90, fr: "dreiunddreißig Grad: heiß", en: "33°: hot", pic: "🥵" }
        ], ends: ["−10 °C", "+35 °C"] }
      ],
      widget: {
        type: "combo", label: "Weather report · pick a season and a part of D-A-CH",
        rows: [{ k: "winter", label: "❄️ im Winter" }, { k: "fruehling", label: "🌸 im Frühling" }, { k: "sommer", label: "☀️ im Sommer" }, { k: "herbst", label: "🍂 im Herbst" }],
        cols: [{ k: "nord", label: "⬆️ im Norden (Küste)" }, { k: "sued", label: "⬇️ im Süden (Alpen)" }],
        out: {
          "winter|nord": ["Im Winter ist es im Norden oft grau, nass und windig.", "In winter it's often grey, wet and windy in the north."], "winter|sued": ["Im Winter schneit es in den Alpen viel. Man kann Ski fahren.", "In winter it snows a lot in the Alps. You can ski."],
          "fruehling|nord": ["Im Frühling ist es an der Küste noch kühl.", "In spring it's still cool on the coast."], "fruehling|sued": ["Im Frühling scheint im Süden oft die Sonne.", "In spring the sun often shines in the south."],
          "sommer|nord": ["Im Sommer ist es an der Nordsee warm, aber windig.", "In summer it's warm but windy on the North Sea."], "sommer|sued": ["Im Sommer ist es im Süden heiß, und es gibt oft Gewitter.", "In summer it's hot in the south, with frequent thunderstorms."],
          "herbst|nord": ["Im Herbst regnet es im Norden viel.", "In autumn it rains a lot in the north."], "herbst|sued": ["Im Herbst ist es in den Bergen oft neblig.", "In autumn it's often foggy in the mountains."]
        }
      }
    },
    {
      id: "g-denn",
      title: "Giving reasons with [[denn]]: [[Ich bleibe zu Hause, denn es regnet.]]",
      body: [
        "[[denn]] = because. It joins two <b>main clauses</b> and does <b>not</b> change the word order: the verb stays in position 2 after [[denn]]: [[…, denn ich <b>muss</b> arbeiten.]]",
        "Put a comma before [[denn]]. The [[denn]]-clause comes <b>after</b> the first clause, never at the start of the sentence.",
        "Ask for a reason with [[Warum?]] or [[Wieso?]]: [[Warum kommst du nicht? — Ich komme nicht, denn ich bin krank.]] In speech you'll also hear [[weil]] (with the verb at the end): that's for A2!"
      ],
      info: [
        { type: "sk", title: "🧱 denn doesn't count: the verb stays in position 2", head: { p1: "Position 0 / 1", v: "Verb · Pos. 2", mf: "Mittelfeld", end: "Satzende" }, rows: [
          { parts: [["Ich", "p1"], ["bleibe", "v"], ["heute zu Hause,", "mf"]], en: "I'm staying at home today," },
          { parts: [["denn es", "p1"], ["regnet.", "v"]], en: "because it's raining." },
          { parts: [["Wir", "p1"], ["gehen", "v"], ["nicht an den Strand,", "mf"]], en: "We're not going to the beach," },
          { parts: [["denn das Wasser", "p1"], ["ist", "v"], ["zu kalt.", "mf"]], en: "because the water is too cold." },
          { parts: [["Ich", "p1"], ["komme", "v"], ["nicht mit,", "mf"]], en: "I'm not coming," },
          { parts: [["denn ich", "p1"], ["muss", "v"], ["arbeiten.", "end"]], en: "because I have to work." }
        ], note: "Like [[und]], [[aber]], [[oder]]: [[denn]] sits in ‘position 0’ and the sentence after it is completely normal." },
        { type: "flow", title: "🗺️ Conversation map · an invitation and a reason", lanes: ["Tomás", "Jonas"], av: ["m1", "m5"], steps: [
          { s: 0, fr: "Kommst du mit an den See?", en: "Are you coming to the lake?" },
          { s: 1, fr: "Heute nicht, denn ich muss arbeiten.", en: "Not today, because I have to work.", alt: ["Nein, denn es ist zu kalt.", "Gern, denn es ist so heiß!"] },
          { s: 0, fr: "Schade! Und am Sonntag?", en: "Pity! And on Sunday?" },
          { s: 1, fr: "Am Sonntag gern, denn da habe ich frei.", en: "Sunday, sure, because I'm free then." }
        ] }
      ],
      widget: {
        type: "combo", label: "Plan + reason · pick a plan and a reason",
        rows: [{ k: "zuhause", label: "🏠 Ich bleibe zu Hause" }, { k: "see", label: "🏊 Wir fahren an den See" }, { k: "schirm", label: "☂️ Nimm einen Regenschirm mit" }],
        cols: [{ k: "regen", label: "🌧️ es regnet" }, { k: "heiss", label: "🥵 es ist heiß" }, { k: "muede", label: "😴 ich bin müde" }],
        out: {
          "zuhause|regen": ["Ich bleibe zu Hause, denn es regnet.", "I'm staying at home because it's raining."], "zuhause|heiss": ["Ich bleibe zu Hause, denn es ist zu heiß.", "I'm staying at home because it's too hot."], "zuhause|muede": ["Ich bleibe zu Hause, denn ich bin müde.", "I'm staying at home because I'm tired."],
          "see|regen": ["Wir fahren an den See? Nein, denn es regnet!", "Go to the lake? No, because it's raining!", "a funny combination!"], "see|heiss": ["Wir fahren an den See, denn es ist heiß.", "We're going to the lake because it's hot."], "see|muede": ["Wir fahren an den See, denn wir sind müde von der Arbeit.", "We're going to the lake because we're tired from work."],
          "schirm|regen": ["Nimm einen Regenschirm mit, denn es regnet.", "Take an umbrella because it's raining."], "schirm|heiss": ["Nimm einen Schirm mit, denn die Sonne ist sehr stark.", "Take an umbrella because the sun is very strong."], "schirm|muede": ["Nimm einen Regenschirm mit, denn … ich bin müde? 🤔", "Take an umbrella because … I'm tired?", "that reason doesn't really fit!"]
        }
      }
    },
    {
      id: "g-los-richtung",
      title: "[[-los]] (= without) · points of the compass: [[im Norden]], [[nach Süden]]",
      body: [
        "Noun + <b>-los</b> = without it: [[die Wolke]] → [[wolkenlos]] (cloudless), [[die Kosten]] → [[kostenlos]] (free of charge), [[die Arbeit]] → [[arbeitslos]] (unemployed), [[die Sprache]] → [[sprachlos]] (speechless), [[das Ende]] → [[endlos]] (endless), [[der Schlaf]] → [[schlaflos]].",
        "Compass points are masculine: [[der Norden]], [[der Süden]], [[der Osten]], [[der Westen]]. Where? [[im Norden]] · Where to? [[nach Norden]] · As an adjective: [[Norddeutschland]], [[Süddeutschland]], [[Ostdeutschland]], [[Westdeutschland]], [[die Nordsee]], [[die Ostsee]].",
        "Also: [[im Nordosten]], [[im Südwesten]] and [[in der Mitte]] (in the centre)."
      ],
      info: [
        { type: "merge", title: "🧩 Noun + -los = without", rows: [
          { a: "die Wolke(n)", b: "-los", r: "wolkenlos", ex: "Der Himmel ist wolkenlos.", en: "cloudless" },
          { a: "die Kosten", b: "-los", r: "kostenlos", ex: "Der Eintritt ist kostenlos.", en: "free of charge" },
          { a: "die Arbeit", b: "-s-los", r: "arbeitslos", ex: "Er ist seit einem Jahr arbeitslos.", en: "unemployed" },
          { a: "die Sprache", b: "-los", r: "sprachlos", ex: "Ich war sprachlos!", en: "speechless" },
          { a: "das Ende", b: "-los", r: "endlos", ex: "Der Regen war endlos.", en: "endless" }
        ] },
        { type: "card", style: "board", caption: "🧭 Weather in Germany tomorrow · tap a region", title: "WETTER · SAMSTAG", sub: "Deutschland", rows: [
          ["⬆️ Norden / Küste", "☁️💨 12–15 °C", "Im Norden und an der Küste ist es bewölkt und windig, zwölf bis fünfzehn Grad."],
          ["⬅️ Westen", "🌧️→🌤️ 17 °C", "Im Westen regnet es am Vormittag, am Nachmittag wird es freundlicher. Siebzehn Grad."],
          ["⏺️ Mitte", "☀️ 21 °C", "In der Mitte scheint die Sonne, einundzwanzig Grad."],
          ["➡️ Osten", "☀️ 22 °C", "Im Osten ist es sonnig und warm, zweiundzwanzig Grad."],
          ["⬇️ Süden / Alpen", "⛈️ 19 °C · ❄️ über 2000 m", "Im Süden gibt es am Abend Gewitter. In den Alpen kann es über zweitausend Metern schneien."]
        ], foot: "N ⬆️ · O ➡️ · S ⬇️ · W ⬅️ (O = Osten!)" }
      ],
      widget: {
        type: "sort", label: "Where is it? North, south, east or west of Germany?",
        cols: [{ k: "n", label: "⬆️ im Norden", color: "#2f6db5" }, { k: "s", label: "⬇️ im Süden", color: "#d0263d" }, { k: "o", label: "➡️ im Osten", color: "#e8a317" }, { k: "w", label: "⬅️ im Westen", color: "#1f8a4c" }],
        items: [{ t: "Hamburg", k: "n" }, { t: "München", k: "s" }, { t: "Dresden", k: "o" }, { t: "Köln", k: "w" }, { t: "die Nordsee", k: "n" }, { t: "die Alpen", k: "s" }, { t: "Leipzig", k: "o" }, { t: "Düsseldorf", k: "w" }]
      }
    }
  ],

  expressions: [
    { fn: "Über das Wetter sprechen", fnEn: "talking about the weather", icon: "🌦️", items: [
      ["Wie ist das Wetter (bei euch)?", "What's the weather like (where you are)?", "std", true],
      ["Die Sonne scheint. / Es regnet. / Es schneit.", "The sun's shining. / It's raining. / It's snowing.", "std", true],
      ["Es ist sonnig / bewölkt / windig.", "It's sunny / cloudy / windy.", "std", true],
      ["Es sind 25 Grad.", "It's 25 degrees.", "std", true],
      ["Morgen soll es regnen.", "It's supposed to rain tomorrow.", "std"]
    ] },
    { fn: "Reagieren", fnEn: "reacting", icon: "😩", items: [
      ["So ein Wetter!", "What weather!", "std", true],
      ["Was für ein schöner Tag!", "What a lovely day!", "std"],
      ["Du hast es gut!", "Lucky you!", "du"],
      ["Der Urlaub ist ins Wasser gefallen.", "The holiday was a washout.", "std"]
    ] },
    { fn: "Gründe angeben", fnEn: "giving reasons", icon: "❓", items: [
      ["Warum …? / Wieso …?", "Why …?", "std", true],
      ["…, denn es ist zu kalt.", "…, because it's too cold.", "std", true],
      ["Ich komme nicht, denn ich muss arbeiten.", "I'm not coming because I have to work.", "std"]
    ] },
    { fn: "Eine Postkarte schreiben", fnEn: "writing a postcard", icon: "📮", items: [
      ["Liebe … / Lieber … / Hallo …,", "Dear … / Hi …,", "du", true],
      ["Viele Grüße aus …!", "Greetings from …!", "std", true],
      ["Das Wetter ist super / schlecht.", "The weather is great / bad.", "std"],
      ["Bis bald! / Liebe Grüße, …", "See you soon! / Love, …", "du", true]
    ] }
  ],

  sounds: {
    intro: "Many weather words have a <b>long</b> vowel: [[der Regen]], [[der Schnee]], [[das Meer]]; others a <b>short</b> one: [[die Sonne]], [[der Sommer]], [[nass]]. And s before a vowel sounds like English z: [[sonnig]], [[der Süden]].",
    letters: [
      { l: "e · ee", name: "[eː] · Regen", tip: "Long e like ‘ay’ without the y-glide: [[der Regen]], [[der Schnee]], [[das Meer]], [[der Nebel]].", ex: ["der Regen", "der Schnee", "das Meer", "der Nebel"] },
      { l: "s (+ vowel)", name: "[z] · Sonne", tip: "Voiced, like English z: [[die Sonne]], [[sonnig]], [[der Süden]], [[der Sommer]].", ex: ["die Sonne", "sonnig", "der Süden", "der Sommer"] },
      { l: "-ig", name: "[ɪç] · windig", tip: "Final -ig sounds like ‘ich’ in standard German: [[windig]], [[sonnig]], [[neblig]] (in the south often ‘-ik’).", ex: ["windig", "sonnig", "neblig", "eisig"] }
    ],
    pairs: [
      { a: ["Es regnet.", "It's raining."], b: ["Es schneit.", "It's snowing."], note: "" },
      { a: ["im Osten", "in the east"], b: ["nach Osten", "eastwards"], note: "where / where to" },
      { a: ["die Wolke", "the cloud"], b: ["wolkenlos", "cloudless"], note: "-los" },
      { a: ["warm", "warm"], b: ["wärmer", "warmer"], note: "a / ä" },
      { a: ["das Meer", "the sea"], b: ["mehr", "more"], note: "same sound!" }
    ]
  },
  classify: {
    label: "👂 Gutes oder schlechtes Wetter?", q: "Listen: is it good weather or bad weather?",
    options: ["😎 gut", "😩 schlecht"],
    items: [{ say: "Die Sonne scheint und es sind zwanzig Grad.", a: 0 }, { say: "Es regnet schon den ganzen Tag.", a: 1 }, { say: "Der Himmel ist wolkenlos.", a: 0 }, { say: "Es ist kalt, nass und windig.", a: 1 }, { say: "Was für ein schöner Tag!", a: 0 }, { say: "So ein Wetter! Ein Gewitter!", a: 1 }, { say: "Es ist warm und sonnig.", a: 0 }, { say: "Es ist neblig und grau.", a: 1 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "In Leipzig scheint die Sonne.", ok: false, explain: "Es regnet seit drei Tagen." },
    { type: "mcq", tag: "Dialog 1", q: "Wie warm ist es in Tokio?", options: ["22 Grad", "8 Grad", "28 Grad"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Jonas kommt nicht mit, denn er muss arbeiten.", ok: true },
    { type: "mcq", tag: "Dialog 3", q: "Wie ist das Wetter im Osten?", options: ["sonnig, 22 Grad", "bewölkt und windig", "Gewitter"], answer: 0 },
    { type: "tf", tag: "Dialog 4", s: "Lisas Urlaub an der Nordsee war sonnig.", ok: false, explain: "Es hat jeden Tag geregnet." },
    { type: "mcq", tag: "Dialog 4", q: "Wann war das Wetter gut?", options: ["am letzten Tag", "am ersten Tag", "nie"], answer: 0 },
    { type: "tf", tag: "Dialog 5", s: "Es sind minus sechs Grad.", ok: true },
    { type: "fill", tag: "Wetter", sentence: "Heute ___ es den ganzen Tag.", options: ["regnet", "Regen", "regnen"], answer: 0 },
    { type: "fill", tag: "Wetter", sentence: "Die Sonne ___.", options: ["scheint", "schneit", "ist sonnig"], answer: 0 },
    { type: "fill", tag: "Wetter", sentence: "Es ___ fünfundzwanzig Grad.", options: ["sind", "ist", "hat"], answer: 0 },
    { type: "fill", tag: "Wetter", sentence: "Es ist ___. (der Wind)", options: ["windig", "windlich", "gewindet"], answer: 0 },
    { type: "fill", tag: "denn", sentence: "Ich gehe nicht schwimmen, denn das Wasser ___ zu kalt.", options: ["ist", "zu kalt ist", "sein"], answer: 0 },
    { type: "fill", tag: "denn", sentence: "Wir bleiben zu Hause, ___ es regnet.", options: ["denn", "dann", "aber"], answer: 0 },
    { type: "fill", tag: "Himmelsrichtungen", sentence: "Hamburg liegt ___ Norden.", options: ["im", "in", "am"], answer: 0 },
    { type: "fill", tag: "-los", sentence: "Der Eintritt kostet nichts. Er ist ___.", options: ["kostenlos", "kostlos", "unkosten"], answer: 0 },
    { type: "fill", tag: "-los", sentence: "Keine Wolke am Himmel: Er ist ___.", options: ["wolkenlos", "wolkig", "unwolkig"], answer: 0 },
    { type: "type", tag: "denn", q: "Join with denn: Ich trage eine Mütze. Es ist kalt.", answers: ["Ich trage eine Mütze, denn es ist kalt."] },
    { type: "type", tag: "Wetter", q: "Translate: It's snowing.", answers: ["Es schneit.", "Es schneit"] },
    { type: "reply", tag: "Wetter", prompt: "Wie ist das Wetter bei euch?", options: ["Toll! Es ist sonnig und warm.", "Es ist Wetter.", "Ich bin sonnig."], answer: 0 },
    { type: "reply", tag: "Gründe", prompt: "Warum kommst du nicht mit?", options: ["Ich komme nicht, denn ich bin müde.", "Ich komme nicht, denn ich müde bin.", "Denn ich bin müde, ich komme nicht."], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "Tomorrow it's supposed to rain in the north.", words: ["Morgen", "soll", "es", "im", "Norden", "regnen."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "We're going to the lake because it's hot.", words: ["Wir", "fahren", "an", "den", "See,", "denn", "es", "ist", "heiß."] },
    { type: "mcq", tag: "Wortschatz", q: "Was braucht man bei Regen?", options: ["einen Regenschirm", "eine Sonnenbrille", "einen Schlitten"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "Das Gegenteil von « nass » ist …", options: ["trocken", "kalt", "neblig"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What's the weather tomorrow?", say: "Morgen wird es kälter. Im ganzen Land gibt es Regen, in den Bergen auch Schnee.", options: ["colder, rain, snow in the mountains", "warmer and sunny", "foggy everywhere"], answer: 0 },
    { type: "listen", tag: "Hören", q: "How warm is it?", say: "Heute Nachmittag haben wir in Berlin achtundzwanzig Grad und viel Sonne.", options: ["28°", "18°", "38°"], answer: 0 }
  ],

  roleplays: [
    { title: "📞 Wie ist das Wetter?", brief: "Phone a friend who lives in another city. Compare the weather and make a plan.", memo: ["Wie ist das Wetter bei dir?", "Hier …", "…, denn …"], partner: "f8", you: "f2",
      turns: [
        { them: "Hallo! Wie ist das Wetter bei dir?", themEn: "Hi! What's the weather like where you are?", hint: "It's raining and it's only 10 degrees.", you: "Furchtbar! Es regnet und es sind nur zehn Grad.", youEn: "Terrible! It's raining and it's only ten degrees." },
        { them: "Oh! Bei uns scheint die Sonne. Es sind 24 Grad.", themEn: "Oh! Here the sun's shining. It's 24 degrees.", hint: "Say: lucky you!", you: "Du hast es gut!", youEn: "Lucky you!" },
        { them: "Was machst du heute?", themEn: "What are you doing today?", hint: "You're staying at home because it's raining.", you: "Ich bleibe zu Hause, denn es regnet.", youEn: "I'm staying home because it's raining." }
      ] },
    { title: "🏖️ Ausflug planen", brief: "Plan a trip for the weekend with a friend, depending on the weather forecast.", memo: ["Am Samstag soll es …", "…, denn …", "Lieber …"], partner: "m1", you: "m5",
      turns: [
        { them: "Fahren wir am Samstag an den See?", themEn: "Shall we go to the lake on Saturday?", hint: "On Saturday it's supposed to rain.", you: "Am Samstag soll es regnen.", youEn: "It's supposed to rain on Saturday." },
        { them: "Schade. Und am Sonntag?", themEn: "Pity. And on Sunday?", hint: "Sunday is better, because it's sunny and 26 degrees.", you: "Sonntag ist besser, denn es ist sonnig und es sind sechsundzwanzig Grad.", youEn: "Sunday is better, because it's sunny and 26 degrees." },
        { them: "Super! Dann am Sonntag.", themEn: "Great! Sunday then.", hint: "Agree and say you'll bring the picnic.", you: "Okay! Ich bringe das Picknick mit.", youEn: "OK! I'll bring the picnic." }
      ] }
  ],

  projekte: [
    { title: "Projekt · Grüße aus dem Urlaub", intro: "Write a holiday postcard from a place in D-A-CH and present a weather report for it.",
      steps: [["Vorbereitung", ["Choose a holiday place: Rügen, the Black Forest, Vienna, Zermatt, Lake Constance…", "Find out the typical weather in your chosen season."]], ["Durchführung", ["Write a postcard (40–50 words): where you are, the weather, what you do and why ([[denn]]).", "Prepare a 30-second TV weather report: [[Im Norden …, im Süden …]]"]], ["Präsentation", ["Read your postcard aloud; the others guess where you are.", "Present your weather report in front of a map."]]],
      phrases: ["Liebe … / Lieber …,", "Viele Grüße aus …!", "Das Wetter ist …", "…, denn …"],
      model: { type: "postcard", caption: "📮 Lisa's postcard from the North Sea · tap a line", place: "Sylt", pic: "🌊", stamp: "🇩🇪", to: ["Familie Neumann", "Gartenweg 5", "39114 Magdeburg"], lines: [
        ["Liebe Mama, lieber Papa,", "Dear Mum and Dad,"], ["viele Grüße von der Nordsee!", "greetings from the North Sea!"], ["Das Wetter ist leider schlecht: Es regnet jeden Tag und es ist sehr windig.", "Unfortunately the weather is bad: it rains every day and it's very windy."], ["Wir gehen oft ins Museum oder ins Schwimmbad, denn am Strand ist es zu kalt.", "We often go to the museum or the swimming pool, because it's too cold on the beach."], ["Aber das Essen ist super! Bis Samstag, eure Lisa", "But the food is great! See you Saturday, love Lisa"]
      ] } }
  ],
  pruefung: {
    skill: "Schreiben, Teil 2", title: "Goethe A1 writing part 2: a postcard or message about a trip",
    about: "A typical <b>Schreiben Teil 2</b> task: you're on holiday and write to a friend. Cover the three points (often: <b>where you are, weather, what you're doing</b>), about 30 words.",
    tips: ["Start: [[Liebe Mio,]] / [[Lieber Tim,]] · [[Hallo Tim,]]", "Give a reason with [[denn]] to show more language: [[Wir gehen nicht schwimmen, denn das Wasser ist kalt.]]", "End: [[Viele Grüße]] / [[Bis bald!]] + your name."],
    docs: [{ type: "card", style: "label", caption: "📝 The task", title: "AUFGABE", sub: "You are on holiday in the Alps. Write a card to your friend Tim.", rows: [["1", "Wo sind Sie?"], ["2", "Wie ist das Wetter?"], ["3", "Was machen Sie?"]], foot: "about 30 words" }],
    items: [
      { type: "mcq", q: "Point 1:", options: ["Ich bin in Österreich, in den Bergen.", "Ich bin nach Österreich in den Bergen.", "Ich war Österreich."], answer: 0 },
      { type: "mcq", q: "Point 2:", options: ["Es schneit und es ist kalt, minus fünf Grad.", "Es ist Schnee und kalt Grad.", "Das Wetter schneit."], answer: 0 },
      { type: "mcq", q: "Point 3:", options: ["Ich fahre jeden Tag Ski, denn der Schnee ist super.", "Ich fahre Ski, denn der Schnee super ist.", "Ski fahren ich jeden Tag."], answer: 0 },
      { type: "mcq", q: "Closing:", options: ["Viele Grüße, Amaka", "Mit freundlichen Grüßen, Frau Okafor", "Tschüs Grüße"], answer: 0 }
    ]
  },
  spiel: {
    title: "Wetter-Bingo · which weather word?",
    intro: "Choose the word that fits.",
    items: [
      { type: "mcq", q: "☀️ Die Sonne …", options: ["scheint", "regnet", "schneit"], answer: 0 },
      { type: "mcq", q: "🌨️ Es …", options: ["schneit", "scheint", "sonnt"], answer: 0 },
      { type: "mcq", q: "💨 Es ist …", options: ["windig", "wolkig", "neblig"], answer: 0 },
      { type: "mcq", q: "🔵 No clouds at all: Der Himmel ist …", options: ["wolkenlos", "bewölkt", "neblig"], answer: 0 },
      { type: "mcq", q: "⛈️ Es gibt ein …", options: ["Gewitter", "Regen", "Schnee"], answer: 0 },
      { type: "mcq", q: "🥶 −15 °C: Es ist …", options: ["eiskalt", "kühl", "warm"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "bars", title: "📊 Average July temperatures (max., approx.)", unit: " °C", items: [
      { fr: "Hamburg", en: "north", v: 22, pic: "⬆️", c: "#2f6db5" }, { fr: "Berlin", en: "east", v: 24, pic: "➡️", c: "#e8a317" }, { fr: "Köln", en: "west", v: 24, pic: "⬅️", c: "#1f8a4c" },
      { fr: "München", en: "south", v: 24, pic: "⬇️", c: "#d0263d" }, { fr: "Wien", en: "Austria", v: 26, pic: "🇦🇹", c: "#a3407e" }, { fr: "Zugspitze", en: "Germany's highest mountain", v: 5, pic: "🏔️", c: "#3a6fd8" }
    ], source: "Rounded long-term averages; recent summers have often been hotter.", note: "Read: [[Im Juli sind es in Wien ungefähr sechsundzwanzig Grad.]]" }
  ],
  culture: [
    { icon: "🌦️", kind: "Landeskunde", t: "Das deutsche Wetter", d: "Germany has a moderate climate: mild summers, cool winters, and rain possible in every season. The north is windier and cooler; the south and east have hotter summers and colder winters. Summers have become noticeably hotter in recent years." },
    { icon: "🌧️", kind: "Landeskunde", t: "Es gibt kein schlechtes Wetter …", d: "A favourite German saying: <i>‘There's no bad weather, only the wrong clothes.’</i> Germans go walking in all weather with good rain jackets and boots, and kindergartens go outside every day." },
    { icon: "📺", kind: "Übrigens", t: "Der Wetterbericht", d: "The TV weather forecast after the evening news (<b>Tagesschau</b>, 8 p.m.) is a ritual in many households. Germans also love weather apps and talking about the weather: a perfect small-talk topic!" },
    { icon: "🏔️", kind: "D-A-CH", t: "Föhn", d: "In the Alps (Bavaria, Austria, Switzerland), a warm, dry wind called <b>Föhn</b> sometimes brings sudden warm weather and crystal-clear views, and, people say, headaches! (A hair dryer is also called <b>der Föhn</b>.)" },
    { icon: "🙃", kind: "Klischee?", t: "« It always rains in Germany. »", d: "Germany gets less rain than you might think, less than many parts of the UK. Parts of the east, like around Leipzig and Magdeburg, are among the driest regions." }
  ],
  tips: [
    { icon: "🌧️", t: "es regnet / es schneit", d: "Weather verbs always have [[es]] as the subject." },
    { icon: "❓", t: "denn = no change", d: "After [[denn]], the sentence is normal: [[…, denn es <b>ist</b> kalt.]]" },
    { icon: "🧭", t: "O = Osten", d: "On German maps, east is <b>O</b> (Osten), not E!" }
  ],
  mistakes: [
    ["Es ist Regen.", "Es regnet.", "weather verb"],
    ["Die Sonne ist sonnig.", "Die Sonne scheint.", "scheinen"],
    ["Es ist 20 Grad.", "Es sind 20 Grad.", "plural: sind"],
    ["…, denn es kalt ist.", "…, denn es ist kalt.", "verb in position 2"],
    ["Denn es regnet, bleibe ich zu Hause.", "Ich bleibe zu Hause, denn es regnet.", "denn never at the start"],
    ["in Norden", "im Norden", "der Norden → im"],
    ["Ich fahre zum Süden.", "Ich fahre nach Süden. / in den Süden.", "direction"],
    ["Der Eintritt ist kostlos.", "Der Eintritt ist kostenlos.", "die Kosten → kostenlos"]
  ]
});
