// Lektion 16 · Ich brauche einen Termin. (Menschen A1, Modul 6, book pp. 91–94: Termine, im Hotel)
// Topic: problems in a hotel · offering and asking for help · apologising and reacting · making and moving appointments
// Grammar: temporal prepositions vor, nach, in (+ Dativ) and für (+ Akkusativ)
// Dialogues, characters and exercises are original, built on the book's topic, communication goals, grammar and vocabulary.
LESSONS.push({
  id: "l16", rubrique: 6, num: 16,
  title: "I need an appointment.",
  titleFr: "Ich brauche einen Termin.",
  pages: "Book pp. 91–94 · Termine, im Hotel",
  opener: { fr: "Wir haben hier ein Problem: Die Heizung funktioniert nicht. — Oh, das tut mir leid! In zehn Minuten kommt ein Techniker.", en: "We have a problem here: the heating isn't working. — Oh, I'm sorry! A technician will come in ten minutes." },
  hero: { scene: "hotel", staff: "Rezeptionistin", people: { "Rezeptionistin": "f7", "Herr Schulz": "m4", "Frau Schulz": "f6" } },
  situations: [
    ["🏨", "Im Hotel", "[[das Einzelzimmer]], [[die Rezeption]], [[der Schlüssel]], [[die Heizung]], [[das WLAN]], [[das Frühstück]]"],
    ["🔧", "Ein Problem", "[[Die Dusche funktioniert nicht.]] · [[Das Zimmer ist zu laut.]] · [[Wir haben hier ein Problem.]]"],
    ["🤝", "Hilfe", "offering and asking: [[Kann ich Ihnen helfen?]] · [[Könnten Sie mir bitte helfen?]] · [[Soll ich …?]]"],
    ["🙇", "Entschuldigung", "apologising and reacting: [[Entschuldigung!]] · [[Das tut mir leid.]] · [[Kein Problem!]] · [[Schon gut.]]"],
    ["📅", "Termine", "[[einen Termin vereinbaren]] · [[den Termin verschieben]] · [[in einer Woche]] · [[vor dem Kurs]] · [[nach der Arbeit]] · [[für zwei Nächte]]"]
  ],
  goals: [
    "Book a hotel room and talk to reception: [[Ich möchte ein Doppelzimmer für drei Nächte.]]",
    "Explain a problem politely: [[Die Heizung funktioniert nicht.]] · [[Im Zimmer ist es zu kalt.]]",
    "Offer help and ask for help: [[Kann ich Ihnen helfen?]] · [[Könnten Sie mir bitte …?]]",
    "Apologise and react to apologies: [[Entschuldigung, das war mein Fehler.]] — [[Kein Problem! / Schon gut.]]",
    "Make, confirm and move appointments by phone and e-mail: [[Können wir den Termin verschieben?]]",
    "Use [[vor]], [[nach]], [[in]] + Dativ and [[für]] + Akkusativ for time: [[vor einer Woche]], [[nach dem Essen]], [[in zwei Tagen]], [[für eine Nacht]]"
  ],
  glance: [
    ["🗣️", "Kommunikation", "at the hotel · problems and complaints · offering help · apologising · appointments"],
    ["🧩", "Grammatik", "vor, nach, in + Dativ · für + Akkusativ · seit"],
    ["🗂️", "Wortschatz", "hotel · rooms and equipment · appointments"],
    ["🔊", "Aussprache", "polite intonation: Könnten Sie …? · ei (Heizung) vs eu (heute)"],
    ["⭐", "The phrase to learn first", "[[Entschuldigung, können wir den Termin verschieben? — Kein Problem. Passt es Ihnen in einer Woche?]]"]
  ],

  dialogues: [
    {
      id: "d1", n: 1, title: "Checking in", titleFr: "An der Rezeption · Wir haben reserviert",
      note: "Herr and Frau Schulz arrive at the Hotel Parkblick (Lektion 13). Listen to [[für]] + Akkusativ: [[für drei Nächte]], and to hotel words.",
      scene: "hotel", staff: "Rezeptionistin", people: { "Rezeptionistin": "f7", "Herr Schulz": "m4", "Frau Schulz": "f6" },
      lines: [
        ["Rezeptionistin", "Guten Abend! Herzlich willkommen im Hotel Parkblick. Was kann ich für Sie tun?", "Good evening! Welcome to the Hotel Parkblick. What can I do for you?"],
        ["Herr Schulz", "Guten Abend. Wir haben ein Doppelzimmer reserviert, auf den Namen Schulz. Für drei Nächte.", "Good evening. We've booked a double room, in the name of Schulz. For three nights."],
        ["Rezeptionistin", "Ja, hier habe ich Sie. Zimmer 214, im zweiten Stock. Hier ist Ihr Schlüssel.", "Yes, here you are. Room 214, on the second floor. Here's your key."],
        ["Frau Schulz", "Danke. Wann gibt es Frühstück?", "Thanks. When is breakfast?"],
        ["Rezeptionistin", "Von sieben bis zehn Uhr, im Restaurant. Und das WLAN-Passwort steht auf der Karte.", "From seven to ten, in the restaurant. And the Wi-Fi password is on the card."],
        ["Herr Schulz", "Gibt es einen Aufzug? Wir haben schwere Koffer.", "Is there a lift? We have heavy suitcases."],
        ["Rezeptionistin", "Ja, gleich da links. Soll ich Ihnen mit dem Gepäck helfen?", "Yes, just there on the left. Shall I help you with your luggage?"],
        ["Frau Schulz", "Das ist sehr nett, danke!", "That's very kind, thank you!"]
      ],
      glossary: [["reservieren", "to book"], ["das Doppelzimmer", "the double room"], ["für drei Nächte", "for three nights"], ["auf den Namen …", "in the name of …"], ["das WLAN", "the Wi-Fi"], ["Soll ich Ihnen helfen?", "Shall I help you?"]]
    },
    {
      id: "d2", n: 2, title: "We have a problem", titleFr: "Am Telefon · Wir haben hier ein Problem",
      note: "One hour later, Herr Schulz calls reception. Listen to describing a problem and to [[in]] + Dativ for the future: [[in zehn Minuten]].",
      scene: "hotel", staff: "Rezeptionistin", people: { "Rezeptionistin": "f7", "Herr Schulz": "m4" }, phone: ["Rezeptionistin", "Herr Schulz"],
      lines: [
        ["Rezeptionistin", "Rezeption, guten Abend!", "Reception, good evening!"],
        ["Herr Schulz", "Guten Abend, hier ist Schulz, Zimmer 214. Wir haben hier ein Problem: Die Heizung funktioniert nicht. Es ist sehr kalt.", "Good evening, this is Schulz, room 214. We have a problem here: the heating isn't working. It's very cold."],
        ["Rezeptionistin", "Oh, das tut mir leid! Ich schicke Ihnen sofort einen Techniker. Er ist in zehn Minuten bei Ihnen.", "Oh, I'm sorry! I'll send you a technician straight away. He'll be with you in ten minutes."],
        ["Herr Schulz", "Danke. Und noch etwas: Das Fenster geht nicht zu. Und von der Straße ist es sehr laut.", "Thanks. And one more thing: the window doesn't close. And it's very noisy from the street."],
        ["Rezeptionistin", "Entschuldigen Sie bitte! Möchten Sie lieber ein anderes Zimmer? Zum Hof, da ist es ruhig.", "I do apologise! Would you rather have another room? Facing the courtyard, it's quiet there."],
        ["Herr Schulz", "Ja, das wäre super. Vielen Dank für Ihre Hilfe!", "Yes, that would be great. Thank you very much for your help!"]
      ],
      glossary: [["Die Heizung funktioniert nicht.", "The heating doesn't work."], ["Das tut mir leid.", "I'm sorry."], ["in zehn Minuten", "in ten minutes"], ["Das Fenster geht nicht zu.", "The window doesn't close."], ["Entschuldigen Sie bitte!", "I do apologise!"], ["lieber", "rather"]]
    },
    {
      id: "d3", n: 3, title: "An appointment at the hairdresser's", titleFr: "Am Telefon · Ich hätte gern einen Termin",
      note: "Lisa calls her hairdresser. Listen to making an appointment and to [[vor]] / [[nach]] + Dativ: [[vor der Arbeit]], [[nach dem Mittagessen]].",
      scene: "bureau", people: { "Friseurin": "f8", "Lisa": "f1" }, phone: ["Friseurin", "Lisa"],
      lines: [
        ["Friseurin", "Salon Schnittpunkt, guten Tag!", "Schnittpunkt salon, hello!"],
        ["Lisa", "Guten Tag, hier ist Lisa Neumann. Ich hätte gern einen Termin zum Haareschneiden.", "Hello, this is Lisa Neumann. I'd like an appointment for a haircut."],
        ["Friseurin", "Gern. Wann passt es Ihnen? Diese Woche ist leider alles voll. In einer Woche, am Dienstag?", "Sure. When suits you? This week is fully booked, I'm afraid. In a week, on Tuesday?"],
        ["Lisa", "Dienstag ist gut. Geht es vor der Arbeit? So um halb acht?", "Tuesday's fine. Is it possible before work? At about half past seven?"],
        ["Friseurin", "Tut mir leid, wir öffnen erst um neun. Aber nach der Arbeit geht es, um achtzehn Uhr?", "Sorry, we only open at nine. But after work is possible, at six p.m.?"],
        ["Lisa", "Ja, perfekt. Dann bis Dienstag um achtzehn Uhr.", "Yes, perfect. Then see you on Tuesday at six."]
      ],
      glossary: [["Ich hätte gern einen Termin.", "I'd like an appointment."], ["Wann passt es Ihnen?", "When suits you?"], ["in einer Woche", "in a week"], ["vor der Arbeit", "before work"], ["nach der Arbeit", "after work"], ["erst um neun", "not until nine"]]
    },
    {
      id: "d4", n: 4, title: "Sorry, my mistake!", titleFr: "Im Büro · Das war mein Fehler",
      note: "Jonas forgot a meeting. Listen to apologising and reacting: [[Das tut mir wirklich leid.]] — [[Schon gut.]] · [[Das kann passieren.]]",
      scene: "bureau", people: { "Frau Brandt": "f6", "Jonas": "m5" },
      lines: [
        ["Frau Brandt", "Herr Weber, wir hatten um zehn Uhr eine Besprechung. Wo waren Sie denn?", "Mr Weber, we had a meeting at ten. Where were you?"],
        ["Jonas", "Oh nein! Entschuldigung, Frau Brandt. Das habe ich total vergessen. Das tut mir wirklich leid.", "Oh no! I'm sorry, Mrs Brandt. I completely forgot. I'm really sorry."],
        ["Frau Brandt", "Na ja, schon gut. Das kann passieren. Aber wir brauchen einen neuen Termin.", "Well, never mind. It happens. But we need a new appointment."],
        ["Jonas", "Natürlich. Passt es Ihnen nach der Mittagspause, um vierzehn Uhr?", "Of course. Does after the lunch break suit you, at two?"],
        ["Frau Brandt", "Ja, das geht. Und bitte schreiben Sie es in Ihren Kalender!", "Yes, that works. And please write it in your diary!"],
        ["Jonas", "Mache ich sofort. Danke für Ihr Verständnis!", "I'll do it right away. Thank you for your understanding!"]
      ],
      glossary: [["die Besprechung", "the meeting"], ["vergessen", "to forget"], ["Das tut mir wirklich leid.", "I'm really sorry."], ["Schon gut.", "Never mind. It's OK."], ["Das kann passieren.", "It happens."], ["Danke für Ihr Verständnis!", "Thank you for your understanding!"]]
    },
    {
      id: "d5", n: 5, title: "Can we move the appointment?", titleFr: "Am Telefon · Können wir den Termin verschieben?",
      note: "Amaka has an appointment at the Bürgeramt but her train is late. Listen to [[verschieben]], [[absagen]] and [[seit]].",
      scene: "train", people: { "Amaka": "f4", "Herr Vogt": "m6" }, phone: ["Amaka", "Herr Vogt"],
      lines: [
        ["Herr Vogt", "Bürgeramt Leipzig, Vogt, guten Tag.", "Leipzig citizens' office, Vogt speaking, hello."],
        ["Amaka", "Guten Tag, hier ist Amaka Okafor. Ich habe heute um elf einen Termin, aber mein Zug steht seit zwanzig Minuten. Ich schaffe es nicht.", "Hello, this is Amaka Okafor. I have an appointment today at eleven, but my train has been stopped for twenty minutes. I won't make it."],
        ["Herr Vogt", "Kein Problem. Möchten Sie den Termin absagen oder verschieben?", "No problem. Would you like to cancel or move the appointment?"],
        ["Amaka", "Lieber verschieben, bitte. Geht es in zwei oder drei Tagen?", "Move it, please. Is it possible in two or three days?"],
        ["Herr Vogt", "Am Donnerstag um neun Uhr ist noch etwas frei. Bringen Sie bitte Ihren Pass und den Mietvertrag mit.", "On Thursday at nine there's still a slot. Please bring your passport and your rental contract."],
        ["Amaka", "Donnerstag um neun, Pass und Mietvertrag. Vielen Dank und entschuldigen Sie!", "Thursday at nine, passport and rental contract. Thank you very much, and sorry!"]
      ],
      glossary: [["seit zwanzig Minuten", "for twenty minutes (and still)"], ["Ich schaffe es nicht.", "I won't make it."], ["absagen", "to cancel"], ["verschieben", "to postpone, move"], ["frei", "free, available"], ["der Mietvertrag", "the rental contract"]]
    }
  ],

  vocab: [
    { t: "das Hotel", pl: "die Hotels", g: "n", en: "the hotel", pic: "🏨", cat: "Im Hotel" },
    { t: "die Rezeption", pl: "die Rezeptionen", g: "f", en: "the reception", pic: "🛎️", cat: "Im Hotel" },
    { t: "das Einzelzimmer", pl: "die Einzelzimmer", g: "n", en: "the single room", pic: "🛏️", cat: "Im Hotel" },
    { t: "das Doppelzimmer", pl: "die Doppelzimmer", g: "n", en: "the double room", pic: "🛌", cat: "Im Hotel" },
    { t: "die Nacht", pl: "die Nächte", g: "f", en: "the night", pic: "🌙", cat: "Im Hotel", note: "[[für zwei Nächte]]" },
    { t: "die Übernachtung", pl: "die Übernachtungen", g: "f", en: "the overnight stay", pic: "🏷️", cat: "Im Hotel" },
    { t: "die Heizung", pl: "die Heizungen", g: "f", en: "the heating", pic: "🔥", cat: "Im Hotel" },
    { t: "die Klimaanlage", pl: "die Klimaanlagen", g: "f", en: "the air conditioning", pic: "❄️", cat: "Im Hotel" },
    { t: "die Dusche", pl: "die Duschen", g: "f", en: "the shower", pic: "🚿", cat: "Im Hotel" },
    { t: "das Handtuch", pl: "die Handtücher", g: "n", en: "the towel", pic: "🧺", cat: "Im Hotel" },
    { t: "der Fernseher", pl: "die Fernseher", g: "m", en: "the TV set", pic: "📺", cat: "Im Hotel" },
    { t: "das WLAN", g: "n", en: "the Wi-Fi", pic: "📶", cat: "Im Hotel", note: "say: [[weh-lahn]]" },
    { t: "das Problem", pl: "die Probleme", g: "n", en: "the problem", pic: "⚠️", cat: "Im Hotel" },
    { t: "kaputt", en: "broken", pic: "💥", cat: "Im Hotel" },
    { t: "funktionieren", en: "to work (machine)", pic: "⚙️", cat: "Im Hotel", note: "[[Das funktioniert nicht.]]" },
    { t: "reservieren", en: "to book, reserve", pic: "📝", cat: "Im Hotel" },
    { t: "der Termin", pl: "die Termine", g: "m", en: "the appointment", pic: "📌", cat: "Termine" },
    { t: "vereinbaren", en: "to arrange (a date)", pic: "🤝", cat: "Termine", note: "[[einen Termin vereinbaren]]" },
    { t: "verschieben", en: "to postpone, move", pic: "↪️", cat: "Termine" },
    { t: "absagen", en: "to cancel", pic: "❌", cat: "Termine", note: "[[Ich sage den Termin ab.]]" },
    { t: "bestätigen", en: "to confirm", pic: "✅", cat: "Termine" },
    { t: "pünktlich", en: "on time", pic: "⏱️", cat: "Termine" },
    { t: "die Verspätung", pl: "die Verspätungen", g: "f", en: "the delay", pic: "⏳", cat: "Termine" },
    { t: "der Friseur", pl: "die Friseure", g: "m", en: "the hairdresser", pic: "💇", cat: "Termine", note: "[[die Friseurin]] · [[zum Friseur gehen]]" },
    { t: "die Besprechung", pl: "die Besprechungen", g: "f", en: "the meeting", pic: "👥", cat: "Termine" },
    { t: "das Amt", pl: "die Ämter", g: "n", en: "the (public) office", pic: "🏛️", cat: "Termine", note: "[[das Bürgeramt]]" },
    { t: "die Woche", pl: "die Wochen", g: "f", en: "the week", pic: "🗓️", cat: "Zeit", note: "[[in einer Woche]]" },
    { t: "der Monat", pl: "die Monate", g: "m", en: "the month", pic: "📆", cat: "Zeit", note: "[[vor einem Monat]]" },
    { t: "die Stunde", pl: "die Stunden", g: "f", en: "the hour", pic: "⌛", cat: "Zeit" },
    { t: "die Minute", pl: "die Minuten", g: "f", en: "the minute", pic: "⏱️", cat: "Zeit" },
    { t: "der Fehler", pl: "die Fehler", g: "m", en: "the mistake", pic: "❗", cat: "Zeit", note: "[[Das war mein Fehler.]]" },
    { t: "Entschuldigung!", en: "Sorry! / Excuse me!", pic: "🙇", cat: "Zeit" },
    { t: "Das tut mir leid.", en: "I'm sorry.", pic: "😔", cat: "Zeit" },
    { t: "Schon gut.", en: "It's OK. Never mind.", pic: "👌", cat: "Zeit" }
  ],

  grammar: [
    {
      id: "g-zeitprep",
      title: "Time with [[vor]], [[nach]], [[in]] (+ Dativ) and [[für]] (+ Akkusativ)",
      body: [
        "[[vor]] + Dativ = <b>before</b> or <b>ago</b>: [[vor dem Kurs]] (before the course) · [[vor einer Woche]] (a week ago). [[nach]] + Dativ = <b>after</b>: [[nach der Arbeit]] · [[nach dem Essen]].",
        "[[in]] + Dativ = <b>in</b> (from now, in the future): [[in zehn Minuten]] · [[in einer Woche]] · [[in zwei Tagen]]. Dativ plural: noun + <b>-n</b>: [[in zwei Tage<b>n</b>]], [[vor drei Monate<b>n</b>]].",
        "[[für]] + Akkusativ = <b>for</b> (a planned period): [[für drei Nächte]] · [[für eine Woche]] · [[für einen Monat]]. And [[seit]] + Dativ = <b>for / since</b> (started in the past, still true): [[seit zwanzig Minuten]], [[seit einem Jahr]]: German uses the <b>present tense</b>: [[Ich wohne seit einem Jahr hier.]]"
      ],
      info: [
        { type: "timeline", title: "⏳ vor · seit · jetzt · in · nach", ends: ["vorher", "jetzt", "später"], items: [
          { x: 6, fr: "vor einer Woche", en: "a week ago", pic: "⏮️" }, { x: 28, fr: "seit einem Monat", en: "for a month (still)", pic: "↔️" },
          { x: 52, fr: "jetzt", en: "now", pic: "📍" }, { x: 72, fr: "in zwei Tagen", en: "in two days", pic: "⏭️" }, { x: 92, fr: "für drei Nächte", en: "for three nights (planned)", pic: "🛏️" }
        ], note: "Careful: English ‘in’ for duration (I did it in an hour) is [[in einer Stunde]] only for the future in German." },
        { type: "gender", title: "🎨 vor / nach / in / seit + Dativ", cols: [
          { g: "m", badge: "der → dem / einem", head: "maskulin", items: [["vor einem Monat", "a month ago"], ["nach dem Kurs", "after the course"], ["seit einem Jahr", "for a year"]] },
          { g: "f", badge: "die → der / einer", head: "feminin", items: [["in einer Woche", "in a week"], ["nach der Arbeit", "after work"], ["vor einer Stunde", "an hour ago"]] },
          { g: "n", badge: "das → dem / einem", head: "neutral", items: [["nach dem Essen", "after the meal"], ["vor dem Frühstück", "before breakfast"]] },
          { g: "pl", badge: "die → den …n", head: "Plural", items: [["in zwei Tagen", "in two days"], ["vor drei Monaten", "three months ago"]] }
        ] }
      ],
      widget: {
        type: "combo", label: "When? · pick a preposition and a time",
        rows: [{ k: "vor", label: "⏮️ vor (ago / before)" }, { k: "in", label: "⏭️ in (from now)" }, { k: "nach", label: "➡️ nach (after)" }, { k: "fuer", label: "🛏️ für (a period)" }],
        cols: [{ k: "woche", label: "die Woche" }, { k: "monat", label: "der Monat" }, { k: "tage", label: "zwei Tage (Pl.)" }],
        out: {
          "vor|woche": ["vor einer Woche", "a week ago", "die → einer (Dativ)"], "vor|monat": ["vor einem Monat", "a month ago", "der → einem"], "vor|tage": ["vor zwei Tagen", "two days ago", "Dativ plural: Tage<b>n</b>"],
          "in|woche": ["in einer Woche", "in a week"], "in|monat": ["in einem Monat", "in a month"], "in|tage": ["in zwei Tagen", "in two days"],
          "nach|woche": ["nach einer Woche", "after a week"], "nach|monat": ["nach einem Monat", "after a month"], "nach|tage": ["nach zwei Tagen", "after two days"],
          "fuer|woche": ["für eine Woche", "for a week", "für + <b>Akkusativ</b>: eine"], "fuer|monat": ["für einen Monat", "for a month", "der → einen (Akk.)"], "fuer|tage": ["für zwei Tage", "for two days", "no -n: Akkusativ"]
        }
      }
    },
    {
      id: "g-problem",
      title: "Problems, help and apologies",
      body: [
        "Describe a problem: [[Die Heizung / Das WLAN / Der Fernseher funktioniert nicht.]] · [[Die Dusche ist kaputt.]] · [[Im Zimmer ist es zu kalt / laut.]] · [[Es gibt kein Handtuch.]]",
        "Offer help: [[Kann ich Ihnen helfen?]] · [[Soll ich Ihnen helfen?]] (Shall I …?) Ask for help very politely with [[könnten]]: [[Könnten Sie mir bitte ein Handtuch bringen?]]",
        "Apologise: [[Entschuldigung!]] · [[Entschuldigen Sie bitte!]] · [[Das tut mir (sehr / wirklich) leid.]] · [[Das war mein Fehler.]] React: [[Kein Problem!]] · [[Schon gut.]] · [[Das macht nichts.]] · [[Das kann passieren.]]"
      ],
      info: [
        { type: "flow", title: "🗺️ Conversation map · a complaint at reception", lanes: ["Gast", "Rezeption"], av: ["m4", "f7"], steps: [
          { s: 0, fr: "Entschuldigung, wir haben ein Problem.", en: "Excuse me, we have a problem." },
          { s: 1, fr: "Was ist denn los?", en: "What's the matter?" },
          { s: 0, fr: "Das WLAN funktioniert nicht.", en: "The Wi-Fi isn't working.", alt: ["Die Dusche ist kaputt.", "Das Zimmer ist zu laut."] },
          { s: 1, fr: "Oh, das tut mir leid! Ich schicke sofort jemanden.", en: "Oh, I'm sorry! I'll send someone right away." },
          { s: 0, fr: "Vielen Dank für Ihre Hilfe!", en: "Thank you for your help!" },
          { s: 1, fr: "Gern geschehen. Entschuldigen Sie bitte!", en: "You're welcome. I do apologise!" }
        ] },
        { type: "ladder", title: "🙇 Sorry! · from small to big", levels: [
          { name: "klein", en: "small (you bump into someone)", color: "#9bb52a", ex: ["Entschuldigung!", "Oh, Verzeihung!"] },
          { name: "mittel", en: "medium (you're late)", color: "#e8a317", ex: ["Entschuldigen Sie bitte die Verspätung.", "Tut mir leid!"] },
          { name: "groß", en: "big (you forgot a meeting)", color: "#d0263d", ex: ["Das tut mir wirklich leid.", "Das war mein Fehler."] },
          { name: "Reaktion", en: "reacting", color: "#2f6db5", ex: ["Kein Problem!", "Schon gut.", "Das kann passieren."] }
        ] }
      ],
      widget: {
        type: "sort", label: "Apologising or reacting?",
        cols: [{ k: "e", label: "🙇 sich entschuldigen", color: "#d0263d" }, { k: "r", label: "👌 reagieren", color: "#2f6db5" }],
        items: [{ t: "Das tut mir leid.", k: "e" }, { t: "Kein Problem!", k: "r" }, { t: "Das war mein Fehler.", k: "e" }, { t: "Schon gut.", k: "r" }, { t: "Entschuldigen Sie bitte!", k: "e" }, { t: "Das kann passieren.", k: "r" }, { t: "Das macht nichts.", k: "r" }, { t: "Verzeihung!", k: "e" }]
      }
    },
    {
      id: "g-termin",
      title: "Appointments: making, moving and cancelling",
      body: [
        "Make one: [[Ich hätte gern einen Termin.]] · [[Wann passt es Ihnen?]] · [[Geht es am Montag um zehn?]] · [[Haben Sie am Freitag Zeit?]]",
        "Move or cancel: [[Können wir den Termin verschieben?]] · [[Ich muss den Termin leider absagen.]] (separable: [[ab|sagen]] → [[Ich sage den Termin ab.]])",
        "Confirm: [[Dann bis Dienstag um achtzehn Uhr.]] · [[Ich bestätige den Termin am …]] In an e-mail: [[Sehr geehrte Frau …, leider kann ich am … nicht kommen. Können wir den Termin auf … verschieben?]]"
      ],
      info: [
        { type: "sms", title: "✉️ E-mail: moving an appointment · tap a line", with: "E-Mail an Frau Brandt", msgs: [
          { t: "Betreff: Besprechung am Mittwoch", en: "Subject: Meeting on Wednesday" },
          { t: "Sehr geehrte Frau Brandt,", en: "Dear Mrs Brandt," },
          { t: "leider kann ich am Mittwoch um 10 Uhr nicht zur Besprechung kommen. Ich habe einen Arzttermin.", en: "unfortunately I can't come to the meeting on Wednesday at 10. I have a doctor's appointment." },
          { t: "Können wir den Termin verschieben? Am Donnerstag nach der Mittagspause habe ich Zeit.", en: "Can we move the appointment? On Thursday after the lunch break I'm free." },
          { t: "Vielen Dank für Ihr Verständnis! Mit freundlichen Grüßen, Jonas Weber", en: "Thank you for your understanding! Kind regards, Jonas Weber" }
        ], note: "Formal e-mail: [[Sehr geehrte Frau …]] / [[Sehr geehrter Herr …]], comma, then start with a <b>small</b> letter. End: [[Mit freundlichen Grüßen]]." },
        { type: "card", style: "receipt", caption: "🗓️ Lisa's week · tap a line", title: "TERMINE", sub: "KW 12", rows: [["Mo 9:00", "Zahnarzt", "Am Montag um neun habe ich einen Termin beim Zahnarzt."], ["Di 18:00", "Friseur (nach der Arbeit)", "Am Dienstag nach der Arbeit gehe ich zum Friseur."], ["Mi 10:00", "Besprechung → verschoben", "Die Besprechung am Mittwoch ist verschoben."], ["Do 14:00", "Besprechung (neu)", "Die neue Besprechung ist am Donnerstag um vierzehn Uhr."], ["Fr 19:30", "Kino mit Jonas – abgesagt", "Das Kino am Freitag ist abgesagt."]], foot: "KW = Kalenderwoche (week number)" }
      ],
      widget: { type: "date", label: "Termine · dates and days" }
    }
  ],

  expressions: [
    { fn: "Im Hotel", fnEn: "at the hotel", icon: "🏨", items: [
      ["Ich habe ein Zimmer reserviert, auf den Namen …", "I've booked a room in the name of …", "std", true],
      ["Ich möchte ein Einzelzimmer / Doppelzimmer für … Nächte.", "I'd like a single / double room for … nights.", "std", true],
      ["Ist das Frühstück inklusive?", "Is breakfast included?", "std"],
      ["Wann muss ich das Zimmer verlassen?", "When do I have to check out?", "std"]
    ] },
    { fn: "Ein Problem beschreiben", fnEn: "describing a problem", icon: "🔧", items: [
      ["Wir haben hier ein Problem.", "We have a problem here.", "std", true],
      ["Die Heizung / Die Dusche funktioniert nicht.", "The heating / shower doesn't work.", "std", true],
      ["Im Zimmer ist es zu laut / zu kalt.", "It's too noisy / cold in the room.", "std"],
      ["Könnten Sie mir bitte ein Handtuch bringen?", "Could you please bring me a towel?", "sie", true]
    ] },
    { fn: "Hilfe anbieten", fnEn: "offering help", icon: "🤝", items: [
      ["Kann ich Ihnen helfen?", "Can I help you?", "sie", true],
      ["Soll ich Ihnen helfen?", "Shall I help you?", "sie"],
      ["Das ist sehr nett, danke!", "That's very kind, thanks!", "std", true]
    ] },
    { fn: "Sich entschuldigen und reagieren", fnEn: "apologising", icon: "🙇", items: [
      ["Entschuldigung! / Entschuldigen Sie bitte!", "Sorry! / I do apologise!", "std", true],
      ["Das tut mir (wirklich) leid.", "I'm (really) sorry.", "std", true],
      ["Kein Problem! / Schon gut. / Das kann passieren.", "No problem! / Never mind. / It happens.", "std", true]
    ] },
    { fn: "Termine", fnEn: "appointments", icon: "📅", items: [
      ["Ich hätte gern einen Termin.", "I'd like an appointment.", "std", true],
      ["Wann passt es Ihnen?", "When suits you?", "sie", true],
      ["Können wir den Termin verschieben?", "Can we move the appointment?", "std", true],
      ["Ich muss den Termin leider absagen.", "Unfortunately I have to cancel the appointment.", "std"]
    ] }
  ],

  sounds: {
    intro: "Polite requests rise gently and stress the key words: [[KÖNNten Sie mir bitte HELfen?]] Also watch two diphthongs: <b>ei</b> sounds like ‘eye’ ([[die Heizung]], [[leider]]) and <b>eu / äu</b> like ‘oy’ ([[heute]], [[neun]]).",
    letters: [
      { l: "ei", name: "[aɪ] · Heizung", tip: "Like ‘eye’: [[die Heizung]], [[leider]], [[frei]], [[zwei Nächte]].", ex: ["die Heizung", "leider", "frei", "zwei Nächte"] },
      { l: "eu · äu", name: "[ɔʏ] · heute", tip: "Like ‘oy’ in ‘boy’: [[heute]], [[neun]], [[der Euro]], [[die Häuser]].", ex: ["heute", "neun", "der Euro", "die Häuser"] },
      { l: "Intonation", name: "polite ↗", tip: "Polite questions go up at the end and sound friendly: [[Könnten Sie mir bitte helfen?]] · [[Wann passt es Ihnen?]]", ex: ["Könnten Sie mir bitte helfen?", "Wann passt es Ihnen?", "Kann ich Ihnen helfen?", "Soll ich Ihnen helfen?"] }
    ],
    pairs: [
      { a: ["vor einer Woche", "a week ago"], b: ["in einer Woche", "in a week"], note: "past / future" },
      { a: ["vor dem Essen", "before the meal"], b: ["nach dem Essen", "after the meal"], note: "vor / nach" },
      { a: ["für eine Woche", "for a week"], b: ["seit einer Woche", "for a week (still)"], note: "für / seit" },
      { a: ["leider", "unfortunately"], b: ["Lieder", "songs"], note: "ei / ie" },
      { a: ["absagen", "cancel"], b: ["verschieben", "postpone"], note: "" }
    ]
  },
  classify: {
    label: "👂 Vergangenheit oder Zukunft?", q: "Listen: is the time in the past (vor) or in the future (in)?",
    options: ["⏮️ past", "⏭️ future"],
    items: [{ say: "Vor einer Woche war ich in Berlin.", a: 0 }, { say: "In einer Woche fahre ich nach Berlin.", a: 1 }, { say: "Der Techniker kommt in zehn Minuten.", a: 1 }, { say: "Er hat vor zehn Minuten angerufen.", a: 0 }, { say: "Vor drei Jahren bin ich umgezogen.", a: 0 }, { say: "In drei Tagen habe ich Geburtstag.", a: 1 }, { say: "In einem Monat ist der Kurs zu Ende.", a: 1 }, { say: "Vor einem Monat hat der Kurs begonnen.", a: 0 }]
  },

  practice: [
    { type: "tf", tag: "Dialog 1", s: "Herr und Frau Schulz bleiben drei Nächte.", ok: true },
    { type: "mcq", tag: "Dialog 1", q: "Wann gibt es Frühstück?", options: ["von sieben bis zehn Uhr", "von sechs bis neun Uhr", "ab zehn Uhr"], answer: 0 },
    { type: "tf", tag: "Dialog 2", s: "Die Dusche im Zimmer 214 ist kaputt.", ok: false, explain: "Die Heizung funktioniert nicht, das Fenster geht nicht zu." },
    { type: "mcq", tag: "Dialog 2", q: "Was bekommen Herr und Frau Schulz?", options: ["ein anderes Zimmer zum Hof", "ein Handtuch", "ein Frühstück gratis"], answer: 0 },
    { type: "mcq", tag: "Dialog 3", q: "Wann hat Lisa den Termin beim Friseur?", options: ["Dienstag, 18 Uhr", "Dienstag, 7:30 Uhr", "Montag, 18 Uhr"], answer: 0 },
    { type: "tf", tag: "Dialog 4", s: "Jonas hat die Besprechung vergessen.", ok: true },
    { type: "tf", tag: "Dialog 5", s: "Amaka sagt den Termin ab.", ok: false, explain: "Sie verschiebt ihn auf Donnerstag." },
    { type: "fill", tag: "vor / in / nach", sentence: "Der Techniker kommt ___ zehn Minuten.", options: ["in", "vor", "seit"], answer: 0 },
    { type: "fill", tag: "vor / in / nach", sentence: "Ich habe ___ einer Woche angerufen.", options: ["vor", "in", "für"], answer: 0 },
    { type: "fill", tag: "vor / in / nach", sentence: "___ der Arbeit gehe ich zum Friseur.", options: ["Nach", "In", "Für"], answer: 0 },
    { type: "fill", tag: "Dativ", sentence: "Wir sehen uns in zwei ___.", options: ["Tagen", "Tage", "Tag"], answer: 0 },
    { type: "fill", tag: "Dativ", sentence: "Vor ___ Monat bin ich umgezogen.", options: ["einem", "einen", "einer"], answer: 0 },
    { type: "fill", tag: "für", sentence: "Wir möchten ein Zimmer für ___ Woche.", options: ["eine", "einer", "einem"], answer: 0 },
    { type: "fill", tag: "seit", sentence: "Ich wohne ___ einem Jahr in Leipzig.", options: ["seit", "vor", "für"], answer: 0 },
    { type: "fill", tag: "Termin", sentence: "Können wir den Termin ___?", options: ["verschieben", "verschoben", "schieben ver"], answer: 0 },
    { type: "fill", tag: "Termin", sentence: "Ich sage den Termin leider ___.", options: ["ab", "an", "aus"], answer: 0 },
    { type: "type", tag: "Zeit", q: "Translate: in two weeks", answers: ["in zwei Wochen"] },
    { type: "type", tag: "Zeit", q: "Translate: three days ago", answers: ["vor drei Tagen"] },
    { type: "reply", tag: "Entschuldigung", prompt: "Entschuldigung, ich bin zu spät!", options: ["Schon gut. Kein Problem.", "Gern geschehen!", "Gute Reise!"], answer: 0 },
    { type: "reply", tag: "Hotel", prompt: "Die Heizung funktioniert nicht.", options: ["Oh, das tut mir leid. Ich schicke sofort einen Techniker.", "Das macht nichts.", "Ja, sie ist kaputt, danke."], answer: 0 },
    { type: "reply", tag: "Hilfe", prompt: "Soll ich Ihnen mit dem Koffer helfen?", options: ["Das ist sehr nett, danke!", "Ja, ich helfe Ihnen.", "Kein Problem!"], answer: 0 },
    { type: "order", tag: "Bilden Sie den Satz", en: "Can we move the appointment?", words: ["Können", "wir", "den", "Termin", "verschieben?"] },
    { type: "order", tag: "Bilden Sie den Satz", en: "I'd like a double room for two nights.", words: ["Ich", "möchte", "ein", "Doppelzimmer", "für", "zwei", "Nächte."] },
    { type: "mcq", tag: "Wortschatz", q: "Was passt nicht?", options: ["der Termin", "die Dusche", "die Heizung", "das Handtuch"], answer: 0, explain: "The others are things in a hotel room." },
    { type: "listen", tag: "Hören", q: "What's the problem?", say: "Guten Morgen, Zimmer 108. Das WLAN funktioniert leider nicht.", options: ["The Wi-Fi doesn't work.", "The heating doesn't work.", "There's no towel."], answer: 0 },
    { type: "listen", tag: "Hören", q: "When is the new appointment?", say: "Am Montag geht es leider nicht. Wir verschieben den Termin auf Mittwoch um halb drei.", options: ["Wednesday 2:30", "Monday 2:30", "Wednesday 3:30"], answer: 0 }
  ],

  roleplays: [
    { title: "🏨 Ein Problem im Hotel", brief: "You're a hotel guest. The shower in your room doesn't work and there are no towels. Call reception.", memo: ["Wir haben hier ein Problem.", "… funktioniert nicht.", "Könnten Sie bitte …?", "Vielen Dank für Ihre Hilfe!"], partner: "f7", you: "m3",
      turns: [
        { them: "Rezeption, guten Abend!", themEn: "Reception, good evening!", hint: "Say who you are (room 305) and that there's a problem.", you: "Guten Abend, Zimmer 305. Wir haben hier ein Problem.", youEn: "Good evening, room 305. We have a problem here." },
        { them: "Was ist denn los?", themEn: "What's the matter?", hint: "The shower doesn't work.", you: "Die Dusche funktioniert nicht.", youEn: "The shower doesn't work." },
        { them: "Oh, das tut mir leid! Der Techniker kommt in fünfzehn Minuten.", themEn: "Oh, I'm sorry! The technician is coming in fifteen minutes.", hint: "Ask politely for towels.", you: "Danke. Und könnten Sie uns bitte Handtücher bringen?", youEn: "Thanks. And could you bring us towels, please?" },
        { them: "Natürlich, sofort!", themEn: "Of course, right away!", hint: "Thank her for her help.", you: "Vielen Dank für Ihre Hilfe!", youEn: "Thank you for your help!" }
      ] },
    { title: "📅 Termin verschieben", brief: "You can't go to your appointment at the doctor's tomorrow. Phone and move it.", memo: ["Ich habe morgen einen Termin.", "Können wir den Termin verschieben?", "in einer Woche / nach der Arbeit"], partner: "f8", you: "f1",
      turns: [
        { them: "Praxis Dr. Klein, guten Tag!", themEn: "Dr Klein's practice, hello!", hint: "Say your name and that you have an appointment tomorrow at 9.", you: "Guten Tag, hier ist Lisa Neumann. Ich habe morgen um neun einen Termin.", youEn: "Hello, this is Lisa Neumann. I have an appointment tomorrow at nine." },
        { them: "Ja, richtig.", themEn: "Yes, that's right.", hint: "Apologise and ask to move it.", you: "Es tut mir leid, ich kann nicht kommen. Können wir den Termin verschieben?", youEn: "I'm sorry, I can't come. Can we move the appointment?" },
        { them: "Kein Problem. Geht es in einer Woche, am Mittwoch?", themEn: "No problem. Is it possible in a week, on Wednesday?", hint: "Yes, but after work, at 5 p.m.", you: "Ja, aber nach der Arbeit, um siebzehn Uhr?", youEn: "Yes, but after work, at 5 p.m.?" },
        { them: "Das geht. Also Mittwoch um siebzehn Uhr.", themEn: "That works. So Wednesday at five.", hint: "Confirm and thank her.", you: "Prima, Mittwoch um siebzehn Uhr. Vielen Dank!", youEn: "Great, Wednesday at five. Thanks a lot!" }
      ] }
  ],

  projekte: [
    { title: "Projekt · Hotelbewertungen", intro: "Write a short online review of a (real or invented) hotel: what was good, what was a problem, how the staff reacted.",
      steps: [["Vorbereitung", ["Invent a hotel: name, city, price per night.", "Think of 2 positive points and 1–2 problems."]], ["Durchführung", ["Write 5–6 sentences in the Perfekt: [[Wir waren drei Nächte im …]]", "Describe the problem and the reaction: [[Die Heizung hat nicht funktioniert, aber …]]", "Give stars ⭐ (1–5)."]], ["Präsentation", ["Read the reviews aloud.", "The class chooses the best and the worst hotel."]]],
      phrases: ["Wir waren … Nächte im Hotel …", "Das Zimmer war …", "… hat nicht funktioniert.", "Das Personal war sehr nett / unfreundlich."],
      model: { type: "card", style: "receipt", caption: "⭐ A hotel review · tap a line", title: "HOTEL PARKBLICK ⭐⭐⭐⭐", sub: "Bewertung von G. Schulz, Hamburg", rows: [["Aufenthalt", "3 Nächte, Doppelzimmer", "Wir waren drei Nächte im Doppelzimmer."], ["Lage", "sehr gut, zentral", "Die Lage ist sehr gut, ganz zentral."], ["Problem", "Heizung kaputt, Zimmer laut", "Am ersten Abend war die Heizung kaputt und das Zimmer war laut."], ["Service", "super! neues Zimmer in 10 Min.", "Der Service war super: In zehn Minuten hatten wir ein neues Zimmer."], ["Frühstück", "lecker, viel Auswahl", "Das Frühstück war lecker."]], foot: "Wir kommen gern wieder! 😊" } }
  ],
  pruefung: {
    skill: "Schreiben, Teil 2", title: "Goethe A1 writing part 2: a formal message",
    about: "In <b>Schreiben Teil 2</b> the message can also be <b>formal</b>: to a hotel, a school, a doctor, your landlord. You must cover three points and use <b>Sie</b>.",
    tips: ["Formal opening: [[Sehr geehrte Damen und Herren,]] (unknown person) or [[Sehr geehrte Frau …, / Sehr geehrter Herr …,]].", "Closing: [[Mit freundlichen Grüßen]] + your full name.", "Use polite forms: [[Könnten Sie …?]] · [[Ich hätte gern …]] · [[leider]]."],
    docs: [{ type: "card", style: "label", caption: "📝 The task", title: "AUFGABE", sub: "You have an appointment at a language school on Friday but can't come. Write to the school.", rows: [["1", "Entschuldigen Sie sich."], ["2", "Warum können Sie nicht?"], ["3", "Bitten Sie um einen neuen Termin."]], foot: "about 30 words" }],
    items: [
      { type: "mcq", q: "Opening:", options: ["Sehr geehrte Damen und Herren,", "Hallo Schule,", "Liebe Damen und Herren!"], answer: 0 },
      { type: "mcq", q: "Point 1:", options: ["Leider kann ich am Freitag nicht zum Termin kommen. Entschuldigung!", "Ich komme Freitag nicht, kein Problem.", "Am Freitag habe ich gekommen nicht."], answer: 0 },
      { type: "mcq", q: "Point 2:", options: ["Ich muss für zwei Tage nach Berlin fahren.", "Ich muss für zwei Tagen nach Berlin fahren.", "Ich fahre vor zwei Tagen nach Berlin."], answer: 0 },
      { type: "mcq", q: "Point 3:", options: ["Könnten Sie mir bitte einen neuen Termin geben?", "Geben Sie mir neuen Termin!", "Ich will Termin."], answer: 0 },
      { type: "mcq", q: "Closing:", options: ["Mit freundlichen Grüßen, Amaka Okafor", "Liebe Grüße, Amaka", "Tschüs!"], answer: 0 }
    ]
  },
  spiel: {
    title: "Zeitreise · ago, in, after or for?",
    intro: "Choose the German that matches the English.",
    items: [
      { type: "mcq", q: "a month ago", options: ["vor einem Monat", "in einem Monat", "für einen Monat"], answer: 0 },
      { type: "mcq", q: "in an hour", options: ["in einer Stunde", "vor einer Stunde", "nach einer Stunde"], answer: 0 },
      { type: "mcq", q: "for two nights (hotel)", options: ["für zwei Nächte", "seit zwei Nächten", "vor zwei Nächten"], answer: 0 },
      { type: "mcq", q: "after the course", options: ["nach dem Kurs", "vor dem Kurs", "in dem Kurs"], answer: 0 },
      { type: "mcq", q: "I've lived here for a year.", options: ["Ich wohne seit einem Jahr hier.", "Ich wohne für ein Jahr hier.", "Ich wohne vor einem Jahr hier."], answer: 0 },
      { type: "mcq", q: "before breakfast", options: ["vor dem Frühstück", "vor das Frühstück", "nach dem Frühstück"], answer: 0 }
    ]
  },

  cultureInfo: [
    { type: "signs", title: "🏨 Hotel signs · tap a sign", items: [
      { pic: "🚭", type: "no", fr: "Nichtraucherzimmer", en: "non-smoking room" }, { pic: "🐕", type: "ok", fr: "Hunde willkommen", en: "dogs welcome" },
      { pic: "🛎️", type: "ok", fr: "Rezeption 24 Stunden geöffnet", en: "reception open 24 hours" }, { pic: "🔕", type: "no", fr: "Bitte nicht stören", en: "do not disturb" },
      { pic: "🥐", type: "ok", fr: "Frühstück 7–10 Uhr", en: "breakfast 7–10" }, { pic: "🧳", type: "ok", fr: "Gepäckaufbewahrung", en: "left luggage" }
    ] }
  ],
  culture: [
    { icon: "⏱️", kind: "Landeskunde", t: "Pünktlichkeit", d: "In German-speaking countries, being on time for appointments is important. If you'll be more than five minutes late, call or text. For doctors and offices, cancel at least 24 hours before; some private practices charge a fee if you don't come." },
    { icon: "🏛️", kind: "Landeskunde", t: "Termine beim Amt", d: "For most offices (<b>Bürgeramt</b>, <b>Ausländerbehörde</b>), you need a <b>Termin</b>, usually booked online. Bring all documents (passport, rental contract, the <b>Wohnungsgeberbestätigung</b> from your landlord). Free slots can be rare in big cities: book early!" },
    { icon: "✉️", kind: "Übrigens", t: "Formal e-mails", d: "Start with [[Sehr geehrte Frau Müller,]] and continue with a small letter. End with [[Mit freundlichen Grüßen]]. Use the title if someone has one: [[Sehr geehrter Herr Dr. Klein]]." },
    { icon: "🇨🇭", kind: "D-A-CH", t: "Grüezi and Servus", d: "At a Swiss hotel reception you'll hear [[Grüezi]], in Austria [[Grüß Gott]] or [[Servus]] (informal). Austrian hotels often have <b>Halbpension</b> (breakfast and dinner included)." },
    { icon: "🙃", kind: "Klischee?", t: "« Germans never apologise. »", d: "Germans may be direct, but [[Entschuldigung]] and [[Tut mir leid]] are used all the time, and [[Kein Problem]] / [[Schon gut]] are the standard friendly reactions." }
  ],
  tips: [
    { icon: "⏳", t: "vor = ago", d: "[[vor einer Woche]] = a week ago. Never use ‘vor’ after the time like English." },
    { icon: "🔁", t: "seit + present", d: "[[Ich lerne seit einem Jahr Deutsch.]] = I have been learning for a year (still)." },
    { icon: "🙏", t: "könnten = extra polite", d: "[[Könnten Sie mir bitte helfen?]] is softer than [[Können Sie …?]]" }
  ],
  mistakes: [
    ["eine Woche vor", "vor einer Woche", "vor before the time"],
    ["in zwei Tage", "in zwei Tagen", "Dativ plural -n"],
    ["für einer Woche", "für eine Woche", "für + Akkusativ"],
    ["Ich wohne hier für ein Jahr. (still)", "Ich wohne seit einem Jahr hier.", "seit + present"],
    ["Die Heizung arbeitet nicht.", "Die Heizung funktioniert nicht.", "machines: funktionieren"],
    ["Ich sage ab den Termin.", "Ich sage den Termin ab.", "prefix at the end"],
    ["Es tut mich leid.", "Es tut mir leid.", "mir (Dativ)"],
    ["Sehr geehrte Frau Brandt, Leider …", "Sehr geehrte Frau Brandt, leider …", "small letter after the comma"]
  ]
});
