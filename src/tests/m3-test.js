// Modul 3 · Modultest « Freizeit und Essen » (Lektionen 7–9, book pp. 43–58)
// Original test, Goethe A1 style: one point per item, answers explained. Covers l07, l08, l09.
window.TEST = {
  id: "m3-test", rubrique: 3, after: 9,
  title: "Modul 3 test · Free time and food",
  titleFr: "Modultest 3 · Freizeit und Essen",
  covers: ["l07", "l08", "l09"],
  pages: "Lektionen 7–9 · book pp. 43–58",
  intro: "Do the whole test without looking anything up, then check each section. Section 5 is a Goethe A1-style listening task (times and plans), section 6 a reading task (a chat). Your results list the Lektionen to revise before Modul 4.",
  sections: [
    { id: "s1", type: "choose", marks: 8, instr: "Was sagen Sie?", instrEn: "What do you say in each situation? Choose the best answer.",
      items: [
        { s: "You pay a friend a compliment on her singing.", o: ["Du kannst wirklich toll singen!", "Du kannst toll singen?", "Du singst kann toll."], a: 0, lesson: "l07" },
        { s: "You ask a stranger to help you.", o: ["Können Sie mir bitte helfen?", "Kannst du mir helfen bitte?", "Helfen Sie können?"], a: 0, lesson: "l07" },
        { s: "You ask a friend if she's free on Friday.", o: ["Hast du am Freitag Zeit?", "Hast du um Freitag Zeit?", "Bist du Freitag Zeit?"], a: 0, lesson: "l08" },
        { s: "You decline an invitation politely.", o: ["Tut mir leid, da kann ich nicht.", "Gute Idee!", "Das passt."], a: 0, lesson: "l08" },
        { s: "You ask a stranger the time.", o: ["Entschuldigung, wie spät ist es?", "Wann ist die Uhr?", "Wie viel Zeit hast du?"], a: 0, lesson: "l08" },
        { s: "The host says « Guten Appetit! »", o: ["Danke, gleichfalls!", "Prost!", "Gern geschehen!"], a: 0, lesson: "l09" },
        { s: "You've had enough to eat.", o: ["Nein danke, ich bin satt.", "Ich bin voll.", "Ich mag satt."], a: 0, lesson: "l09" },
        { s: "You order a tea in a café.", o: ["Ich möchte einen Tee, bitte.", "Ich mag einen Tee.", "Ich möchte ein Tee."], a: 0, lesson: "l09" }
      ] },
    { id: "s2", type: "type", marks: 10, instr: "Ergänzen Sie.", instrEn: "Type the missing word.",
      items: [
        { p: "Yuki ___ sehr gut tanzen. (können)", a: "kann", lesson: "l07" },
        { p: "___ du Gitarre spielen? (können)", a: "Kannst", lesson: "l07" },
        { p: "Ich kann sehr gut Ski ___. (fahren)", a: "fahren", lesson: "l07" },
        { p: "Ich spiele ___ Tennis. (= I like playing)", a: "gern", lesson: "l07" },
        { p: "Wir treffen uns ___ Samstag.", a: "am", lesson: "l08" },
        { p: "Der Film beginnt ___ halb acht.", a: "um", lesson: "l08" },
        { p: "7:30 = halb ___", a: "acht", lesson: "l08" },
        { p: "Jonas ___ keinen Fisch. (mögen)", a: "mag", lesson: "l09" },
        { p: "Was ___ du zum Frühstück? (essen)", a: "isst", lesson: "l09" },
        { p: "die Tomate + die Suppe = die ___", a: "Tomatensuppe", lesson: "l09" }
      ] },
    { id: "s3", type: "dialogue", marks: 6, instr: "Ergänzen Sie die Dialoge.", instrEn: "Choose the line that completes each mini-dialogue.",
      items: [
        { lines: [["A", "Was machst du in deiner Freizeit?"], ["B", "___"]], o: ["Ich fotografiere gern.", "Ich kann.", "Am Montag."], a: 0, lesson: "l07" },
        { lines: [["A", "Dein Foto ist fantastisch!"], ["B", "___"]], o: ["Danke! Das ist aber nett.", "Gern geschehen!", "Ja, bitte."], a: 0, lesson: "l07" },
        { lines: [["A", "Wollen wir ins Kino gehen?"], ["B", "___"]], o: ["Gute Idee! Wann?", "Es ist halb acht.", "Im Kino."], a: 0, lesson: "l08" },
        { lines: [["A", "Wo treffen wir uns?"], ["B", "___"]], o: ["Vor dem Kino.", "Um acht.", "Am Samstag."], a: 0, lesson: "l08" },
        { lines: [["A", "Möchten Sie noch Kuchen?"], ["B", "___"]], o: ["Ja, gern. Er ist sehr lecker!", "Ja, ich mag satt.", "Prost!"], a: 0, lesson: "l09" },
        { lines: [["A", "Was ist dein Lieblingsessen?"], ["B", "___"]], o: ["Pizza!", "Ich esse.", "Um zwölf Uhr."], a: 0, lesson: "l09" }
      ] },
    { id: "s4", type: "match", marks: 6, instr: "Was passt zusammen?", instrEn: "Match each time with the everyday expression.",
      items: [
        { a: "8:15", b: "Viertel nach acht", lesson: "l08" }, { a: "8:30", b: "halb neun", lesson: "l08" }, { a: "8:45", b: "Viertel vor neun", lesson: "l08" },
        { a: "8:25", b: "fünf vor halb neun", lesson: "l08" }, { a: "8:50", b: "zehn vor neun", lesson: "l08" }, { a: "8:10", b: "zehn nach acht", lesson: "l08" }
      ] },
    { id: "s5", type: "listen", marks: 6, instr: "Hören Sie und wählen Sie.", instrEn: "Goethe A1 Hören style: listen (twice if you like) and choose the right answer.",
      items: [
        { q: "Was kann der Mann nicht?", say: "Ich kann gut schwimmen und Tennis spielen, aber Ski fahren kann ich gar nicht.", o: ["Ski fahren", "schwimmen", "Tennis spielen"], a: 0, lesson: "l07" },
        { q: "Was macht die Frau am Wochenende?", say: "Am Wochenende wandere ich gern. Am Samstag fahre ich mit Freunden in die Berge.", o: ["Sie wandert.", "Sie tanzt.", "Sie kocht."], a: 0, lesson: "l07" },
        { q: "Wann beginnt der Kurs?", say: "Der Yogakurs beginnt am Dienstag um achtzehn Uhr dreißig.", o: ["Dienstag, 18:30", "Donnerstag, 18:30", "Dienstag, 8:30"], a: 0, lesson: "l08" },
        { q: "Wann treffen sie sich?", say: "Am Freitag kann ich nicht, aber am Samstag um halb drei passt es gut.", o: ["Samstag, 14:30", "Freitag, 14:30", "Samstag, 15:30"], a: 0, lesson: "l08" },
        { q: "Was möchte die Frau trinken?", say: "Für mich bitte keinen Kaffee, lieber einen Pfefferminztee.", o: ["einen Tee", "einen Kaffee", "ein Wasser"], a: 0, lesson: "l09" },
        { q: "Was isst der Mann nicht?", say: "Ich bin Vegetarier. Ich esse kein Fleisch und keinen Fisch, aber Käse mag ich sehr.", o: ["Fleisch und Fisch", "Käse", "Gemüse"], a: 0, lesson: "l09" }
      ] },
    { id: "s6", type: "tf", marks: 6, instr: "Lesen Sie den Chat. Richtig oder falsch?", instrEn: "Read the chat, then decide: true or false.",
      doc: { type: "sms", title: "💬 Read the chat", with: "Kochabend 🍝", msgs: [
        { t: "Hallo! Kochen wir am Donnerstag zusammen? Bei mir, ab 19 Uhr. — Emre" },
        { t: "Donnerstag kann ich leider nicht, da habe ich Chor. Geht Freitag? — Amaka", me: true },
        { t: "Freitag passt! Ich mache Gemüse-Curry, Lisa isst ja kein Fleisch. — Emre" },
        { t: "Super! Ich bringe einen Nachtisch mit: Obstsalat. 😋 — Yuki" },
        { t: "Und ich bringe Getränke mit. Bis Freitag! — Tomás" }
      ] },
      items: [
        { s: "Emre möchte am Donnerstag kochen.", ok: true, lesson: "l08" },
        { s: "Amaka hat am Donnerstag Zeit.", ok: false, why: "Sie hat Chor.", lesson: "l08" },
        { s: "Der Kochabend ist am Freitag.", ok: true, lesson: "l08" },
        { s: "Lisa isst kein Fleisch.", ok: true, lesson: "l09" },
        { s: "Yuki bringt Getränke mit.", ok: false, why: "Yuki bringt Obstsalat, Tomás bringt Getränke.", lesson: "l09" },
        { s: "Amaka singt in einem Chor.", ok: true, lesson: "l07" }
      ] }
  ],
  selfCheck: [
    ["Ich kann über Hobbys und Fähigkeiten sprechen.", "I can talk about hobbies and abilities."],
    ["Ich kann Komplimente machen und auf Komplimente reagieren.", "I can pay and react to compliments."],
    ["Ich kann die Uhrzeit sagen und mich verabreden.", "I can tell the time and make arrangements."],
    ["Ich kann über Essen sprechen und sagen, was ich mag.", "I can talk about food and what I like."],
    ["Ich kann als Gast beim Essen höflich reagieren.", "I can react politely as a guest at a meal."]
  ]
};
