const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;                                           // month: 1 to 12. dayAt(2026, 11, 31) is Dec 1
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };   // each format is made 1 time: to make one is slow
const dayOf = (when, zone) => {   // NaN when there is no date: null, "", a text that is no date. Guard it, and show a dash
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;   // a day already
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};   // 1e9 to 4e9 are the seconds of 2001 to 2096. As ms they would be 5 weeks of 1970
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };   // weekday: 0 is Sunday
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));   // the weekday and the date from 1 number: "Sat, Nov 14"
const daysFrom = (first, n) => Array.from({ length: n }, (_, i) => first + i);                                      // a forecast: daysFrom(dayOf(now, zone), 5)
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const weekOf = (day, firstWeekday = 0) => daysFrom(day - (partsOf(day).weekday - firstWeekday + 7) % 7, 7);         // the 7 days of the week that holds the day. firstWeekday: 0 Sunday, 1 Monday
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));

// Je Thema 12 Nachrichten: [Nachricht (bis 45 Zeichen), kleiner Schritt für heute (bis 44 Zeichen)]
const THEMES = {
  "Zuversicht": { icon: "sun-horizon", list: [
    ["Du hast schon Schwereres geschafft.", "Denk kurz daran, wie dir das gelang."],
    ["Heute darf etwas leicht gehen.", "Fang mit dem an, was dir Freude macht."],
    ["Es läuft mehr gut, als du gerade siehst.", "Zähl drei Dinge auf, die heute klappen."],
    ["Der nächste Schritt reicht. Der Rest folgt.", "Welcher Schritt dauert nur zehn Minuten?"],
    ["Was du säst, siehst du oft erst später.", "Wo wächst gerade etwas im Stillen?"],
    ["Manches klärt sich, während du schläfst.", "Lass eine Frage bis morgen offen."],
    ["Ein guter Tag braucht nur einen guten Moment.", "Halte ihn abends in einem Satz fest."],
    ["Du musst den Weg nicht kennen, um loszugehen.", "Was weißt du heute schon sicher?"],
    ["Auch Umwege bringen dich weiter.", "Was hat dir der letzte Umweg gezeigt?"],
    ["Das Beste an heute kennst du noch nicht.", "Lass dir ein wenig Luft im Kalender."],
    ["Du lernst gerade mehr, als du merkst.", "Was kannst du besser als vor einem Jahr?"],
    ["Morgen ist auch noch ein guter Tag.", "Streich eine Sache von der heutigen Liste."]] },
  "Mut": { icon: "flag", list: [
    ["Du darfst anfangen, bevor du bereit bist.", "Mach heute den ersten Entwurf."],
    ["Deine Meinung ist ein Beitrag.", "Sag sie heute einmal früher als sonst."],
    ["Ein klares Nein ist auch ein Ja zu dir.", "Wo wäre heute ein Nein ehrlich?"],
    ["Fragen zeigt Stärke, keine Lücke.", "Stell die Frage, die du sonst schluckst."],
    ["Gut genug ist oft genau richtig.", "Gib heute etwas ab, das zu 80 Prozent steht."],
    ["Du darfst deine Meinung ändern.", "Wo weißt du heute mehr als gestern?"],
    ["Mut darf leise sein.", "Tu heute etwas Kleines, das dich kitzelt."],
    ["Fehler heißen auch: Du hast es versucht.", "Erzähl jemandem von einem, der dir half."],
    ["Du musst nicht allen gefallen.", "Wessen Urteil zählt für dich wirklich?"],
    ["Das Gespräch wird leichter, als du denkst.", "Ruf heute an, statt zu schreiben."],
    ["Du darfst Platz einnehmen.", "Setz dich heute bewusst mitten hinein."],
    ["Was dich nervös macht, ist dir wichtig.", "Was genau ist dir daran so viel wert?"]] },
  "Gelassenheit": { icon: "leaf", list: [
    ["Nicht alles Dringende ist deins.", "Gib heute eine Aufgabe zurück."],
    ["Du darfst Pause machen, bevor du musst.", "Zehn Minuten raus, ohne Telefon."],
    ["Dein Wert hängt nicht an deiner Liste.", "Was war gut, obwohl es nirgends steht?"],
    ["Eins nach dem anderen ist schnell genug.", "Schließ heute zwei offene Fenster."],
    ["Atmen geht immer. Auch jetzt.", "Dreimal langsam aus, dann weiter."],
    ["Du musst nicht auf alles reagieren.", "Lass eine Nachricht bis morgen liegen."],
    ["Was du nicht ändern kannst, darf ruhen.", "Was liegt heute wirklich in deiner Hand?"],
    ["Langsam ist auch ein Tempo.", "Geh heute einen Weg ohne Eile."],
    ["Heute muss nichts perfekt sein.", "Lass eine Kleinigkeit bewusst unfertig."],
    ["Du hast mehr Zeit, als es sich anfühlt.", "Iss heute einmal, ohne nebenbei zu lesen."],
    ["Stille ist kein Leerlauf.", "Fünf Minuten nichts. Wirklich nichts."],
    ["Dein Feierabend gehört dir.", "Leg eine Uhrzeit fest und halte sie."]] },
  "Stärke": { icon: "mountains", list: [
    ["Was dir leichtfällt, ist deine Stärke.", "Nutze sie heute einmal mit Absicht."],
    ["Auf dich ist Verlass.", "Verlass dich heute auch auf dich selbst."],
    ["Deine Erfahrung sitzt mit am Tisch.", "Welche alte Lösung hilft dir heute?"],
    ["Du kannst mehr bewegen, als du glaubst.", "Dreh heute an einer kleinen Stellschraube."],
    ["Dein Humor ist eine echte Fähigkeit.", "Lach heute einmal über dich selbst."],
    ["Ein schlechter Tag sagt wenig über dich.", "Sei heute zu dir wie zu guten Freunden."],
    ["Grenzen setzen ist auch Fürsorge.", "Wo brauchst du heute eine?"],
    ["Du hast heute die Wahl. Mindestens eine.", "Triff eine Entscheidung, die lange wartet."],
    ["Dranbleiben kannst du. Das hast du bewiesen.", "Woran bist du schon lange dran? Respekt."],
    ["Deine Ruhe tut anderen gut.", "Sprich heute im Stress etwas langsamer."],
    ["Du musst dich nicht neu erfinden.", "Was an dir soll genau so bleiben?"],
    ["Hilfe annehmen kannst du auch.", "Bitte heute jemanden um eine Kleinigkeit."]] },
  "Miteinander": { icon: "users", list: [
    ["Jemand ist froh, dass es dich gibt.", "Wem könntest du das heute auch sagen?"],
    ["Ein ehrliches Danke wirkt den ganzen Tag.", "Sag heute genau, wofür."],
    ["Zuhören ist ein Geschenk. Du kannst das.", "Frag heute einmal mehr nach."],
    ["Die meisten Menschen meinen es gut.", "Unterstell heute einmal die beste Absicht."],
    ["Du musst das nicht allein tragen.", "Wer darf heute davon wissen?"],
    ["Dein Lächeln kommt öfter an, als du denkst.", "Grüß heute jemanden zuerst."],
    ["Verschieden sein hilft beim Denken.", "Frag jemanden, der es ganz anders sieht."],
    ["Alte Freunde freuen sich über drei Worte.", "Schreib heute jemandem von früher."],
    ["Verzeihen macht auch dich leichter.", "Welchen kleinen Ärger legst du heute ab?"],
    ["Jemand hat heute von dir gelernt.", "Von wem hast du zuletzt etwas gelernt?"],
    ["Gute Gespräche gehen auch ohne Anlass.", "Lade jemanden auf einen Kaffee ein."],
    ["Du machst für jemanden den Unterschied.", "Wer ist das? Melde dich heute kurz."]] },
};
const NAMES = Object.keys(THEMES), ALL = "Alle";
// Alle: jeden Tag ein anderes Thema, 60 Tage ohne Wiederholung. Ein Thema: 12 Tage.
const pick = (day, category) => {
  const mixed = !THEMES[category], theme = mixed ? NAMES[day % 5] : category, list = THEMES[theme].list;
  const [text, step] = list[(mixed ? Math.floor(day / 5) : day) % list.length];
  return { theme, icon: THEMES[theme].icon, text, step };
};
const now = ctx => { const day = dayOf(ctx.now, ctx.timeZone); return { day, category: settingsOf(ctx).category, ...pick(day, settingsOf(ctx).category) }; };

