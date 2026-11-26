// Lektion 21 · Hier darf man nicht parken! (Menschen A1, Modul 7, book pp. 115–118: Regeln)
// Topic: rules in traffic, at home, at work and for the environment · giving your opinion · a newspaper column
// Grammar: the modal verbs dürfen and müssen · man + modal verb
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l21", rubrique: 7, num: 21,
  title: "You can't park here!",
  titleFr: "Hier darf man nicht parken!",
  pages: "Book pp. 115–118 · Regeln",
  opener: { fr: "Entschuldigung, hier dürfen Sie nicht parken! — Oh! Wo muss ich denn parken? — Da vorne ist ein Parkhaus.", en: "Excuse me, you can't park here! — Oh! Where do I have to park, then? — There's a multi-storey car park just ahead." },
  hero: { scene: "route", people: { "Polizistin": "f7", "Emre": "m3" } },
  situations: [
    ["🚦", "Im Verkehr", "traffic: [[Bei Rot muss man stehen.]] · [[Hier darf man nicht parken.]] · [[Man muss einen Helm tragen.]]"],
    ["♻️", "Umwelt", "the environment: [[Man muss den Müll trennen.]] · [[Man darf keine Flaschen in den Restmüll werfen.]]"],
    ["🏢", "Hausordnung", "house rules: [[Nach 22 Uhr muss man leise sein.]] · [[Rauchen ist verboten.]]"],
    ["💬", "Meinung sagen", "your opinion: [[Ich finde, …]] · [[Ich glaube, …]] · [[Das finde ich richtig / falsch.]]"],
    ["🧩", "dürfen / müssen", "[[ich darf]], [[du darfst]] · [[ich muss]], [[du musst]] + infinitive at the end"]
  ],
  goals: [
    "Talk about rules in traffic, at home, at work and in public places",
    "Use [[dürfen]] (may / be allowed) and [[nicht dürfen]] (must not): [[Hier darf man rauchen.]] · [[Hier darf man nicht rauchen.]]",
    "Use [[müssen]] (must / have to) and [[nicht müssen]] (don't have to): [[Ich muss arbeiten.]] · [[Du musst nicht kommen.]]",
    "Make general rules with [[man]]: [[Man darf …]] · [[Man muss …]]",
    "Understand signs: [[verboten]], [[erlaubt]], [[Pflicht]], [[Bitte nicht …!]]",
    "Give and justify your opinion: [[Ich finde die Regel gut / blöd, …]] · [[Das stimmt (nicht).]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "rules and signs · permission and prohibition · giving opinions"],
    ["🧩", "Grammatik", "Modalverben dürfen und müssen · man · nicht dürfen ≠ nicht müssen"],
    ["🗂️", "Wortschatz", "traffic · environment · rules · opinion words"],
    ["🔊", "Aussprache", "ü vs u in müssen / muss · the short u"],
    ["⭐", "The phrase to learn first", "[[Hier darf man nicht parken. — Oh! Wo muss ich denn parken?]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "You can't park here", titleFr: "In der Stadt · Hier dürfen Sie nicht parken!",
      note: "Emre borrows his father's car and parks in the wrong place. Listen to [[dürfen]] and [[müssen]] in a polite conflict.",
      scene: "route", people: { "Polizistin": "f7", "Emre": "m3" },
      lines: [
        ["Polizistin", "Guten Tag! Ist das Ihr Auto? Hier dürfen Sie nicht parken.", "Hello! Is this your car? You can't park here."],
        ["Emre", "Oh, Entschuldigung! Ich muss nur schnell ein Paket abholen. Zwei Minuten!", "Oh, sorry! I just have to pick up a parcel quickly. Two minutes!"],
        ["Polizistin", "Das ist eine Feuerwehrzufahrt. Hier darf man nie parken, auch nicht zwei Minuten.", "This is a fire brigade access. You can never park here, not even for two minutes."],
        ["Emre", "Verstehe. Wo darf ich denn parken?", "I see. Where am I allowed to park, then?"],
        ["Polizistin", "Da vorne ist ein Parkhaus. Diesmal müssen Sie nichts bezahlen, aber fahren Sie bitte sofort weg.", "There's a car park just ahead. This time you don't have to pay anything, but please drive away immediately."],
        ["Emre", "Vielen Dank! Ich fahre sofort.", "Thank you very much! I'm going right away."]
      ],
      glossary: [["parken", "to park"], ["Hier dürfen Sie nicht …", "You're not allowed to … here"], ["Ich muss …", "I have to …"], ["die Feuerwehrzufahrt", "the fire brigade access"], ["das Parkhaus", "the multi-storey car park"], ["bezahlen", "to pay"]]
    },
    {
      id: "d2", n: 2, title: "Red means stop", titleFr: "An der Ampel · Bei Rot musst du stehen!",
      note: "Yuki walks Selin home from school. Listen to rules for children with [[du]]: [[Du musst …]] · [[Du darfst nicht …]]",
      scene: "rue", people: { "Selin": "k2", "Yuki": "f2" },
      lines: [
        ["Selin", "Komm, schnell! Es kommt kein Auto!", "Come on, quick! There's no car coming!"],
        ["Yuki", "Stopp, Selin! Die Ampel ist rot. Bei Rot musst du stehen.", "Stop, Selin! The light is red. On red you have to stand still."],
        ["Selin", "Aber die Straße ist leer!", "But the street is empty!"],
        ["Yuki", "Egal. Du darfst nicht bei Rot gehen. Da sind auch kleine Kinder, sie sehen uns.", "Doesn't matter. You mustn't cross on red. There are little children over there, they're watching us."],
        ["Selin", "Okay. Bei Rot stehen, bei Grün gehen. Das habe ich in der Schule gelernt.", "OK. Stand on red, go on green. I learned that at school."],
        ["Yuki", "Genau! So, jetzt ist es grün. Jetzt dürfen wir gehen.", "Exactly! There, now it's green. Now we can go."]
      ],
      glossary: [["die Ampel", "the traffic light"], ["Bei Rot musst du stehen.", "On red you have to stop."], ["leer", "empty"], ["Egal.", "Doesn't matter."], ["Du darfst nicht …", "You mustn't …"], ["Jetzt dürfen wir gehen.", "Now we're allowed to go."]]
    },
    {
      id: "d3", n: 3, title: "The house rules", titleFr: "Im Treppenhaus · Die Hausordnung",
      note: "Amaka meets the caretaker Herr Bauer after her party. Listen to house rules and to [[muss nicht]] (= don't have to).",
      scene: "maison", people: { "Herr Bauer": "m4", "Amaka": "f4" },
      lines: [
        ["Herr Bauer", "Frau Okafor, gestern Nacht war es sehr laut bei Ihnen. Nach zweiundzwanzig Uhr muss man im Haus leise sein.", "Ms Okafor, it was very loud at your place last night. After ten p.m. you have to be quiet in the building."],
        ["Amaka", "Oh, das tut mir leid. Das war meine Einweihungsparty. Ich wusste das nicht.", "Oh, I'm sorry. That was my housewarming party. I didn't know."],
        ["Herr Bauer", "Steht alles in der Hausordnung. Und die Fahrräder dürfen nicht im Flur stehen. Sie müssen in den Keller.", "It's all in the house rules. And the bikes can't stay in the hallway. They have to go in the cellar."],
        ["Amaka", "Muss ich auch das Treppenhaus putzen?", "Do I have to clean the stairwell too?"],
        ["Herr Bauer", "Nein, das müssen Sie nicht. Das macht eine Firma. Aber Sie müssen den Müll trennen!", "No, you don't have to. A company does that. But you do have to sort your rubbish!"],
        ["Amaka", "Natürlich. Und nächstes Mal lade ich Sie zur Party ein!", "Of course. And next time I'll invite you to the party!"]
      ],
      glossary: [["leise ↔ laut", "quiet ↔ loud"], ["die Hausordnung", "the house rules"], ["Das müssen Sie nicht.", "You don't have to."], ["das Treppenhaus", "the stairwell"], ["den Müll trennen", "to sort the rubbish"], ["einladen", "to invite"]]
    },
    {
      id: "d4", n: 4, title: "What do you think?", titleFr: "Im Kurs · Was meinen Sie?",
      note: "Frau Lorenz reads a newspaper column about a city rule. Listen to giving opinions: [[Ich finde, …]] · [[Ich glaube, …]] · [[Das stimmt nicht.]]",
      scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Tomás": "m1", "Lisa": "f1", "Emre": "m3" },
      lines: [
        ["Frau Lorenz", "In der Zeitung steht: Im Stadtzentrum dürfen bald keine Autos mehr fahren. Was meinen Sie?", "It says in the paper: soon no cars will be allowed in the city centre. What do you think?"],
        ["Lisa", "Ich finde das super! Dann ist die Luft besser und es ist ruhiger.", "I think that's great! Then the air is better and it's quieter."],
        ["Emre", "Ich finde das nicht gut. Mein Vater hat einen Laden im Zentrum. Die Kunden müssen doch parken können!", "I don't think that's good. My father has a shop in the centre. The customers need to be able to park!"],
        ["Tomás", "Ich glaube, man muss gute Busse und Bahnen haben. Dann braucht man kein Auto.", "I think you need good buses and trains. Then you don't need a car."],
        ["Emre", "Das stimmt, aber für ältere Menschen ist das schwer.", "That's true, but for older people it's difficult."],
        ["Frau Lorenz", "Sehr gut, eine richtige Diskussion! Schreiben Sie bis Freitag Ihre Meinung in einem kurzen Text.", "Very good, a real discussion! Write your opinion in a short text by Friday."]
      ],
      glossary: [["In der Zeitung steht …", "It says in the newspaper …"], ["Was meinen Sie?", "What do you think?"], ["Ich finde, …", "I think …"], ["die Luft", "the air"], ["der Kunde / die Kundin", "the customer"], ["Das stimmt.", "That's true."]]
    },
    {
      id: "d5", n: 5, title: "First day at work", titleFr: "In der Firma · Was darf ich, was muss ich?",
      note: "Amaka's friend Chidi starts a new job. His colleague Jonas explains the rules. Listen to [[dürfen]], [[müssen]] and [[man]].",
      scene: "bureau", people: { "Jonas": "m5", "Chidi": "m7" },
      lines: [
        ["Chidi", "Darf ich dich etwas fragen? Wann muss ich morgens hier sein?", "May I ask you something? When do I have to be here in the mornings?"],
        ["Jonas", "Wir haben Gleitzeit. Du musst nicht um acht kommen. Aber von zehn bis drei musst du da sein.", "We have flexitime. You don't have to come at eight. But you have to be here from ten to three."],
        ["Chidi", "Und darf ich auch von zu Hause arbeiten?", "And am I allowed to work from home too?"],
        ["Jonas", "Ja, zwei Tage pro Woche darfst du im Homeoffice arbeiten.", "Yes, you can work from home two days a week."],
        ["Chidi", "Super. Und kann man hier irgendwo rauchen?", "Great. And can you smoke anywhere here?"],
        ["Jonas", "Im Gebäude darf man nicht rauchen. Nur draußen im Hof. Aber du rauchst doch nicht, oder?", "You can't smoke in the building. Only outside in the courtyard. But you don't smoke, do you?"],
        ["Chidi", "Nein! Ich will nur alle Regeln kennen.", "No! I just want to know all the rules."]
      ],
      glossary: [["Darf ich …?", "May I …?"], ["die Gleitzeit", "flexitime"], ["Du musst nicht …", "You don't have to …"], ["das Homeoffice", "working from home"], ["das Gebäude", "the building"], ["draußen", "outside"]]
    }
  ],

  vocab: [
    { t: "die Regel", pl: "die Regeln", g: "f", en: "the rule", pic: "📜", cat: "Regeln" },
    { t: "das Verbot", pl: "die Verbote", g: "n", en: "the ban", pic: "🚫", cat: "Regeln" },
    { t: "verboten", en: "forbidden", pic: "⛔", cat: "Regeln", note: "[[Rauchen verboten!]]" },
    { t: "erlaubt", en: "allowed", pic: "✅", cat: "Regeln" },
    { t: "die Pflicht", pl: "die Pflichten", g: "f", en: "the obligation", pic: "☑️", cat: "Regeln", note: "[[Helmpflicht]] = helmet compulsory" },
    { t: "die Hausordnung", pl: "die Hausordnungen", g: "f", en: "the house rules", pic: "🏢", cat: "Regeln" },
    { t: "das Schild", pl: "die Schilder", g: "n", en: "the sign", pic: "🪧", cat: "Regeln" },
    { t: "die Strafe", pl: "die Strafen", g: "f", en: "the fine, punishment", pic: "💶", cat: "Regeln" },
    { t: "der Verkehr", g: "m", en: "the traffic", pic: "🚗", cat: "Verkehr" },
    { t: "die Ampel", pl: "die Ampeln", g: "f", en: "the traffic light", pic: "🚦", cat: "Verkehr" },
    { t: "der Fußgänger", pl: "die Fußgänger", g: "m", en: "the pedestrian", pic: "🚶", cat: "Verkehr", note: "[[die Fußgängerzone]]" },
    { t: "der Radfahrer", pl: "die Radfahrer", g: "m", en: "the cyclist", pic: "🚴", cat: "Verkehr" },
    { t: "der Helm", pl: "die Helme", g: "m", en: "the helmet", pic: "⛑️", cat: "Verkehr" },
    { t: "der Parkplatz", pl: "die Parkplätze", g: "m", en: "the parking space", pic: "🅿️", cat: "Verkehr" },
    { t: "das Parkhaus", pl: "die Parkhäuser", g: "n", en: "the multi-storey car park", pic: "🏬", cat: "Verkehr" },
    { t: "die Geschwindigkeit", pl: "die Geschwindigkeiten", g: "f", en: "the speed", pic: "🏎️", cat: "Verkehr" },
    { t: "die Polizei", g: "f", en: "the police", pic: "👮", cat: "Verkehr" },
    { t: "die Umwelt", g: "f", en: "the environment", pic: "🌍", cat: "Umwelt" },
    { t: "der Müll", g: "m", en: "the rubbish", pic: "🗑️", cat: "Umwelt", note: "[[den Müll trennen]]" },
    { t: "die Flasche", pl: "die Flaschen", g: "f", en: "the bottle", pic: "🍾", cat: "Umwelt" },
    { t: "das Pfand", g: "n", en: "the deposit (bottles)", pic: "🔄", cat: "Umwelt" },
    { t: "die Luft", g: "f", en: "the air", pic: "💨", cat: "Umwelt" },
    { t: "die Energie", g: "f", en: "energy", pic: "⚡", cat: "Umwelt", note: "[[Energie sparen]]" },
    { t: "dürfen", en: "may, be allowed to", pic: "✅", cat: "Verben", note: "[[ich darf]], [[du darfst]], [[er darf]]" },
    { t: "müssen", en: "must, have to", pic: "❗", cat: "Verben", note: "[[ich muss]], [[du musst]], [[er muss]]" },
    { t: "parken", en: "to park", pic: "🅿️", cat: "Verben" },
    { t: "rauchen", en: "to smoke", pic: "🚬", cat: "Verben" },
    { t: "trennen", en: "to separate, sort", pic: "♻️", cat: "Verben" },
    { t: "werfen", en: "to throw", pic: "🤾", cat: "Verben", note: "[[du wirfst]] (e → i)" },
    { t: "sparen", en: "to save", pic: "🐷", cat: "Verben" },
    { t: "meinen", en: "to think, mean", pic: "💭", cat: "Meinung", note: "[[Was meinst du?]]" },
    { t: "glauben", en: "to believe, think", pic: "🤔", cat: "Meinung", note: "[[Ich glaube, …]]" },
    { t: "die Meinung", pl: "die Meinungen", g: "f", en: "the opinion", pic: "🗣️", cat: "Meinung", note: "[[meiner Meinung nach]]" },
    { t: "richtig", en: "right, correct", pic: "👍", cat: "Meinung", note: "↔ [[falsch]]" },
    { t: "blöd", en: "stupid", pic: "🙄", cat: "Meinung" },
    { t: "leise", en: "quiet", pic: "🤫", cat: "Meinung", note: "↔ [[laut]]" },
    { t: "Das stimmt.", en: "That's true.", pic: "✔️", cat: "Meinung", note: "↔ [[Das stimmt nicht.]]" }
  ],

  grammar: [
    {
      id: "g-duerfen-muessen",
      title: "[[dürfen]] and [[müssen]]: [[Hier darf man parken.]] · [[Man muss bezahlen.]]",
      body: [
        "[[dürfen]] = may, be allowed to (permission): [[Darf ich hier rauchen?]] · [[Kinder dürfen nicht allein über die Straße gehen.]]",
        "[[müssen]] = must, have to (obligation, necessity): [[Ich muss jetzt gehen.]] · [[Man muss den Müll trennen.]]",
        "Like all modal verbs: vowel change in the singular, no ending in [[ich]] / [[er]], infinitive at the end: [[Du <b>darfst</b> bei Rot nicht <b>gehen</b>.]] With [[man]] (one, people in general) the verb is the er-form: [[Man darf …]] · [[Man muss …]]"
      ],
      info: [
        { type: "conj", title: "✅ dürfen · ❗ müssen · tap a form · quiz me", verbs: [
          { inf: "dürfen", en: "may, be allowed to", forms: ["ich |darf", "du |darfst", "er |darf", "wir |dürfen", "ihr |dürft", "sie |dürfen"] },
          { inf: "müssen", en: "must, have to", forms: ["ich |muss", "du |musst", "er |muss", "wir |müssen", "ihr |müsst", "sie |müssen"] }
        ], note: "All six modal verbs now: [[können]], [[möchte]], [[wollen]], [[sollen]], [[dürfen]], [[müssen]]: ich / er always the same, no -t." },
        { type: "signs", title: "🪧 Signs · tap to hear the rule", items: [
          { pic: "🅿️", type: "no", fr: "Hier darf man nicht parken.", en: "No parking here." }, { pic: "🚬", type: "no", fr: "Hier darf man nicht rauchen.", en: "No smoking here." },
          { pic: "🐕", type: "no", fr: "Hunde dürfen hier nicht rein.", en: "No dogs allowed." }, { pic: "📱", type: "no", fr: "Man darf hier nicht telefonieren.", en: "No phone calls here." },
          { pic: "⛑️", type: "ok", fr: "Hier muss man einen Helm tragen.", en: "Helmets must be worn here." }, { pic: "😷", type: "ok", fr: "Hier muss man eine Maske tragen.", en: "Masks must be worn here." },
          { pic: "🚲", type: "ok", fr: "Hier dürfen Radfahrer fahren.", en: "Cyclists allowed here." }, { pic: "🚶", type: "ok", fr: "Hier müssen Fußgänger gehen.", en: "Pedestrians must walk here." }
        ], note: "Red circle with a bar = <b>Verbot</b> → [[nicht dürfen]]. Blue circle = <b>Gebot / Pflicht</b> → [[müssen]] (or permission → [[dürfen]])." }
      ],
      widget: {
        type: "combo", label: "Rules with man · pick a place and a rule",
        rows: [{ k: "bib", label: "📚 in der Bibliothek" }, { k: "zug", label: "🚆 im Zug" }, { k: "park", label: "🌳 im Park" }],
        cols: [{ k: "laut", label: "🔊 laut sprechen" }, { k: "essen", label: "🍕 essen" }, { k: "ticket", label: "🎫 ein Ticket haben" }],
        out: {
          "bib|laut": ["In der Bibliothek darf man nicht laut sprechen.", "You mustn't talk loudly in the library."], "bib|essen": ["In der Bibliothek darf man nicht essen.", "You mustn't eat in the library."], "bib|ticket": ["Man muss einen Bibliotheksausweis haben.", "You must have a library card."],
          "zug|laut": ["Im Ruhebereich darf man nicht laut sprechen.", "In the quiet zone you mustn't talk loudly."], "zug|essen": ["Im Zug darf man essen.", "You can eat on the train."], "zug|ticket": ["Im Zug muss man ein Ticket haben.", "On the train you must have a ticket."],
          "park|laut": ["Im Park darf man laut sein, aber nicht nachts.", "You can be loud in the park, but not at night."], "park|essen": ["Im Park darf man picknicken.", "You can have a picnic in the park."], "park|ticket": ["Im Park muss man kein Ticket haben.", "You don't need a ticket in the park.", "kein … müssen = don't have to"]
        }
      }
    },
    {
      id: "g-nicht",
      title: "Careful! [[nicht dürfen]] (mustn't) ≠ [[nicht müssen]] (don't have to)",
      body: [
        "[[nicht dürfen]] = it's <b>forbidden</b>: [[Du darfst hier nicht rauchen.]] (= You <b>mustn't</b> smoke here.)",
        "[[nicht müssen]] = it's <b>not necessary</b>: [[Du musst morgen nicht kommen.]] (= You <b>don't have to</b> come tomorrow, but you can.) Also [[kein … müssen]]: [[Man muss kein Ticket kaufen.]]",
        "This is the classic trap for English speakers, because English ‘must not’ looks like [[muss nicht]] but means [[darf nicht]]!"
      ],
      info: [
        { type: "scale", title: "🌡️ From forbidden to compulsory", colors: ["#d0263d", "#2f6db5"], items: [
          { v: 4, fr: "Man darf nicht parken.", en: "Parking is forbidden.", pic: "⛔" }, { v: 30, fr: "Man muss nicht parken.", en: "You don't have to park.", pic: "🤷" },
          { v: 55, fr: "Man darf parken.", en: "Parking is allowed.", pic: "✅" }, { v: 82, fr: "Man soll hier parken.", en: "You're supposed to park here.", pic: "☝️" }, { v: 97, fr: "Man muss hier parken.", en: "You have to park here.", pic: "❗" }
        ], ends: ["verboten", "Pflicht"] },
        { type: "compare", title: "⚠️ The English trap", cols: [
          { head: "darf nicht", en: "= must not (forbidden)", color: "#d0263d", pic: "⛔", lines: [["Du darfst nicht bei Rot gehen.", "You mustn't cross on red."], ["Kinder dürfen keinen Alkohol trinken.", "Children mustn't drink alcohol."]] },
          { head: "muss nicht", en: "= don't have to", color: "#1f8a4c", pic: "🤷", lines: [["Du musst nicht um acht kommen.", "You don't have to come at eight."], ["Sie müssen das Treppenhaus nicht putzen.", "You don't have to clean the stairs."]] }
        ] }
      ],
      widget: {
        type: "sort", label: "Forbidden (darf nicht) or not necessary (muss nicht)?",
        cols: [{ k: "d", label: "⛔ darf nicht", color: "#d0263d" }, { k: "m", label: "🤷 muss nicht", color: "#1f8a4c" }],
        items: [{ t: "Im Kino ___ man nicht telefonieren.", k: "d" }, { t: "Am Sonntag ___ ich nicht arbeiten. Super!", k: "m" }, { t: "Bei Rot ___ man nicht gehen.", k: "d" }, { t: "Das Museum ist gratis. Man ___ nicht bezahlen.", k: "m" }, { t: "Kinder ___ nicht Auto fahren.", k: "d" }, { t: "Du ___ nicht kommen, aber du kannst.", k: "m" }]
      }
    },
    {
      id: "g-meinung",
      title: "Giving your opinion: [[Ich finde, …]] · [[Ich glaube, …]] · [[Meiner Meinung nach …]]",
      body: [
        "[[Ich finde / glaube / meine, …]] + comma + a normal sentence (verb in position 2): [[Ich finde, die Regel ist gut.]] · [[Ich glaube, man braucht mehr Radwege.]]",
        "Short opinions: [[Das finde ich gut / richtig / blöd / falsch.]] · [[Ich finde das super!]] [[Meiner Meinung nach]] counts as position 1: [[Meiner Meinung nach ist das falsch.]]",
        "Agree and disagree: [[Das stimmt.]] · [[Da hast du recht.]] · [[Genau!]] / [[Das stimmt nicht.]] · [[Das sehe ich anders.]] · [[Ja, aber …]] Ask: [[Was meinst du?]] · [[Wie findest du das?]]"
      ],
      info: [
        { type: "flow", title: "🗺️ Conversation map · a discussion", lanes: ["Lisa", "Emre"], av: ["f1", "m3"], steps: [
          { s: 0, fr: "Ich finde, im Zentrum sollen keine Autos fahren.", en: "I think no cars should drive in the centre." },
          { s: 1, fr: "Das sehe ich anders. Die Geschäfte brauchen Kunden.", en: "I see it differently. The shops need customers." },
          { s: 0, fr: "Ja, aber die Kunden können mit dem Bus kommen.", en: "Yes, but customers can come by bus." },
          { s: 1, fr: "Da hast du recht. Aber man muss mehr Busse haben.", en: "You're right there. But you need more buses.", alt: ["Das stimmt nicht.", "Genau!"] },
          { s: 0, fr: "Genau! Das finde ich auch.", en: "Exactly! I think so too." }
        ] },
        { type: "scale", title: "👍 Agree ↔ disagree", colors: ["#1f8a4c", "#d0263d"], items: [
          { v: 4, fr: "Genau! Das finde ich auch.", en: "Exactly! I think so too.", pic: "🙌" }, { v: 28, fr: "Da hast du recht.", en: "You're right.", pic: "👍" },
          { v: 52, fr: "Ja, aber …", en: "Yes, but …", pic: "🤔" }, { v: 76, fr: "Das sehe ich anders.", en: "I see it differently.", pic: "🙅" }, { v: 96, fr: "Das stimmt nicht!", en: "That's not true!", pic: "👎" }
        ], ends: ["zustimmen", "widersprechen"] }
      ],
      widget: {
        type: "combo", label: "Your opinion on a rule · pick a rule and an opinion",
        rows: [{ k: "auto", label: "🚗 keine Autos im Zentrum" }, { k: "helm", label: "⛑️ Helmpflicht für Radfahrer" }, { k: "laut", label: "🤫 ab 22 Uhr leise sein" }],
        cols: [{ k: "gut", label: "👍 gut" }, { k: "schlecht", label: "👎 nicht gut" }, { k: "aber", label: "🤔 ja, aber …" }],
        out: {
          "auto|gut": ["Ich finde, das ist eine gute Regel. Die Luft ist dann besser.", "I think it's a good rule. The air is better then."], "auto|schlecht": ["Ich finde das nicht gut. Viele Menschen brauchen ein Auto.", "I don't think it's good. Many people need a car."], "auto|aber": ["Ja, aber man muss dann mehr Busse haben.", "Yes, but then you need more buses."],
          "helm|gut": ["Ich glaube, ein Helm ist wichtig. Er schützt den Kopf.", "I think a helmet is important. It protects your head."], "helm|schlecht": ["Meiner Meinung nach muss das jeder selbst entscheiden.", "In my opinion everyone should decide for themselves.", "Meiner Meinung nach + verb!"], "helm|aber": ["Ja, aber für Kinder finde ich das richtig.", "Yes, but for children I think it's right."],
          "laut|gut": ["Das finde ich richtig. Die Nachbarn müssen schlafen.", "I think that's right. The neighbours have to sleep."], "laut|schlecht": ["Das finde ich blöd. Am Wochenende will man auch feiern!", "I think that's stupid. At the weekend you want to party too!"], "laut|aber": ["Ja, aber am Samstag darf es auch mal später sein.", "Yes, but on Saturdays it can be later sometimes."]
        }
      }
    }
  ],

  expressions: [
    { fn: "Über Regeln sprechen", fnEn: "talking about rules", icon: "📜", items: [
      ["Hier darf man (nicht) …", "You can('t) … here.", "std", true],
      ["Man muss …", "You have to …", "std", true],
      ["Darf ich hier …?", "May I … here?", "std", true],
      ["Das ist verboten / erlaubt.", "That's forbidden / allowed.", "std"],
      ["Das müssen Sie nicht.", "You don't have to.", "sie"]
    ] },
    { fn: "Die Meinung sagen", fnEn: "giving your opinion", icon: "💬", items: [
      ["Ich finde / glaube / meine, …", "I think / believe …", "std", true],
      ["Meiner Meinung nach ist das …", "In my opinion that's …", "std"],
      ["Das finde ich gut / richtig / blöd.", "I think that's good / right / stupid.", "std", true],
      ["Was meinst du? / Was meinen Sie?", "What do you think?", "std", true]
    ] },
    { fn: "Zustimmen und widersprechen", fnEn: "agreeing and disagreeing", icon: "⚖️", items: [
      ["Das stimmt. / Da hast du recht.", "That's true. / You're right.", "std", true],
      ["Genau! Das finde ich auch.", "Exactly! I think so too.", "std"],
      ["Ja, aber …", "Yes, but …", "std", true],
      ["Das sehe ich anders. / Das stimmt nicht.", "I see it differently. / That's not true.", "std", true]
    ] }
  ],

  sounds: {
    intro: "[[müssen]] has <b>ü</b> (rounded lips!) in the infinitive and plural, but <b>u</b> in the singular: [[ich muss]], [[du musst]] → [[wir müssen]]. Same pattern for [[dürfen]]: [[ich darf]] → [[wir dürfen]].",
    letters: [
      { l: "ü (short)", name: "[ʏ] · müssen", tip: "Say ‘i’ (as in ‘bit’) with rounded lips: [[müssen]], [[ihr müsst]], [[dürfen]], [[ihr dürft]].", ex: ["müssen", "ihr müsst", "dürfen", "ihr dürft"] },
      { l: "u (short)", name: "[ʊ] · muss", tip: "Short u as in ‘put’: [[ich muss]], [[du musst]], [[die Luft]].", ex: ["ich muss", "du musst", "die Luft", "der Bus"] },
      { l: "a / ü", name: "darf / dürfen", tip: "Singular a, plural ü: [[ich darf]] · [[wir dürfen]].", ex: ["ich darf", "du darfst", "wir dürfen", "sie dürfen"] }
    ],
    pairs: [
      { a: ["ich muss", "I must"], b: ["wir müssen", "we must"], note: "u / ü" },
      { a: ["Du darfst nicht gehen.", "You mustn't go."], b: ["Du musst nicht gehen.", "You don't have to go."], note: "darf / muss" },
      { a: ["laut", "loud"], b: ["leise", "quiet"], note: "" },
      { a: ["erlaubt", "allowed"], b: ["verboten", "forbidden"], note: "" },
      { a: ["Das stimmt.", "That's true."], b: ["Das stimmt nicht.", "That's not true."], note: "" }
    ]
  },
  classify: {
    label: "👂 erlaubt oder verboten?", q: "Listen: is it allowed or forbidden?",
    options: ["✅ erlaubt", "⛔ verboten"],
    items: [{ say: "Hier darf man parken.", a: 0 }, { say: "Hier darf man nicht rauchen.", a: 1 }, { say: "Hunde dürfen mitkommen.", a: 0 }, { say: "Fotografieren ist verboten.", a: 1 }, { say: "Du darfst bei Rot nicht gehen.", a: 1 }, { say: "Im Park darf man grillen.", a: 0 }, { say: "Essen und Trinken verboten!", a: 1 }, { say: "Ihr dürft jetzt spielen.", a: 0 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Emre darf zwei Minuten vor der Feuerwehrzufahrt parken.", ok: false, explain: "« Hier darf man nie parken, auch nicht zwei Minuten. »" },
    { type: "mcq", tag: "Dialog 1", q: "Was muss Emre bezahlen?", options: ["nichts", "zwanzig Euro", "das Parkhaus"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Selin will bei Rot über die Straße gehen.", ok: true },
    { type: "mcq", tag: "Dialog 3", q: "Wo müssen die Fahrräder stehen?", options: ["im Keller", "im Flur", "im Hof"], answer: 0 },
    { type: "tf", tag: "Dialog 3", s: "Amaka muss das Treppenhaus putzen.", ok: false, explain: "« Nein, das müssen Sie nicht. Das macht eine Firma. »" },
    { type: "mcq", tag: "Dialog 4", q: "Wer findet die Regel nicht gut?", options: ["Emre", "Lisa", "Tomás"], answer: 0 },
    { type: "mcq", tag: "Dialog 5", q: "Wie oft darf Chidi im Homeoffice arbeiten?", options: ["zwei Tage pro Woche", "jeden Tag", "nie"], answer: 0 },
    { type: "fill", tag: "dürfen", sentence: "Hier ___ man nicht rauchen.", options: ["darf", "dürft", "darfst"], answer: 0 },
    { type: "fill", tag: "dürfen", sentence: "___ ich das Fenster aufmachen?", options: ["Darf", "Darfe", "Dürfe"], answer: 0 },
    { type: "fill", tag: "dürfen", sentence: "Kinder ___ nicht allein Auto fahren.", options: ["dürfen", "darfen", "darf"], answer: 0 },
    { type: "fill", tag: "müssen", sentence: "Ich ___ jetzt nach Hause gehen.", options: ["muss", "musse", "müsse"], answer: 0 },
    { type: "fill", tag: "müssen", sentence: "___ du morgen arbeiten?", options: ["Musst", "Müsst", "Muss"], answer: 0 },
    { type: "fill", tag: "müssen", sentence: "Ihr ___ den Müll trennen.", options: ["müsst", "müssen", "musst"], answer: 0 },
    { type: "fill", tag: "darf / muss nicht", sentence: "Das Museum ist gratis. Man ___ nicht bezahlen.", options: ["muss", "darf", "will"], answer: 0 },
    { type: "fill", tag: "darf / muss nicht", sentence: "Achtung! Hier ___ man nicht schwimmen. Es ist gefährlich.", options: ["darf", "muss", "möchte"], answer: 0 },
    { type: "fill", tag: "Meinung", sentence: "Ich finde, die Regel ___ gut.", options: ["ist", "gut ist", "sein"], answer: 0 },
    { type: "type", tag: "müssen", q: "Make a sentence: man / den Müll trennen / müssen", answers: ["Man muss den Müll trennen."] },
    { type: "type", tag: "dürfen", q: "Translate: You mustn't park here. (man)", answers: ["Hier darf man nicht parken.", "Man darf hier nicht parken."] },
    { type: "reply", tag: "Meinung", prompt: "Ich finde, Rauchen soll überall verboten sein.", options: ["Da hast du recht.", "Das darfst du recht.", "Ich muss recht."], answer: 0 },
    { type: "reply", tag: "Regeln", prompt: "Darf ich hier mit meinem Hund rein?", options: ["Nein, leider nicht. Hunde sind hier verboten.", "Nein, Sie müssen nicht.", "Ja, Sie dürfen nicht."], answer: 0 },
    { type: "reply", tag: "Regeln", prompt: "Muss ich morgen um acht kommen?", options: ["Nein, du musst nicht. Um zehn ist auch okay.", "Nein, du darfst nicht.", "Ja, du darfst nicht."], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "On red you have to stop.", words: ["Bei", "Rot", "muss", "man", "stehen."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "In my opinion, that's wrong.", words: ["Meiner", "Meinung", "nach", "ist", "das", "falsch."] },
    { type: "mcq", tag: "Wortschatz", q: "Ein rotes Schild mit einem Strich heißt …", options: ["verboten", "erlaubt", "Pflicht"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "« You don't have to come. » = …", options: ["Du musst nicht kommen.", "Du darfst nicht kommen.", "Du sollst nicht kommen."], answer: 0 },
    { type: "listen", tag: "Hören", q: "What is not allowed at the swimming pool?", say: "Liebe Badegäste, im Schwimmbad darf man nicht rennen und nicht vom Beckenrand springen.", options: ["running and jumping from the edge", "swimming", "eating"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What must the guests do?", say: "Bitte beachten Sie: Alle Gäste müssen bis zehn Uhr das Zimmer verlassen.", options: ["leave the room by ten", "pay by ten", "have breakfast by ten"], answer: 0 }
  ],

  roleplays: [
    { title: "🏢 Neu im Haus", brief: "You've just moved in. Ask the caretaker about the house rules.", memo: ["Darf ich …?", "Muss ich …?", "Wo darf man …?"], partner: "m4", you: "f2",
      turns: [
        { them: "Willkommen im Haus! Haben Sie Fragen?", themEn: "Welcome to the building! Any questions?", hint: "Ask if you can leave your bike in the hallway.", you: "Ja. Darf ich mein Fahrrad im Flur abstellen?", youEn: "Yes. Can I leave my bike in the hallway?" },
        { them: "Nein, leider nicht. Fahrräder müssen in den Keller.", themEn: "No, unfortunately not. Bikes have to go in the cellar.", hint: "Ask if you have to clean the stairs.", you: "Muss ich auch das Treppenhaus putzen?", youEn: "Do I have to clean the stairs too?" },
        { them: "Nein, das müssen Sie nicht. Aber ab 22 Uhr muss man leise sein.", themEn: "No, you don't have to. But from 10 p.m. you have to be quiet.", hint: "Say: no problem, thank him.", you: "Kein Problem. Vielen Dank!", youEn: "No problem. Thanks a lot!" }
      ] },
    { title: "💬 Deine Meinung?", brief: "Discuss a new rule: « No mobile phones in the classroom ». Give and react to opinions.", memo: ["Ich finde, …", "Da hast du recht.", "Das sehe ich anders.", "Ja, aber …"], partner: "m1", you: "f1",
      turns: [
        { them: "Ab Montag dürfen wir im Kurs keine Handys benutzen. Was meinst du?", themEn: "From Monday we can't use phones in class. What do you think?", hint: "You think it's a good rule.", you: "Ich finde, das ist eine gute Regel.", youEn: "I think it's a good rule." },
        { them: "Warum?", themEn: "Why?", hint: "You can concentrate better.", you: "Man kann sich besser konzentrieren.", youEn: "You can concentrate better." },
        { them: "Ja, aber ich brauche das Wörterbuch auf dem Handy!", themEn: "Yes, but I need the dictionary on my phone!", hint: "You're right there, but you can use a book.", you: "Da hast du recht. Aber man kann auch ein Wörterbuch aus Papier benutzen.", youEn: "You're right. But you can also use a paper dictionary." }
      ] }
  ],

  projekte: [
    { title: "Projekt · Regeln für unseren Kurs", intro: "Write a list of rules for your German class (or a dream school) and discuss them.",
      steps: [["Vorbereitung", ["In groups, collect rules: what is allowed, forbidden, necessary in class?", "Think of funny rules too!"]], ["Durchführung", ["Write 8 rules with [[dürfen]], [[nicht dürfen]], [[müssen]], [[nicht müssen]].", "Draw a sign for 2 of them."]], ["Präsentation", ["Present the rules. The class votes on each: [[Ich finde die Regel gut / blöd, …]]", "Make a final list: the class constitution!"]]],
      phrases: ["Im Kurs muss man …", "Man darf (nicht) …", "Man muss nicht …", "Ich finde, …"],
      model: { type: "card", style: "chalk", caption: "📋 Our class rules · tap a rule", title: "KURSREGELN · A1.2", sub: "von allen beschlossen", rows: [["1", "Man muss pünktlich sein.", "Man muss pünktlich sein."], ["2", "Man darf Fehler machen!", "Man darf Fehler machen!"], ["3", "Im Kurs darf man nicht telefonieren.", "Im Kurs darf man nicht telefonieren."], ["4", "Man muss nicht immer Hausaufgaben machen, aber es hilft.", "Man muss nicht immer Hausaufgaben machen, aber es hilft."], ["5", "Freitags muss jemand Kuchen mitbringen. 🍰", "Freitags muss jemand Kuchen mitbringen."]], foot: "Wir sprechen nur Deutsch! 🇩🇪" } }
  ],
  pruefung: {
    skill: "Lesen, Teil 3", title: "Goethe A1 reading part 3: rules and signs",
    about: "Many <b>Lesen Teil 3</b> texts are rules: at a swimming pool, a park, a library or a building. Statements check what you <b>may</b> or <b>must</b> do.",
    tips: ["Watch the difference between [[nicht dürfen]] (forbidden) and [[nicht müssen]] (not necessary).", "Look for: [[verboten]], [[nicht erlaubt]], [[Bitte nicht …]], [[nur]], [[Pflicht]].", "Signs often use infinitives or nouns: [[Rauchen verboten]], [[Nicht füttern!]]"],
    docs: [{ type: "card", style: "board", caption: "🪧 A sign at the city park", title: "PARKORDNUNG", sub: "Stadtpark Leipzig", rows: [["Hunde", "nur an der Leine"], ["Grillen", "nur auf der Grillwiese, nicht nach 22 Uhr"], ["Radfahren", "auf den Hauptwegen erlaubt"], ["Enten füttern", "bitte nicht!"], ["Müll", "bitte in die Mülleimer"]] }],
    items: [
      { type: "tf", s: "Hunde dürfen im Park frei laufen.", ok: false, explain: "nur an der Leine" },
      { type: "tf", s: "Man darf überall im Park grillen.", ok: false, explain: "nur auf der Grillwiese" },
      { type: "tf", s: "Man darf auf den Hauptwegen Fahrrad fahren.", ok: true },
      { type: "tf", s: "Man soll die Enten nicht füttern.", ok: true },
      { type: "tf", s: "Um 23 Uhr darf man noch grillen.", ok: false, explain: "nicht nach 22 Uhr" }
    ]
  },
  spiel: {
    title: "Schilder-Rätsel · what does the sign mean?",
    intro: "Choose the sentence that matches the sign.",
    items: [
      { type: "mcq", q: "🚭", options: ["Hier darf man nicht rauchen.", "Hier muss man rauchen.", "Hier muss man nicht rauchen."], answer: 0 },
      { type: "mcq", q: "⛑️ (blue)", options: ["Hier muss man einen Helm tragen.", "Hier darf man keinen Helm tragen.", "Hier muss man keinen Helm tragen."], answer: 0 },
      { type: "mcq", q: "🐕 with a red bar", options: ["Hunde dürfen nicht rein.", "Hunde müssen rein.", "Hunde dürfen rein."], answer: 0 },
      { type: "mcq", q: "🚲 (blue)", options: ["Hier dürfen Radfahrer fahren.", "Hier dürfen keine Radfahrer fahren.", "Radfahrer müssen hier parken."], answer: 0 },
      { type: "mcq", q: "📵", options: ["Man darf hier nicht telefonieren.", "Man muss hier telefonieren.", "Man muss nicht telefonieren."], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "signs", title: "♻️ Mülltrennung in Deutschland · tap a bin", items: [
      { pic: "📰", type: "ok", fr: "Papiertonne (blau): Zeitungen, Kartons", en: "paper bin (blue)" },
      { pic: "🥫", type: "ok", fr: "Gelbe Tonne: Plastik, Dosen, Verpackungen", en: "yellow bin: packaging" },
      { pic: "🍌", type: "ok", fr: "Biotonne (braun): Obst, Gemüse, Essensreste", en: "organic bin (brown)" },
      { pic: "🗑️", type: "ok", fr: "Restmüll (grau oder schwarz): alles andere", en: "general waste" },
      { pic: "🍾", type: "ok", fr: "Glascontainer: weiß, grün, braun", en: "bottle bank by colour" },
      { pic: "🔄", type: "ok", fr: "Pfandflaschen: zurück in den Supermarkt", en: "deposit bottles: back to the shop" }
    ], note: "Rules differ a little from town to town: check your local <b>Abfallkalender</b>." }
  ],
  culture: [
    { icon: "🚦", kind: "Landeskunde", t: "Bei Rot stehen", d: "Crossing on red isn't a crime, but it costs a small fine in Germany, and many people wait anyway, especially when children are around: adults are expected to be a good example (<b>Vorbild</b>)." },
    { icon: "🛣️", kind: "Landeskunde", t: "Die Autobahn", d: "Famous for having no general speed limit on many sections (there's a <b>Richtgeschwindigkeit</b>, a recommended 130 km/h). Austria and Switzerland have limits (130 and 120 km/h) and you need a <b>Vignette</b> (toll sticker or digital toll)." },
    { icon: "🤫", kind: "Übrigens", t: "Ruhezeiten", d: "Many house rules set quiet hours: <b>Nachtruhe</b> from 10 p.m. to 6 or 7 a.m., and often a <b>Mittagsruhe</b> and Sunday rest. Noisy parties? Tell your neighbours in advance with a note in the stairwell: they'll usually be fine!" },
    { icon: "🇨🇭", kind: "D-A-CH", t: "Regeln in der Schweiz", d: "Switzerland is known for strict everyday rules: rubbish bags you must pay for (<b>Gebührensäcke</b>), quiet Sundays, and in some buildings no flushing the toilet late at night (a myth? partly!)." },
    { icon: "🙃", kind: "Klischee?", t: "« Germans love rules. »", d: "There are many rules, and people do often follow them: but Germans also love to <b>discuss</b> them. Debates about speed limits, smoking bans or shop opening hours can go on for years!" }
  ],
  tips: [
    { icon: "⚠️", t: "must not = darf nicht", d: "English ‘must not’ → German [[darf nicht]]. German [[muss nicht]] = don't have to." },
    { icon: "👤", t: "man = everybody", d: "Rules use [[man]] + er-form: [[Man darf …]] · [[Man muss …]]" },
    { icon: "💬", t: "Ich finde, + verb in 2nd position", d: "[[Ich finde, die Regel ist gut.]] (Not: … die Regel gut ist.)" }
  ],
  mistakes: [
    ["Ich darfe hier parken.", "Ich darf hier parken.", "ich darf (no ending)"],
    ["Er musst arbeiten.", "Er muss arbeiten.", "er muss"],
    ["Ich muss arbeiten heute.", "Ich muss heute arbeiten.", "infinitive at the end"],
    ["You mustn't smoke → Du musst nicht rauchen.", "Du darfst nicht rauchen.", "mustn't = darf nicht"],
    ["Man müssen den Müll trennen.", "Man muss den Müll trennen.", "man + er-form"],
    ["Ich finde, die Regel gut ist.", "Ich finde, die Regel ist gut.", "main clause word order"],
    ["Ich bin recht.", "Ich habe recht. / Du hast recht.", "recht haben"],
    ["Meiner Meinung nach das ist falsch.", "Meiner Meinung nach ist das falsch.", "verb in position 2"]
  ]
});
