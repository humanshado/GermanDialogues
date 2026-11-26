// Modul 6 · Modultest « Termine, Pläne, Gesundheit » (Lektionen 16–18, book pp. 91–106)
// Original test, Goethe A1 style: one point per item, answers explained. Covers l16, l17, l18.
window.TEST = {
  id: "m6-test", rubrique: 6, after: 18,
  title: "Modul 6 test · Appointments, plans, health",
  titleFr: "Modultest 6 · Termine, Pläne, Gesundheit",
  covers: ["l16", "l17", "l18"],
  pages: "Lektionen 16–18 · book pp. 91–106",
  intro: "Do the whole test without looking anything up, then check each section. Section 5 is a Goethe A1-style listening task (phone messages), section 6 a reading task (an e-mail). Your results list the Lektionen to revise before Modul 7.",
  sections: [
    { id: "s1", type: "choose", marks: 8, instr: "Was sagen Sie?", instrEn: "What do you say in each situation? Choose the best answer.",
      items: [
        { s: "The heating in your hotel room doesn't work. You call reception.", o: ["Die Heizung funktioniert nicht.", "Die Heizung arbeitet nicht.", "Die Heizung ist nicht gegangen."], a: 0, lesson: "l16" },
        { s: "You can't come to an appointment and want a new date.", o: ["Können wir den Termin verschieben?", "Können wir den Termin absagen gehen?", "Ich verschiebe Sie."], a: 0, lesson: "l16" },
        { s: "A colleague apologises for being late. You're fine with it.", o: ["Schon gut, kein Problem.", "Das tut mir leid.", "Entschuldigung!"], a: 0, lesson: "l16" },
        { s: "You tell a friend your plan for next year.", o: ["Nächstes Jahr will ich nach Kanada reisen.", "Nächstes Jahr ich will nach Kanada reisen.", "Nächstes Jahr will ich reisen nach Kanada will."], a: 0, lesson: "l17" },
        { s: "You order politely in a café.", o: ["Ich möchte einen Tee, bitte.", "Ich will einen Tee.", "Ich soll einen Tee."], a: 0, lesson: "l17" },
        { s: "You ask a doctor how often to take the tablets.", o: ["Wie oft soll ich die Tabletten nehmen?", "Wie oft will ich die Tabletten?", "Wann nehmen Sie Tabletten?"], a: 0, lesson: "l18" },
        { s: "Your friend has a cold.", o: ["Gute Besserung!", "Gute Reise!", "Guten Appetit!"], a: 0, lesson: "l18" },
        { s: "You advise a stranger (formal) to see a doctor.", o: ["Gehen Sie doch zum Arzt!", "Geh doch zum Arzt, Sie!", "Sie gehen zum Arzt doch!"], a: 0, lesson: "l18" }
      ] },
    { id: "s2", type: "type", marks: 10, instr: "Ergänzen Sie.", instrEn: "Type the missing word.",
      items: [
        { p: "Der Techniker kommt ___ zehn Minuten. (= in ten minutes)", a: "in", lesson: "l16" },
        { p: "Ich war ___ einer Woche beim Friseur. (= a week ago)", a: "vor", lesson: "l16" },
        { p: "Wir möchten ein Zimmer ___ drei Nächte.", a: "für", lesson: "l16" },
        { p: "Ich sage den Termin leider ___. (absagen)", a: "ab", lesson: "l16" },
        { p: "Was ___ du später werden? (wollen)", a: "willst", lesson: "l17" },
        { p: "Ich fahre mit ___ Schwester. (meine)", a: "meiner", lesson: "l17" },
        { p: "Sie fährt ohne ___ Mann. (ihr)", a: "ihren", lesson: "l17" },
        { p: "Meine Füße ___ weh.", a: "tun", lesson: "l18" },
        { p: "Der Arzt sagt, ich ___ viel trinken. (sollen)", a: "soll", lesson: "l18" },
        { p: "___ Sie den Mund auf! (machen)", a: "Machen", lesson: "l18" }
      ] },
    { id: "s3", type: "dialogue", marks: 6, instr: "Ergänzen Sie die Dialoge.", instrEn: "Choose the line that completes each mini-dialogue.",
      items: [
        { lines: [["A", "Wann passt es Ihnen?"], ["B", "___"]], o: ["Am Dienstag nach der Arbeit.", "Vor einer Woche.", "Es passt mir Dienstag gefällt."], a: 0, lesson: "l16" },
        { lines: [["A", "Soll ich Ihnen mit dem Koffer helfen?"], ["B", "___"]], o: ["Das ist sehr nett, danke!", "Ja, ich helfe Ihnen.", "Schon gut."], a: 0, lesson: "l16" },
        { lines: [["A", "Was ist dein Traum?"], ["B", "___"]], o: ["Ich will einmal ein Haus am Meer haben.", "Ich habe gestern geträumt.", "Mein Traum ist müde."], a: 0, lesson: "l17" },
        { lines: [["A", "Ich will die Prüfung schaffen!"], ["B", "___"]], o: ["Du schaffst das! Viel Glück!", "Gute Besserung!", "Das tut mir leid."], a: 0, lesson: "l17" },
        { lines: [["A", "Was fehlt Ihnen?"], ["B", "___"]], o: ["Ich habe Fieber und Husten.", "Mir fehlt nichts Fieber.", "Ich fehle Husten."], a: 0, lesson: "l18" },
        { lines: [["A", "Mein Rücken tut so weh."], ["B", "___"]], o: ["Mach doch mal eine Pause!", "Machen doch Pause!", "Du machst Pause, doch."], a: 0, lesson: "l18" }
      ] },
    { id: "s4", type: "match", marks: 6, instr: "Was passt zusammen?", instrEn: "Match each problem with the best advice.",
      items: [
        { a: "Ich habe Kopfschmerzen.", b: "Trinken Sie viel Wasser.", lesson: "l18" }, { a: "Mein Rücken tut weh.", b: "Machen Sie doch Yoga.", lesson: "l18" }, { a: "Ich bin erkältet.", b: "Trinken Sie Tee mit Honig.", lesson: "l18" },
        { a: "Das Zimmer ist zu laut.", b: "Nehmen Sie ein Zimmer zum Hof.", lesson: "l16" }, { a: "Ich habe so viel Stress.", b: "Machen Sie mal Urlaub.", lesson: "l17" }, { a: "Ich kann nicht kommen.", b: "Verschieben Sie den Termin.", lesson: "l16" }
      ] },
    { id: "s5", type: "listen", marks: 6, instr: "Hören Sie und wählen Sie.", instrEn: "Goethe A1 Hören style: phone messages. Listen and choose the right answer.",
      items: [
        { q: "Wann ist der neue Termin?", say: "Hallo, hier ist die Praxis Dr. Klein. Ihr Termin am Montag geht leider nicht. Können Sie am Mittwoch um zehn Uhr kommen?", o: ["Mittwoch, 10 Uhr", "Montag, 10 Uhr", "Mittwoch, 11 Uhr"], a: 0, lesson: "l16" },
        { q: "Was soll der Mann mitbringen?", say: "Guten Tag, Herr Weber. Bitte bringen Sie zum Termin Ihren Pass und zwei Fotos mit. Danke!", o: ["Pass und Fotos", "Versichertenkarte", "Mietvertrag"], a: 0, lesson: "l16" },
        { q: "Was will Lisa im Sommer machen?", say: "Hi, hier ist Lisa! Im Sommer will ich mit meiner Schwester eine Radtour an der Donau machen. Kommst du mit?", o: ["eine Radtour", "eine Weltreise", "einen Sprachkurs"], a: 0, lesson: "l17" },
        { q: "Mit wem fährt Emre?", say: "Ich fahre am Wochenende ohne meine Eltern, nur mit meinem Bruder, nach Hamburg.", o: ["mit seinem Bruder", "mit seinen Eltern", "allein"], a: 0, lesson: "l17" },
        { q: "Was hat die Frau?", say: "Hallo Amaka, ich kann heute leider nicht zum Kurs kommen. Ich habe seit gestern Fieber und Halsschmerzen.", o: ["Fieber und Halsschmerzen", "Rückenschmerzen", "Bauchschmerzen"], a: 0, lesson: "l18" },
        { q: "Was soll Tomás machen?", say: "Der Arzt sagt, ich soll eine Woche zu Hause bleiben und viel schlafen.", o: ["zu Hause bleiben und schlafen", "Sport machen", "arbeiten gehen"], a: 0, lesson: "l18" }
      ] },
    { id: "s6", type: "tf", marks: 6, instr: "Lesen Sie die E-Mail. Richtig oder falsch?", instrEn: "Read the e-mail, then decide: true or false.",
      doc: { type: "sms", title: "✉️ Read the e-mail", with: "E-Mail an Frau Lorenz", msgs: [
        { t: "Betreff: Kurs am Donnerstag" },
        { t: "Liebe Frau Lorenz, leider kann ich am Donnerstag nicht zum Kurs kommen. Ich bin krank: Ich habe eine Grippe." },
        { t: "Der Arzt sagt, ich soll bis Montag im Bett bleiben. Am Dienstag bin ich wieder da." },
        { t: "Yuki bringt mir die Hausaufgaben. Ich will die Prüfung im Juni unbedingt schaffen!" },
        { t: "Viele Grüße, Tomás García" }
      ] },
      items: [
        { s: "Tomás kommt am Donnerstag nicht zum Kurs.", ok: true, lesson: "l16" },
        { s: "Tomás hat Zahnschmerzen.", ok: false, why: "Er hat eine Grippe.", lesson: "l18" },
        { s: "Er soll bis Montag im Bett bleiben.", ok: true, lesson: "l18" },
        { s: "Am Montag ist er wieder im Kurs.", ok: false, why: "Am Dienstag ist er wieder da.", lesson: "l16" },
        { s: "Yuki bringt ihm die Hausaufgaben.", ok: true, lesson: "l17" },
        { s: "Tomás will im Juni die Prüfung machen.", ok: true, lesson: "l17" }
      ] }
  ],
  selfCheck: [
    ["Ich kann im Hotel ein Problem erklären.", "I can explain a problem in a hotel."],
    ["Ich kann Hilfe anbieten und mich entschuldigen.", "I can offer help and apologise."],
    ["Ich kann Termine vereinbaren, verschieben und absagen.", "I can make, move and cancel appointments."],
    ["Ich kann über Wünsche und Pläne sprechen.", "I can talk about wishes and plans."],
    ["Ich kann sagen, was mir wehtut, und beim Arzt einfache Fragen beantworten.", "I can say what hurts and answer simple questions at the doctor's."],
    ["Ich kann Ratschläge geben (Sie-Imperativ) und mit sollen weitergeben.", "I can give advice and report it with sollen."]
  ]
};
