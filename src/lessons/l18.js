// Lektion 18 · Gute Besserung! (Menschen A1, Modul 6, book pp. 99–102: Gesundheit und Krankheit)
// Topic: parts of the body · describing pain and illness · at the doctor's · giving advice · a health guide
// Grammar: the imperative with Sie · the modal verb sollen
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l18", rubrique: 6, num: 18,
  title: "Get well soon!",
  titleFr: "Gute Besserung!",
  pages: "Book pp. 99–102 · Gesundheit und Krankheit",
  opener: { fr: "Was fehlt Ihnen denn? — Mein Hals tut weh und ich habe Fieber. — Bleiben Sie im Bett und trinken Sie viel Tee!", en: "What's the matter? — My throat hurts and I have a temperature. — Stay in bed and drink lots of tea!" },
  hero: { scene: "medecin", staff: "Dr. Klein", people: { "Dr. Klein": "m6", "Tomás": "m1" } },
  situations: [
    ["🧍", "Der Körper", "the body: [[der Kopf]], [[der Hals]], [[der Bauch]], [[der Rücken]], [[das Bein]], [[die Hand]]…"],
    ["🤒", "Krank sein", "[[Mein Kopf tut weh.]] · [[Ich habe Fieber / Husten / Schnupfen.]] · [[Ich bin erkältet.]]"],
    ["🩺", "Beim Arzt", "[[Was fehlt Ihnen?]] · [[Seit wann haben Sie Schmerzen?]] · [[Ich schreibe Sie krank.]]"],
    ["💊", "Ratschläge", "advice: [[Trinken Sie viel Wasser!]] · [[Du sollst im Bett bleiben.]] · [[Nehmen Sie die Tabletten dreimal am Tag.]]"],
    ["🍵", "Hausmittel", "home remedies: tea with honey, chicken soup, a walk in the fresh air"]
  ],
  goals: [
    "Name parts of the body with their articles and plurals",
    "Say what hurts: [[Mein Rücken tut weh.]] · [[Meine Füße tun weh.]] · [[Ich habe Kopfschmerzen.]]",
    "Describe common illnesses: [[Ich habe Fieber.]] · [[Ich habe eine Erkältung.]] · [[Mir ist schlecht.]]",
    "Understand the doctor and make an appointment at a practice",
    "Give advice with the Sie-imperative: [[Gehen Sie zum Arzt!]] · [[Bleiben Sie zu Hause!]] · [[Nehmen Sie doch …!]]",
    "Report advice with [[sollen]]: [[Der Arzt sagt, ich soll viel schlafen.]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "describing pain · at the doctor's · giving and reporting advice · get-well wishes"],
    ["🧩", "Grammatik", "Imperativ (Sie) · Modalverb sollen · weh tun (singular / plural)"],
    ["🗂️", "Wortschatz", "body parts · illnesses · medicine · the doctor's practice"],
    ["🔊", "Aussprache", "the ‘ch’ in Bauch vs ich · long and short vowels: Fuß / Fluss"],
    ["⭐", "The phrase to learn first", "[[Was fehlt dir? — Ich habe Kopfschmerzen. — Oh, gute Besserung!]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "I don't feel well", titleFr: "Im Kurs · Mir geht es nicht gut",
      note: "Tomás comes to class looking ill. Listen to [[tut weh]] / [[tun weh]], and to Frau Lorenz's advice in the imperative.",
      scene: "classe", staff: "Frau Lorenz", people: { "Frau Lorenz": "f3", "Tomás": "m1", "Yuki": "f2" },
      lines: [
        ["Yuki", "Tomás, du siehst aber nicht gut aus! Was ist los?", "Tomás, you don't look well! What's up?"],
        ["Tomás", "Mir geht es nicht gut. Mein Kopf tut weh, und mein Hals auch.", "I don't feel well. My head hurts, and my throat too."],
        ["Frau Lorenz", "Haben Sie Fieber?", "Do you have a temperature?"],
        ["Tomás", "Ich glaube schon. Mir ist so kalt, und meine Beine tun weh.", "I think so. I feel so cold, and my legs ache."],
        ["Frau Lorenz", "Tomás, gehen Sie nach Hause und legen Sie sich ins Bett! Und gehen Sie morgen zum Arzt.", "Tomás, go home and go to bed! And go to the doctor's tomorrow."],
        ["Yuki", "Gute Besserung! Ich schicke dir die Hausaufgaben.", "Get well soon! I'll send you the homework."]
      ],
      glossary: [["Du siehst nicht gut aus.", "You don't look well."], ["Mir geht es nicht gut.", "I don't feel well."], ["… tut weh / … tun weh", "… hurts / … hurt"], ["das Fieber", "the fever, temperature"], ["sich ins Bett legen", "to go to bed (lie down)"], ["Gute Besserung!", "Get well soon!"]]
    },
    {
      id: "d2", n: 2, title: "An appointment at the doctor's", titleFr: "Am Telefon · Praxis Dr. Klein",
      note: "Tomás calls the doctor's practice. Listen to the receptionist's questions and to [[die Versichertenkarte]].",
      scene: "medecin", staff: "Arzthelferin", people: { "Arzthelferin": "f8", "Tomás": "m1" }, phone: ["Arzthelferin", "Tomás"],
      lines: [
        ["Arzthelferin", "Praxis Dr. Klein, guten Morgen!", "Dr Klein's practice, good morning!"],
        ["Tomás", "Guten Morgen, mein Name ist Tomás García. Ich bin krank und brauche heute einen Termin.", "Good morning, my name's Tomás García. I'm ill and need an appointment today."],
        ["Arzthelferin", "Was haben Sie denn?", "What's wrong with you?"],
        ["Tomás", "Ich habe Fieber, Halsschmerzen und Husten. Seit gestern.", "I have a temperature, a sore throat and a cough. Since yesterday."],
        ["Arzthelferin", "Kommen Sie um elf Uhr zur offenen Sprechstunde. Waren Sie schon einmal bei uns?", "Come at eleven to the open surgery. Have you been to us before?"],
        ["Tomás", "Nein, das ist das erste Mal.", "No, it's the first time."],
        ["Arzthelferin", "Dann bringen Sie bitte Ihre Versichertenkarte mit. Bis später!", "Then please bring your health insurance card. See you later!"]
      ],
      glossary: [["die Praxis", "the (doctor's) practice"], ["krank ↔ gesund", "ill ↔ healthy"], ["die Halsschmerzen", "the sore throat"], ["der Husten", "the cough"], ["die Sprechstunde", "the consultation hours"], ["die Versichertenkarte", "the health insurance card"]]
    },
    {
      id: "d3", n: 3, title: "What's the matter?", titleFr: "Beim Arzt · Was fehlt Ihnen?",
      note: "Dr Klein examines Tomás. Listen to the doctor's imperatives: [[Machen Sie den Mund auf!]] · [[Nehmen Sie …!]] · [[Bleiben Sie …!]]",
      scene: "medecin", staff: "Dr. Klein", people: { "Dr. Klein": "m6", "Tomás": "m1" },
      lines: [
        ["Dr. Klein", "Guten Tag, Herr García. Was fehlt Ihnen denn?", "Hello, Mr García. What seems to be the problem?"],
        ["Tomás", "Ich habe Fieber und mein Hals tut sehr weh. Ich kann kaum schlucken.", "I have a temperature and my throat really hurts. I can hardly swallow."],
        ["Dr. Klein", "Machen Sie bitte den Mund auf und sagen Sie ‚Aaah'. Hm, der Hals ist ganz rot. Sie haben eine Grippe.", "Open your mouth, please, and say ‘Aaah’. Hm, your throat is very red. You've got flu."],
        ["Tomás", "Muss ich Tabletten nehmen?", "Do I have to take tablets?"],
        ["Dr. Klein", "Nehmen Sie diese Tabletten dreimal am Tag, nach dem Essen. Trinken Sie viel und bleiben Sie drei Tage im Bett.", "Take these tablets three times a day, after meals. Drink a lot and stay in bed for three days."],
        ["Tomás", "Drei Tage? Aber ich muss arbeiten!", "Three days? But I have to work!"],
        ["Dr. Klein", "Nein, Sie arbeiten nicht. Ich schreibe Sie krank. Hier ist die Krankmeldung für Ihren Chef. Gute Besserung!", "No, you're not working. I'm signing you off sick. Here's the sick note for your boss. Get well soon!"]
      ],
      glossary: [["Was fehlt Ihnen?", "What's the matter with you?"], ["schlucken", "to swallow"], ["den Mund aufmachen", "to open your mouth"], ["die Grippe", "the flu"], ["die Tablette", "the tablet"], ["jemanden krankschreiben", "to sign someone off sick"]]
    },
    {
      id: "d4", n: 4, title: "The doctor says I should …", titleFr: "Am Telefon · Ich soll im Bett bleiben",
      note: "Malte calls Tomás. Tomás reports the doctor's advice with [[sollen]]: [[Ich soll viel trinken.]]",
      scene: "appartement", people: { "Malte": "m2", "Tomás": "m1" }, phone: ["Malte", "Tomás"],
      lines: [
        ["Malte", "Hey Tomás, wie geht's dir? Warst du beim Arzt?", "Hey Tomás, how are you? Did you go to the doctor?"],
        ["Tomás", "Ja. Ich habe eine Grippe. Ich soll drei Tage im Bett bleiben.", "Yes. I have flu. I'm supposed to stay in bed for three days."],
        ["Malte", "Oh je. Und was sagt der Arzt noch?", "Oh dear. And what else does the doctor say?"],
        ["Tomás", "Ich soll viel Tee trinken und die Tabletten nach dem Essen nehmen. Und ich soll nicht rauchen. Ich rauche aber gar nicht!", "I'm supposed to drink lots of tea and take the tablets after meals. And I mustn't smoke. But I don't smoke at all!"],
        ["Malte", "Soll ich dir etwas bringen? Hühnersuppe von meiner Mutter vielleicht?", "Shall I bring you something? My mother's chicken soup maybe?"],
        ["Tomás", "Oh ja, bitte! Das ist das beste Medikament.", "Oh yes, please! That's the best medicine."]
      ],
      glossary: [["Ich soll …", "I'm supposed to …"], ["Was sagt der Arzt noch?", "What else does the doctor say?"], ["rauchen", "to smoke"], ["Soll ich …?", "Shall I …?"], ["die Hühnersuppe", "the chicken soup"], ["das Medikament", "the medicine"]]
    },
    {
      id: "d5", n: 5, title: "Back pain", titleFr: "Im Büro · Mein Rücken tut weh",
      note: "Jonas sits at his computer all day. Lisa gives him tips with [[doch]] (a friendly push). Listen to the imperative + [[doch]] / [[mal]].",
      scene: "bureau", people: { "Jonas": "m5", "Lisa": "f1" },
      lines: [
        ["Jonas", "Au! Mein Rücken tut so weh. Und meine Augen auch.", "Ouch! My back hurts so much. And my eyes too."],
        ["Lisa", "Kein Wunder! Du sitzt den ganzen Tag am Computer. Mach doch mal eine Pause!", "No wonder! You sit at the computer all day. Why don't you take a break!"],
        ["Jonas", "Ich habe aber so viel Arbeit.", "But I have so much work."],
        ["Lisa", "Trotzdem. Steh jede Stunde auf und geh ein bisschen. Und mach doch Yoga! Ich mache das seit einem Jahr: Ich habe keine Rückenschmerzen mehr.", "Even so. Get up every hour and walk a bit. And why not do yoga! I've been doing it for a year: I don't have back pain any more."],
        ["Jonas", "Yoga? Ich? Hm … Vielleicht soll ich es mal probieren.", "Yoga? Me? Hm … Maybe I should give it a try."],
        ["Lisa", "Genau! Am Donnerstag ist ein Kurs. Komm doch mit!", "Exactly! There's a class on Thursday. Come along!"]
      ],
      glossary: [["Au!", "Ouch!"], ["Kein Wunder!", "No wonder!"], ["eine Pause machen", "to take a break"], ["trotzdem", "even so"], ["die Rückenschmerzen", "the backache"], ["probieren", "to try"]]
    }
  ],

  vocab: [
    { t: "der Körper", pl: "die Körper", g: "m", en: "the body", pic: "🧍", cat: "Der Körper" },
    { t: "der Kopf", pl: "die Köpfe", g: "m", en: "the head", pic: "🗣️", cat: "Der Körper" },
    { t: "das Gesicht", pl: "die Gesichter", g: "n", en: "the face", pic: "🙂", cat: "Der Körper" },
    { t: "das Auge", pl: "die Augen", g: "n", en: "the eye", pic: "👁️", cat: "Der Körper" },
    { t: "das Ohr", pl: "die Ohren", g: "n", en: "the ear", pic: "👂", cat: "Der Körper" },
    { t: "die Nase", pl: "die Nasen", g: "f", en: "the nose", pic: "👃", cat: "Der Körper" },
    { t: "der Mund", pl: "die Münder", g: "m", en: "the mouth", pic: "👄", cat: "Der Körper" },
    { t: "der Zahn", pl: "die Zähne", g: "m", en: "the tooth", pic: "🦷", cat: "Der Körper" },
    { t: "der Hals", pl: "die Hälse", g: "m", en: "the neck; throat", pic: "🧣", cat: "Der Körper" },
    { t: "die Schulter", pl: "die Schultern", g: "f", en: "the shoulder", pic: "🤷", cat: "Der Körper" },
    { t: "der Arm", pl: "die Arme", g: "m", en: "the arm", pic: "💪", cat: "Der Körper" },
    { t: "die Hand", pl: "die Hände", g: "f", en: "the hand", pic: "✋", cat: "Der Körper" },
    { t: "der Finger", pl: "die Finger", g: "m", en: "the finger", pic: "☝️", cat: "Der Körper" },
    { t: "der Rücken", pl: "die Rücken", g: "m", en: "the back", pic: "🔙", cat: "Der Körper" },
    { t: "der Bauch", pl: "die Bäuche", g: "m", en: "the stomach, belly", pic: "🫃", cat: "Der Körper" },
    { t: "das Bein", pl: "die Beine", g: "n", en: "the leg", pic: "🦵", cat: "Der Körper" },
    { t: "das Knie", pl: "die Knie", g: "n", en: "the knee", pic: "🦿", cat: "Der Körper" },
    { t: "der Fuß", pl: "die Füße", g: "m", en: "the foot", pic: "🦶", cat: "Der Körper" },
    { t: "die Schmerzen", g: "pl", en: "the pain", pic: "⚡", cat: "Krankheiten", note: "[[Kopfschmerzen]], [[Bauchschmerzen]]…" },
    { t: "das Fieber", g: "n", en: "the fever, temperature", pic: "🌡️", cat: "Krankheiten" },
    { t: "der Husten", g: "m", en: "the cough", pic: "😷", cat: "Krankheiten" },
    { t: "der Schnupfen", g: "m", en: "the cold (runny nose)", pic: "🤧", cat: "Krankheiten" },
    { t: "die Erkältung", pl: "die Erkältungen", g: "f", en: "the cold", pic: "🤒", cat: "Krankheiten", note: "[[erkältet sein]]" },
    { t: "die Grippe", g: "f", en: "the flu", pic: "🦠", cat: "Krankheiten" },
    { t: "krank", en: "ill, sick", pic: "🤢", cat: "Krankheiten" },
    { t: "gesund", en: "healthy", pic: "💚", cat: "Krankheiten" },
    { t: "der Arzt", pl: "die Ärzte", g: "m", en: "the doctor", pic: "🩺", cat: "Beim Arzt", note: "[[die Ärztin]] · [[zum Arzt gehen]]" },
    { t: "die Praxis", pl: "die Praxen", g: "f", en: "the doctor's practice", pic: "🏥", cat: "Beim Arzt" },
    { t: "die Sprechstunde", pl: "die Sprechstunden", g: "f", en: "consultation hours", pic: "🕘", cat: "Beim Arzt" },
    { t: "die Versichertenkarte", pl: "die Versichertenkarten", g: "f", en: "the health insurance card", pic: "💳", cat: "Beim Arzt" },
    { t: "das Rezept", pl: "die Rezepte", g: "n", en: "the prescription", pic: "📄", cat: "Beim Arzt", note: "also = recipe!" },
    { t: "die Tablette", pl: "die Tabletten", g: "f", en: "the tablet, pill", pic: "💊", cat: "Beim Arzt" },
    { t: "das Medikament", pl: "die Medikamente", g: "n", en: "the medicine", pic: "🧴", cat: "Beim Arzt" },
    { t: "die Krankmeldung", pl: "die Krankmeldungen", g: "f", en: "the sick note", pic: "📝", cat: "Beim Arzt" },
    { t: "weh tun", en: "to hurt", pic: "😣", cat: "Verben", note: "[[Mein Kopf tut weh.]] · [[Meine Füße tun weh.]]" },
    { t: "sollen", en: "should, be supposed to", pic: "☝️", cat: "Verben", note: "[[ich soll]], [[du sollst]], [[er soll]]" },
    { t: "Gute Besserung!", en: "Get well soon!", pic: "💐", cat: "Verben" }
  ],

  grammar: [
    {
      id: "g-koerper",
      title: "The body and saying what hurts: [[Mein Kopf tut weh.]] · [[Ich habe Kopfschmerzen.]]",
      body: [
        "Two ways: <b>1.</b> body part + [[tut weh]] (singular) / [[tun weh]] (plural): [[Mein Bauch tut weh.]] · [[Meine Füße tun weh.]] <b>2.</b> body part + [[-schmerzen]]: [[Ich habe Kopfschmerzen / Halsschmerzen / Rückenschmerzen.]]",
        "Other symptoms with [[haben]]: [[Ich habe Fieber / Husten / Schnupfen / eine Erkältung / Grippe.]] With the Dativ: [[Mir ist schlecht.]] (I feel sick) · [[Mir ist kalt / heiß.]]",
        "Ask: [[Was fehlt dir / Ihnen?]] · [[Was hast du?]] · [[Tut es weh?]] · [[Seit wann haben Sie Schmerzen?]] And wish: [[Gute Besserung!]]"
      ],
      info: [
        { type: "body", title: "🧍 Der Körper · tap a body part · then play « Was tut weh? »", note: "Colours show the gender: <span class='g-m'>blue = der</span>, <span class='g-f'>red = die</span>, <span class='g-n'>green = das</span>. Plurals: [[die Augen]], [[die Ohren]], [[die Zähne]], [[die Hände]], [[die Beine]], [[die Füße]]." },
        { type: "merge", title: "🧩 Body part + Schmerzen = a compound", rows: [
          { a: "der Kopf", b: "die Schmerzen", r: "die Kopfschmerzen", g: "f", ex: "Ich habe Kopfschmerzen.", en: "headache" },
          { a: "der Hals", b: "die Schmerzen", r: "die Halsschmerzen", g: "f", ex: "Ich habe Halsschmerzen.", en: "sore throat" },
          { a: "der Bauch", b: "die Schmerzen", r: "die Bauchschmerzen", g: "f", ex: "Er hat Bauchschmerzen.", en: "stomach ache" },
          { a: "der Rücken", b: "die Schmerzen", r: "die Rückenschmerzen", g: "f", ex: "Sie hat Rückenschmerzen.", en: "backache" },
          { a: "der Zahn", b: "die Schmerzen", r: "die Zahnschmerzen", g: "f", ex: "Ich habe Zahnschmerzen.", en: "toothache" }
        ], note: "Always plural in German: [[Ich habe Kopfschmerzen.]] (no article)." }
      ],
      widget: {
        type: "combo", label: "What hurts? · pick a body part and a way to say it",
        rows: [{ k: "kopf", label: "🗣️ der Kopf" }, { k: "fuesse", label: "🦶 die Füße (Pl.)" }, { k: "bauch", label: "🫃 der Bauch" }, { k: "auge", label: "👁️ das Auge" }],
        cols: [{ k: "weh", label: "… tut / tun weh" }, { k: "schm", label: "… -schmerzen" }, { k: "frage", label: "❓ question" }],
        out: {
          "kopf|weh": ["Mein Kopf tut weh.", "My head hurts.", "singular → <b>tut</b> weh"], "kopf|schm": ["Ich habe Kopfschmerzen.", "I have a headache."], "kopf|frage": ["Tut dein Kopf weh?", "Does your head hurt?"],
          "fuesse|weh": ["Meine Füße tun weh.", "My feet hurt.", "plural → <b>tun</b> weh"], "fuesse|schm": ["Ich habe Fußschmerzen.", "My feet hurt.", "rarer, but possible"], "fuesse|frage": ["Tun deine Füße weh?", "Do your feet hurt?"],
          "bauch|weh": ["Mein Bauch tut weh.", "My stomach hurts."], "bauch|schm": ["Ich habe Bauchschmerzen.", "I have stomach ache."], "bauch|frage": ["Hast du Bauchschmerzen?", "Do you have stomach ache?"],
          "auge|weh": ["Mein Auge tut weh.", "My eye hurts.", "das Auge → <b>mein</b>"], "auge|schm": ["Meine Augen tun weh.", "My eyes hurt.", "for eyes we say <b>tun weh</b>"], "auge|frage": ["Tun deine Augen weh?", "Do your eyes hurt?"]
        }
      }
    },
    {
      id: "g-imperativ-sie",
      title: "The imperative with [[Sie]]: [[Bleiben Sie im Bett!]] · [[Nehmen Sie die Tabletten!]]",
      body: [
        "The formal imperative is easy: take the [[Sie]]-question and say it as an instruction: [[Bleiben Sie im Bett?]] → [[Bleiben Sie im Bett!]] Verb <b>first</b>, then [[Sie]].",
        "Separable verbs: prefix at the end: [[Machen Sie den Mund auf!]] · [[Rufen Sie morgen an!]] [[sein]] is special: [[Seien Sie vorsichtig!]] (Be careful!)",
        "Make it softer and friendlier with [[bitte]], [[doch]], [[mal]]: [[Trinken Sie bitte viel Wasser.]] · [[Nehmen Sie doch einen Tee!]] (= Why don't you …) · [[Machen Sie mal eine Pause!]] (For [[du]] and [[ihr]] see Lektion 20; you've already heard [[Mach doch mal eine Pause!]])"
      ],
      info: [
        { type: "sk", title: "🧱 Imperativ (Sie): verb first", head: { v: "Verb · Pos. 1", p1: "Sie", mf: "Mittelfeld", end: "Satzende" }, cols: ["v", "p1", "mf", "end"], rows: [
          { parts: [["Bleiben", "v"], ["Sie", "p1"], ["drei Tage im Bett!", "mf"]], en: "Stay in bed for three days!" },
          { parts: [["Nehmen", "v"], ["Sie", "p1"], ["die Tabletten nach dem Essen!", "mf"]], en: "Take the tablets after meals!" },
          { parts: [["Machen", "v"], ["Sie", "p1"], ["bitte den Mund", "mf"], ["auf!", "end"]], en: "Open your mouth, please!" },
          { parts: [["Trinken", "v"], ["Sie", "p1"], ["doch einen Tee!", "mf"]], en: "Why don't you have a tea!" }
        ], note: "Compare the question: [[Trinken Sie Tee?]] ↗ and the imperative: [[Trinken Sie Tee!]] ↘: the difference is the tone." },
        { type: "pics", title: "🩺 Tips from the doctor · tap", items: [
          { t: "Bleiben Sie im Bett!", pic: "🛏️", en: "Stay in bed!" }, { t: "Trinken Sie viel Tee!", pic: "🍵", en: "Drink lots of tea!" }, { t: "Nehmen Sie die Tabletten!", pic: "💊", en: "Take the tablets!" },
          { t: "Schlafen Sie viel!", pic: "😴", en: "Sleep a lot!" }, { t: "Gehen Sie spazieren!", pic: "🚶", en: "Go for a walk!" }, { t: "Rauchen Sie nicht!", pic: "🚭", en: "Don't smoke!" }
        ] }
      ],
      widget: {
        type: "combo", label: "Problem → advice (Sie) · pick a problem and a tone",
        rows: [{ k: "kopf", label: "🗣️ Kopfschmerzen" }, { k: "erk", label: "🤧 Erkältung" }, { k: "ruecken", label: "🔙 Rückenschmerzen" }, { k: "stress", label: "😫 Stress" }],
        cols: [{ k: "neutral", label: "neutral" }, { k: "doch", label: "friendly · doch" }],
        out: {
          "kopf|neutral": ["Trinken Sie viel Wasser.", "Drink plenty of water."], "kopf|doch": ["Gehen Sie doch mal an die frische Luft!", "Why don't you get some fresh air!", "doch + mal = a friendly push"],
          "erk|neutral": ["Bleiben Sie im Bett und trinken Sie Tee.", "Stay in bed and drink tea."], "erk|doch": ["Nehmen Sie doch Tee mit Honig!", "Why don't you have tea with honey!"],
          "ruecken|neutral": ["Machen Sie jede Stunde eine Pause.", "Take a break every hour."], "ruecken|doch": ["Machen Sie doch Yoga!", "Why don't you do yoga!"],
          "stress|neutral": ["Schlafen Sie mehr.", "Sleep more."], "stress|doch": ["Machen Sie doch mal Urlaub!", "Why don't you take a holiday!"]
        }
      }
    },
    {
      id: "g-sollen",
      title: "[[sollen]]: reporting advice · [[Der Arzt sagt, ich soll viel trinken.]]",
      body: [
        "[[sollen]] = should / be supposed to. It reports what <b>another person</b> says you must do: Doctor: [[Trinken Sie viel!]] → [[Ich soll viel trinken.]]",
        "Forms like other modal verbs: [[ich soll]], [[du sollst]], [[er soll]] (no ending), [[wir sollen]], [[ihr sollt]], [[sie sollen]]. Infinitive at the end: [[Du sollst im Bett bleiben.]]",
        "Questions with [[Soll ich …?]] offer help or ask for instructions: [[Soll ich dir etwas bringen?]] (Shall I bring you something?) · [[Wann soll ich die Tabletten nehmen?]]"
      ],
      info: [
        { type: "conj", title: "☝️ sollen · tap a form · quiz me", verbs: [{ inf: "sollen", en: "should, be supposed to", forms: ["ich |soll", "du |sollst", "er |soll", "wir |sollen", "ihr |sollt", "sie |sollen"] }] },
        { type: "compare", title: "🔁 From the doctor's imperative to sollen", cols: [
          { head: "Dr. Klein says:", color: "#0f7b6c", pic: "🩺", lines: [["Bleiben Sie im Bett!", "Stay in bed!"], ["Trinken Sie viel Tee!", "Drink a lot of tea!"], ["Rauchen Sie nicht!", "Don't smoke!"]] },
          { head: "Tomás tells Malte:", color: "#7b4fb5", pic: "📞", lines: [["Ich soll im Bett bleiben.", "I'm supposed to stay in bed."], ["Ich soll viel Tee trinken.", "I'm supposed to drink a lot of tea."], ["Ich soll nicht rauchen.", "I mustn't smoke."]] }
        ] }
      ],
      widget: {
        type: "combo", label: "What should they do? · pick a person and some advice",
        rows: [{ k: "ich", label: "ich" }, { k: "du", label: "du" }, { k: "tomas", label: "Tomás" }, { k: "frage", label: "Soll ich …?" }],
        cols: [{ k: "bett", label: "🛏️ im Bett bleiben" }, { k: "tee", label: "🍵 viel Tee trinken" }, { k: "arzt", label: "🩺 zum Arzt gehen" }],
        out: {
          "ich|bett": ["Ich soll im Bett bleiben.", "I'm supposed to stay in bed.", "ich <b>soll</b> (no ending)"], "ich|tee": ["Ich soll viel Tee trinken.", "I'm supposed to drink lots of tea."], "ich|arzt": ["Ich soll zum Arzt gehen.", "I'm supposed to see a doctor."],
          "du|bett": ["Du sollst im Bett bleiben!", "You're supposed to stay in bed!"], "du|tee": ["Du sollst viel Tee trinken.", "You should drink lots of tea."], "du|arzt": ["Du sollst zum Arzt gehen!", "You should go to the doctor!"],
          "tomas|bett": ["Tomás soll drei Tage im Bett bleiben.", "Tomás is supposed to stay in bed for three days."], "tomas|tee": ["Tomás soll viel Tee trinken.", "Tomás should drink lots of tea."], "tomas|arzt": ["Tomás soll morgen zum Arzt gehen.", "Tomás is to go to the doctor tomorrow."],
          "frage|bett": ["Soll ich im Bett bleiben?", "Should I stay in bed?"], "frage|tee": ["Soll ich dir einen Tee machen?", "Shall I make you a tea?", "offering help"], "frage|arzt": ["Soll ich einen Arzt rufen?", "Shall I call a doctor?"]
        }
      }
    }
  ],

  expressions: [
    { fn: "Nach dem Befinden fragen", fnEn: "asking how someone is", icon: "🤒", items: [
      ["Was fehlt dir / Ihnen?", "What's the matter (with you)?", "std", true],
      ["Was hast du denn?", "What's wrong?", "du"],
      ["Du siehst nicht gut aus.", "You don't look well.", "du"],
      ["Seit wann haben Sie die Schmerzen?", "How long have you had the pain?", "sie"]
    ] },
    { fn: "Schmerzen beschreiben", fnEn: "describing pain", icon: "😣", items: [
      ["Mein Kopf / Mein Bauch tut weh.", "My head / stomach hurts.", "std", true],
      ["Meine Füße tun weh.", "My feet hurt.", "std", true],
      ["Ich habe Fieber / Husten / Schnupfen.", "I have a temperature / a cough / a cold.", "std", true],
      ["Mir geht es nicht gut. / Mir ist schlecht.", "I don't feel well. / I feel sick.", "std", true]
    ] },
    { fn: "Ratschläge geben", fnEn: "giving advice", icon: "💡", items: [
      ["Bleiben Sie im Bett! / Trinken Sie viel!", "Stay in bed! / Drink a lot!", "sie", true],
      ["Nehmen Sie doch einen Tee mit Honig!", "Why don't you have tea with honey!", "sie"],
      ["Geh doch zum Arzt!", "Why don't you go to the doctor!", "du"],
      ["Der Arzt sagt, ich soll …", "The doctor says I should …", "std", true]
    ] },
    { fn: "Wünschen", fnEn: "wishing", icon: "💐", items: [
      ["Gute Besserung!", "Get well soon!", "std", true],
      ["Werd schnell wieder gesund!", "Get well quickly!", "du"]
    ] }
  ],

  sounds: {
    intro: "<b>ch</b> has two sounds: after <b>a, o, u, au</b> it's rough, from the back of the throat ([[der Bauch]], [[auch]], [[noch]]); after other letters it's soft ([[ich]], [[nicht]], [[möchte]]). And long vs short vowels: [[der Fuß]] (long u) vs [[der Fluss]] (short u).",
    letters: [
      { l: "ach-Laut", name: "[x] · Bauch", tip: "Rough, like Scottish ‘loch’, after a / o / u / au: [[der Bauch]], [[auch]], [[das Buch]], [[noch]].", ex: ["der Bauch", "auch", "noch", "das Buch"] },
      { l: "ich-Laut", name: "[ç] · ich", tip: "Soft hiss after e / i / ä / ö / ü / eu and consonants: [[ich]], [[nicht]], [[schlecht]], [[die Bäuche]]: plural changes the sound!", ex: ["ich", "schlecht", "nicht", "die Bäuche"] },
      { l: "ß · ss", name: "long / short", tip: "After a long vowel ß, after a short one ss: [[der Fuß]] (long) · [[der Fluss]] (short) · [[die Füße]].", ex: ["der Fuß", "die Füße", "der Fluss", "Grüße"] }
    ],
    pairs: [
      { a: ["der Bauch", "the belly"], b: ["die Bäuche", "the bellies"], note: "ach / ich" },
      { a: ["Mein Kopf tut weh.", "My head hurts."], b: ["Meine Füße tun weh.", "My feet hurt."], note: "tut / tun" },
      { a: ["der Fuß", "the foot"], b: ["der Fluss", "the river"], note: "long / short" },
      { a: ["Trinken Sie Tee?", "Do you drink tea?"], b: ["Trinken Sie Tee!", "Drink tea!"], note: "question / imperative" },
      { a: ["ich soll", "I should"], b: ["ich will", "I want"], note: "" }
    ]
  },
  classify: {
    label: "👂 Frage oder Ratschlag?", q: "Listen to the intonation: is it a question ↗ or an instruction ↘?",
    options: ["❓ Frage", "❗ Imperativ"],
    items: [{ say: "Trinken Sie viel Wasser?", a: 0 }, { say: "Trinken Sie viel Wasser!", a: 1 }, { say: "Bleiben Sie zu Hause!", a: 1 }, { say: "Bleiben Sie zu Hause?", a: 0 }, { say: "Nehmen Sie die Tabletten!", a: 1 }, { say: "Rauchen Sie?", a: 0 }, { say: "Gehen Sie doch spazieren!", a: 1 }, { say: "Schlafen Sie gut?", a: 0 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Tomás hat Kopfschmerzen und Halsschmerzen.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Was soll Tomás machen?", options: ["nach Hause gehen und ins Bett", "Sport machen", "Hausaufgaben machen"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Tomás war schon oft in der Praxis.", ok: false, explain: "« Das ist das erste Mal. »" },
    { type: "mcq", tag: "Dialog 2", q: "Was soll Tomás mitbringen?", options: ["die Versichertenkarte", "den Pass", "die Tabletten"], answer: 0 },
    { type: "mcq", tag: "Dialog 3", q: "Was hat Tomás?", options: ["eine Grippe", "Zahnschmerzen", "Rückenschmerzen"], answer: 0 },
    { type: "tf", tag: "Dialog 4", s: "Tomás raucht viel.", ok: false, explain: "« Ich rauche aber gar nicht! »" },
    { type: "mcq", tag: "Dialog 5", q: "Was empfiehlt Lisa?", options: ["Yoga und Pausen", "Tabletten", "mehr Arbeit"], answer: 0 },
    { type: "fill", tag: "weh tun", sentence: "Mein Rücken ___ weh.", options: ["tut", "tun", "tust"], answer: 0 },
    { type: "fill", tag: "weh tun", sentence: "Meine Augen ___ weh.", options: ["tun", "tut", "tue"], answer: 0 },
    { type: "fill", tag: "Symptome", sentence: "Ich habe ___ Fieber.", options: ["–", "ein", "einen"], answer: 0, explain: "Ich habe Fieber (no article)." },
    { type: "fill", tag: "Imperativ", sentence: "___ Sie viel Tee!", options: ["Trinken", "Trinkt", "Trink"], answer: 0 },
    { type: "fill", tag: "Imperativ", sentence: "Machen Sie bitte den Mund ___!", options: ["auf", "an", "ab"], answer: 0 },
    { type: "fill", tag: "Imperativ", sentence: "___ Sie vorsichtig!", options: ["Seien", "Sind", "Sein"], answer: 0 },
    { type: "fill", tag: "sollen", sentence: "Der Arzt sagt, ich ___ im Bett bleiben.", options: ["soll", "sollt", "solle"], answer: 0 },
    { type: "fill", tag: "sollen", sentence: "___ ich dir eine Suppe kochen?", options: ["Soll", "Sollst", "Sollen"], answer: 0 },
    { type: "fill", tag: "sollen", sentence: "Ihr ___ nicht so viel am Computer sitzen.", options: ["sollt", "sollen", "soll"], answer: 0 },
    { type: "type", tag: "Imperativ", q: "Make it an instruction: Sie / zum Arzt gehen", answers: ["Gehen Sie zum Arzt!", "Gehen Sie zum Arzt."] },
    { type: "type", tag: "sollen", q: "Report: Doctor: « Schlafen Sie viel! » → Ich ___", answers: ["Ich soll viel schlafen.", "soll viel schlafen"] },
    { type: "type", tag: "Körper", q: "Plural: der Fuß → die …", answers: ["Füße", "die Füße"] },
    { type: "reply", tag: "Wünschen", prompt: "Ich habe eine Grippe.", options: ["Oh, gute Besserung!", "Guten Appetit!", "Herzlichen Glückwunsch!"], answer: 0 },
    { type: "reply", tag: "Arzt", prompt: "Was fehlt Ihnen?", options: ["Mein Bauch tut weh.", "Mir fehlt mein Bauch.", "Ich habe einen Arzt."], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "Take the tablets three times a day.", words: ["Nehmen", "Sie", "die", "Tabletten", "dreimal", "am", "Tag."] },
    { type: "order", tag: "Bilden Sie den Satz", en: "The doctor says I should drink a lot.", words: ["Der", "Arzt", "sagt,", "ich", "soll", "viel", "trinken."] },
    { type: "mcq", tag: "Wortschatz", q: "Was passt nicht?", options: ["die Tablette", "der Kopf", "der Bauch", "der Rücken"], answer: 0 },
    { type: "mcq", tag: "Wortschatz", q: "Plural: der Zahn → die …", options: ["Zähne", "Zahne", "Zähnen"], answer: 0 },
    { type: "listen", tag: "Hören", q: "What hurts?", say: "Ich war gestern zwei Stunden joggen. Heute tun meine Beine und meine Füße weh.", options: ["legs and feet", "head and back", "arms and hands"], answer: 0 },
    { type: "listen", tag: "Hören", q: "How often should he take the tablets?", say: "Nehmen Sie die Tabletten zweimal am Tag, morgens und abends, vor dem Essen.", options: ["twice a day, before meals", "three times a day, after meals", "once a day"], answer: 0 }
  ],

  roleplays: [
    { title: "🩺 Beim Arzt", brief: "You go to the doctor with a cold and a cough. Answer the doctor's questions.", memo: ["Ich habe …", "… tut weh.", "seit …", "Wie oft soll ich …?"], partner: "m6", you: "f4",
      turns: [
        { them: "Guten Tag! Was fehlt Ihnen?", themEn: "Hello! What's the matter?", hint: "You have a cough and a headache.", you: "Guten Tag! Ich habe Husten und Kopfschmerzen.", youEn: "Hello! I have a cough and a headache." },
        { them: "Seit wann?", themEn: "Since when?", hint: "Since Monday.", you: "Seit Montag.", youEn: "Since Monday." },
        { them: "Haben Sie auch Fieber?", themEn: "Do you have a temperature too?", hint: "No, but your throat hurts.", you: "Nein, aber mein Hals tut weh.", youEn: "No, but my throat hurts." },
        { them: "Sie haben eine Erkältung. Nehmen Sie diese Tabletten.", themEn: "You have a cold. Take these tablets.", hint: "Ask how often you should take them.", you: "Wie oft soll ich die Tabletten nehmen?", youEn: "How often should I take the tablets?" }
      ] },
    { title: "📞 Ein kranker Freund", brief: "A friend is ill. Phone them, give advice and offer help.", memo: ["Was hast du?", "Geh doch …!", "Soll ich …?", "Gute Besserung!"], partner: "m1", you: "m2",
      turns: [
        { them: "Hallo … mir geht's gar nicht gut.", themEn: "Hello … I'm not feeling well at all.", hint: "Ask what's wrong.", you: "Oh nein! Was hast du denn?", youEn: "Oh no! What's wrong?" },
        { them: "Ich habe Fieber und Bauchschmerzen.", themEn: "I have a temperature and stomach ache.", hint: "Tell him to go to the doctor.", you: "Geh doch zum Arzt!", youEn: "Why don't you go to the doctor!" },
        { them: "Ja, morgen. Heute bleibe ich im Bett.", themEn: "Yes, tomorrow. Today I'm staying in bed.", hint: "Offer to bring him tea.", you: "Soll ich dir Tee bringen?", youEn: "Shall I bring you tea?" },
        { them: "Oh ja, das ist lieb!", themEn: "Oh yes, that's sweet!", hint: "Wish him well.", you: "Gern! Gute Besserung!", youEn: "Sure! Get well soon!" }
      ] }
  ],

  projekte: [
    { title: "Projekt · Unser Gesundheits-Ratgeber", intro: "Make a small class health guide: tips for common problems, written as a poster.",
      steps: [["Vorbereitung", ["Choose 4 problems: Erkältung, Kopfschmerzen, Rückenschmerzen, Stress, schlechter Schlaf…", "Collect home remedies from your countries."]], ["Durchführung", ["For each problem, write 3 tips in the Sie-imperative: [[Trinken Sie …!]] · [[Gehen Sie …!]]", "Add a ‘Hausmittel aus …’ box: [[In Nigeria trinkt man …]]"]], ["Präsentation", ["Present your tips. The class says which ones they will try.", "Report with sollen: [[Amaka sagt, wir sollen Ingwertee trinken.]]"]]],
      phrases: ["Bei Kopfschmerzen …", "Trinken / Nehmen / Machen Sie …!", "In … trinkt man …", "… sagt, wir sollen …"],
      model: { type: "card", style: "label", caption: "📋 A page from the class health guide · tap a line", title: "TIPPS BEI ERKÄLTUNG", sub: "Unser Gesundheits-Ratgeber", rows: [["🍵", "Trinken Sie viel heißen Tee!", "Trinken Sie viel heißen Tee!"], ["🛏️", "Schlafen Sie viel und bleiben Sie zu Hause.", "Schlafen Sie viel und bleiben Sie zu Hause."], ["🍲", "Essen Sie eine Hühnersuppe.", "Essen Sie eine Hühnersuppe."], ["🧣", "Ziehen Sie einen Schal an.", "Ziehen Sie einen Schal an."], ["🫚", "Hausmittel aus Nigeria: Ingwertee mit Honig", "Ein Hausmittel aus Nigeria: Ingwertee mit Honig."]], foot: "Bei hohem Fieber: Gehen Sie zum Arzt! 🩺" } }
  ],
  pruefung: {
    skill: "Lesen, Teil 3", title: "Goethe A1 reading part 3: notices at the doctor's",
    about: "Notices at a doctor's practice or pharmacy are typical in <b>Lesen Teil 3</b>: opening hours, holidays (<b>Urlaub</b>), stand-in doctors (<b>Vertretung</b>), what to bring.",
    tips: ["[[Sprechstunden]] = consultation hours, often different in the morning and afternoon.", "[[Vertretung]] = another doctor covers during the holiday.", "[[nur nach Vereinbarung]] = only with an appointment."],
    docs: [{ type: "card", style: "board", caption: "🩺 A sign on the practice door", title: "PRAXIS DR. MED. KLEIN", sub: "Allgemeinmedizin", rows: [["Mo, Di, Do", "8–12 und 15–18 Uhr"], ["Mi, Fr", "8–12 Uhr"], ["Offene Sprechstunde", "täglich 11–12 Uhr (ohne Termin)"], ["Urlaub", "22.7.–9.8. · Vertretung: Dr. Sommer, Lindenstr. 3"], ["Bitte mitbringen", "Versichertenkarte"]] }],
    items: [
      { type: "tf", s: "Am Mittwochnachmittag ist die Praxis geöffnet.", ok: false, explain: "Mi: nur 8–12 Uhr" },
      { type: "tf", s: "Von 11 bis 12 Uhr kann man ohne Termin kommen.", ok: true },
      { type: "tf", s: "Im August ist Dr. Klein die ganze Zeit im Urlaub.", ok: false, explain: "Urlaub bis 9.8." },
      { type: "tf", s: "Während des Urlaubs geht man zu Dr. Sommer.", ok: true },
      { type: "tf", s: "Man soll die Versichertenkarte mitbringen.", ok: true }
    ]
  },
  spiel: {
    title: "Körper-Quiz · which body part?",
    intro: "Read the clue: which body part is it?",
    items: [
      { type: "mcq", q: "Damit hört man.", options: ["die Ohren", "die Augen", "die Hände"], answer: 0 },
      { type: "mcq", q: "Damit sieht man.", options: ["die Augen", "die Füße", "die Ohren"], answer: 0 },
      { type: "mcq", q: "Davon hat man zehn an den Händen.", options: ["die Finger", "die Zähne", "die Beine"], answer: 0 },
      { type: "mcq", q: "Damit isst man und spricht man.", options: ["der Mund", "die Nase", "der Hals"], answer: 0 },
      { type: "mcq", q: "Da ist das Essen nach dem Essen.", options: ["im Bauch", "im Kopf", "im Rücken"], answer: 0 },
      { type: "mcq", q: "Damit läuft man.", options: ["die Beine", "die Arme", "die Schultern"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "agenda", title: "🗓️ Being ill at work in Germany · step by step", items: [
      { h: 7, m: 30, fr: "Morgens: Rufen Sie Ihren Chef an.", en: "In the morning: call your boss.", pic: "📞" },
      { h: 9, m: 0, fr: "Gehen Sie zum Arzt. Er schreibt Sie krank.", en: "Go to the doctor. He signs you off sick.", pic: "🩺" },
      { h: 11, m: 0, fr: "Die Krankmeldung geht meistens digital an die Firma.", en: "The sick note mostly goes digitally to the company.", pic: "💻" },
      { h: 11, m: 30, fr: "Holen Sie die Medikamente in der Apotheke.", en: "Get the medicine at the pharmacy.", pic: "💊" },
      { h: 12, m: 0, fr: "Bleiben Sie zu Hause und werden Sie gesund!", en: "Stay at home and get well!", pic: "🛏️" }
    ], note: "Rules can change: check with your employer what they need from you." }
  ],
  culture: [
    { icon: "💳", kind: "Landeskunde", t: "Die Krankenversicherung", d: "Health insurance is compulsory in Germany, Austria and Switzerland. In Germany most people are in a public scheme (<b>gesetzliche Krankenversicherung</b>) and show their <b>Versichertenkarte</b> at the practice. Your first stop is usually your <b>Hausarzt</b> (GP)." },
    { icon: "💊", kind: "Landeskunde", t: "Die Apotheke", d: "Many medicines, even simple ones, are sold only in a pharmacy (<b>Apotheke</b>, with a red A sign), not in supermarkets. At night and on Sundays there's always one <b>Notdienst-Apotheke</b> open nearby." },
    { icon: "🍵", kind: "Übrigens", t: "Hausmittel", d: "Germans love home remedies: herbal tea (camomile, peppermint, sage), <b>Hühnersuppe</b>, warm socks, a walk in the fresh air (<b>an die frische Luft gehen</b>). And when windows are closed all day in winter, they open them wide for a few minutes: <b>Stoßlüften</b>!" },
    { icon: "🚑", kind: "D-A-CH", t: "Notruf 112", d: "In an emergency, call <b>112</b> (ambulance and fire, everywhere in the EU and Switzerland). For non-urgent care outside surgery hours in Germany, call <b>116 117</b>. Austria's ambulance is <b>144</b>, Switzerland's too." },
    { icon: "🙃", kind: "Klischee?", t: "« Draughts make you ill! »", d: "Many Germans are convinced that a draught (<b>Durchzug</b>) gives you a cold or a stiff neck. Scientists disagree, but you'll still hear: [[Mach das Fenster zu, es zieht!]]" }
  ],
  tips: [
    { icon: "🧍", t: "tut / tun weh", d: "One body part → [[tut weh]]; several → [[tun weh]]: [[Meine Füße tun weh.]]" },
    { icon: "🩺", t: "Sie-Imperativ", d: "Verb first, then Sie, prefix at the end: [[Machen Sie den Mund auf!]]" },
    { icon: "☝️", t: "sollen = someone else's advice", d: "[[Der Arzt sagt, ich soll …]]: the idea comes from another person." }
  ],
  mistakes: [
    ["Meine Füße tut weh.", "Meine Füße tun weh.", "plural → tun"],
    ["Ich habe Kopfschmerz.", "Ich habe Kopfschmerzen.", "always plural"],
    ["Ich bin Fieber.", "Ich habe Fieber.", "haben + Fieber"],
    ["Ich bin kalt. (= I feel cold)", "Mir ist kalt.", "Dativ: mir ist …"],
    ["Sie trinken viel Tee! (advice)", "Trinken Sie viel Tee!", "imperative: verb first"],
    ["Machen Sie auf den Mund!", "Machen Sie den Mund auf!", "prefix at the end"],
    ["Ich solle im Bett bleiben.", "Ich soll im Bett bleiben.", "ich soll (no ending)"],
    ["Gute Besserung! — Danke, gleichfalls!", "Danke!", "only say gleichfalls if they're ill too"]
  ]
});