const GROUND = { light: "#A5DDFE", dark: "#012A3E" }, WELL = { light: "#7DCFFE", dark: "#003A54" }, INK = { light: "#012333", dark: "#E5F4FE" };
const GRAY = { light: "#012333BF", dark: "#E5F4FEB8" }, ACCENT = { light: "#024E6E", dark: "#85D2FE" };
const LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const t = (s, font, weight = "regular", o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const on = (s, font, weight, o) => t(s, font, weight, { color: GROUND, ...o });
const root = { containerBackground: { linear: [GROUND, GROUND] }, tint: ACCENT, color: INK, lineGap: 3, fullBleed: true, padding: 0, spacing: 0, align: "leading", ...FULL };
const say = (day, options) => sayDay(day, "de-DE", options);
const message = (m, font, lines, o) => t(m.text, font, "bold", { lineLimit: lines, accentable: true, ...LEFT, frameAlign: "topLeading", ...o });
const step = (m, font, o) => t(m.step, font, "regular", { color: GRAY, lineLimit: 2, ...LEFT, frameAlign: "topLeading", ...o });

// Zeilen, die ein Text bei n Zeichen je Zeile braucht
const lines = (s, n) => s.split(" ").reduce(([rows, used], w) => (used && used + 1 + w.length <= n ? [rows, used + 1 + w.length] : [rows + 1, w.length]), [0, 0])[0];
const big = s => lines(s, 11) <= 3 && s.split(" ").every(w => w.length <= 11);
// Der Kopf des Kalenderblatts
const head = m => HStack({ spacing: 12, height: 84, padding: { horizontal: 20 }, background: ACCENT, ...LEFT },
  on(partsOf(m.day).n, 48, "bold"),
  VStack({ align: "leading", spacing: 8, ...LEFT }, on(say(m.day, { weekday: "long" }), 17, "semibold"), on(say(m.day, { month: "long" }), 15)),
  Icon(m.icon, { font: 34, label: m.theme, style: "fill", color: GROUND }));
const week = m => HStack({ spacing: 8, maxWidth: "infinity" }, weekOf(m.day, 1).map(day => {
  const today = day === m.day, color = today ? GROUND : INK;
  return VStack({ spacing: 2, height: 48, maxWidth: "infinity", background: today ? ACCENT : WELL, cornerRadius: 10, border: today ? { color: INK, width: 2 } : undefined },
    t(say(day, { weekday: "short" }).slice(0, 2), 13, "regular", { color }), t(partsOf(day).n, 15, "bold", { color }));
}));
const past = (m, height, n) => List({ id: "past", spacing: 0 }, Header({ height: 32 }, t("Die letzten Tage", 17, "semibold", LEFT)),
  Array.from({ length: n }, (_, i) => i + 1).map(k => HStack({ align: "top", spacing: 8, height, maxWidth: "infinity", padding: { top: 4 }, frameAlign: "topLeading" },
    t(say(m.day - k, { weekday: "short" }).slice(0, 2) + " " + partsOf(m.day - k).n + ".", 13, "bold", { color: ACCENT, width: 48, frameAlign: "leading" }),
    t(pick(m.day - k, m.category).text, 13, "regular", { lineLimit: 2, ...LEFT }))));
const today = (m, fixed) => [t(m.theme, 15, "semibold", { color: ACCENT, height: 18, ...LEFT }), message(m, 28, 3, fixed ? { height: 110 } : {}), fixed ? null : Spacer({ minLength: 0 }), step(m, 15, fixed ? { height: 40 } : {})];

widget = {
  layout: 2,
  settings: { category: { title: "Kategorie", type: "list", choices: [ALL, ...NAMES], default: ALL } },
  initialState: {},
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  render(ctx) {
    const f = ctx.family, m = now(ctx);
    if (f === "small") return VStack(root,
      HStack({ height: 58, padding: { horizontal: 20 }, background: ACCENT, ...LEFT }, on(say(m.day), 15, "semibold", LEFT)),
      VStack({ align: "leading", spacing: 0, padding: { top: 8, horizontal: 20, bottom: m.text.length <= 26 ? 20 : 13 }, ...FULL, frameAlign: m.text.length <= 26 ? "topLeading" : "leading" },
        message(m, big(m.text) ? 17 : 15, big(m.text) ? 3 : 4), m.text.length <= 26 ? [Spacer({ minLength: 0 }), t(m.theme, 13, "regular", { color: GRAY })] : null));
    if (f === "medium") return HStack(root,
      VStack({ spacing: 0, width: 112, maxHeight: "infinity", background: ACCENT },
        on(say(m.day, { weekday: "long" }), 15, "semibold"), on(partsOf(m.day).n, 48, "bold"), on(say(m.day, { month: "long" }), 15)),
      VStack({ align: "leading", spacing: 0, padding: { leading: 16, trailing: 20, vertical: 20 }, ...FULL }, message(m, 17, 3), Spacer({ minLength: 6 }), step(m, 13)));
    if (f === "extraWide") return VStack(root, head(m),
      HStack({ align: "top", spacing: 32, padding: { top: 16, horizontal: 20, bottom: 20 }, ...FULL },
        VStack({ align: "leading", spacing: 6, ...FULL }, today(m), Spacer({ minLength: 0, maxHeight: 6 }), week(m)),
        VStack({ ...FULL }, past(m, 50, 4))));
    return VStack(root, head(m), VStack({ align: "leading", spacing: 6, padding: { top: 16, horizontal: 20, bottom: 16 }, ...FULL },
      today(m, f === "extraLarge"), Spacer({ minLength: 0, maxHeight: 6 }), week(m), f === "extraLarge" ? past(m, 49, 3) : null));
  },
  lockScreen: {
    circular: ctx => { const m = now(ctx); return VStack({ spacing: 0 }, Icon(m.icon, { font: 20, style: "fill", label: m.theme }), t(partsOf(m.day).n, 17, "bold", { color: "primary" })); },
    rectangular: ctx => Text(now(ctx).text, { font: 15, weight: "semibold", lineLimit: 3, minScale: 0.8, ...LEFT }),
    inline: ctx => Text("Heute: " + now(ctx).theme),
  },
  extraWide: ctx => widget.render(ctx),
};
