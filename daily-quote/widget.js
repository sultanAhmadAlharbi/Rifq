// Daily quote: one a day, Arabic and English in turn. To add one: [quote, author, short author for small sizes].
const ARABIC = [
  ["على قدر أهل العزم تأتي العزائم", "المتنبي", "المتنبي"],
  ["ومن يتهيب صعود الجبال يعش أبد الدهر بين الحفر", "أبو القاسم الشابي", "الشابي"],
  ["وما نيل المطالب بالتمني ولكن تؤخذ الدنيا غلابا", "أحمد شوقي", "شوقي"],
  ["الحقيقة في الطب غاية لا تدرك", "أبو بكر الرازي", "الرازي"],
  ["ستبدي لك الأيام ما كنت جاهلا", "طرفة بن العبد", "طرفة"],
  ["وإذا كانت النفوس كبارا تعبت في مرادها الأجسام", "المتنبي", "المتنبي"],
  ["كن جميلا ترَ الوجود جميلا", "إيليا أبو ماضي", "أبو ماضي"],
  ["الحق مطلوب لذاته", "ابن الهيثم", "ابن الهيثم"],
  ["من جد وجد ومن زرع حصد", "مثل عربي", "مثل عربي"],
  ["ما أضيق العيش لولا فسحة الأمل", "الطغرائي", "الطغرائي"],
  ["إذا غامرت في شرف مروم فلا تقنع بما دون النجوم", "المتنبي", "المتنبي"],
  ["ربما صحت الأجسام بالعلل", "المتنبي", "المتنبي"],
  ["على هذه الأرض ما يستحق الحياة", "محمود درويش", "درويش"],
  ["وإنما الأمم الأخلاق ما بقيت", "أحمد شوقي", "شوقي"],
  ["وإني وإن كنت الأخير زمانه لآت بما لم تستطعه الأوائل", "أبو العلاء المعري", "المعري"],
  ["من اشتغل بعلم التشريح ازداد إيمانا بالله", "ابن رشد", "ابن رشد"],
  ["وخير جليس في الزمان كتاب", "المتنبي", "المتنبي"],
  ["ومهما تكن عند امرئ من خليقة وإن خالها تخفى على الناس تُعلم", "زهير بن أبي سلمى", "زهير"],
  ["الوقت كالسيف إن لم تقطعه قطعك", "مثل عربي", "مثل عربي"],
  ["المعدة بيت الداء والحمية رأس الدواء", "الحارث بن كلدة", "ابن كلدة"],
  ["ولم أر في عيوب الناس عيبا كنقص القادرين على التمام", "المتنبي", "المتنبي"],
  ["أنا البحر في أحشائه الدر كامن", "حافظ إبراهيم", "حافظ"],
  ["دقات قلب المرء قائلة له إن الحياة دقائق وثوان", "أحمد شوقي", "شوقي"],
  ["الطب علم تعرف منه أحوال بدن الإنسان", "ابن سينا", "ابن سينا"],
  ["ولا بد دون الشهد من إبر النحل", "المتنبي", "المتنبي"],
  ["قلت ابتسم يكفي التجهم في السما", "إيليا أبو ماضي", "أبو ماضي"],
  ["في التأني السلامة وفي العجلة الندامة", "مثل عربي", "مثل عربي"],
  ["وجود الحق صعب والطريق إليه وعر", "ابن الهيثم", "ابن الهيثم"],
  ["وكم من عائب قولا صحيحا وآفته من الفهم السقيم", "المتنبي", "المتنبي"],
  ["الأم مدرسة إذا أعددتها أعددت شعبا طيب الأعراق", "حافظ إبراهيم", "حافظ"],
  ["إذا كنت في كل الأمور معاتبا صديقك لم تلق الذي لا تعاتبه", "بشار بن برد", "بشار بن برد"],
  ["درهم وقاية خير من قنطار علاج", "مثل عربي", "مثل عربي"],
  ["ما كل ما يتمنى المرء يدركه", "المتنبي", "المتنبي"],
  ["خير الكلام ما قل ودل", "مثل عربي", "مثل عربي"],
  ["نقل فؤادك حيث شئت من الهوى ما الحب إلا للحبيب الأول", "أبو تمام", "أبو تمام"],
  ["العلاج بما تنصه الكتب دون إعمال الماهر الحكيم برأيه خطر", "أبو بكر الرازي", "الرازي"],
  ["ذو العقل يشقى في النعيم بعقله", "المتنبي", "المتنبي"],
  ["رب أخ لك لم تلده أمك", "مثل عربي", "مثل عربي"],
  ["ومن يك ذا فم مر مريض يجد مرا به الماء الزلالا", "المتنبي", "المتنبي"],
  ["العلم في الصغر كالنقش في الحجر", "مثل عربي", "مثل عربي"],
];
const ENGLISH = [
  ["What I cannot create, I do not understand.", "Richard Feynman", "Feynman"],
  ["To strive, to seek, to find, and not to yield.", "Alfred Tennyson", "Tennyson"],
  ["The secret of the care of the patient is in caring for the patient.", "Francis Peabody", "Peabody"],
  ["Chance favors only the prepared mind.", "Louis Pasteur", "Pasteur"],
  ["The best way out is always through.", "Robert Frost", "Frost"],
  ["While we are postponing, life speeds by.", "Seneca", "Seneca"],
  ["The important thing is not to stop questioning.", "Albert Einstein", "Einstein"],
  ["All models are wrong, but some are useful.", "George Box", "George Box"],
  ["Not all those who wander are lost.", "J.R.R. Tolkien", "Tolkien"],
  ["The impediment to action advances action.", "Marcus Aurelius", "M. Aurelius"],
  ["Medicine is a science of uncertainty and an art of probability.", "William Osler", "Osler"],
  ["Imagination is more important than knowledge.", "Albert Einstein", "Einstein"],
  ["Hope is the thing with feathers.", "Emily Dickinson", "Dickinson"],
  ["Could you patent the sun?", "Jonas Salk", "Jonas Salk"],
  ["If I have seen further, it is by standing on the shoulders of giants.", "Isaac Newton", "Newton"],
  ["Well begun is half done.", "Greek proverb", "Proverb"],
  ["Science and everyday life cannot and should not be separated.", "Rosalind Franklin", "R. Franklin"],
  ["He who has a why to live can bear almost any how.", "Friedrich Nietzsche", "Nietzsche"],
  ["Brevity is the soul of wit.", "William Shakespeare", "Shakespeare"],
  ["The first principle is that you must not fool yourself.", "Richard Feynman", "Feynman"],
  ["Extraordinary claims require extraordinary evidence.", "Carl Sagan", "Carl Sagan"],
  ["Still I rise.", "Maya Angelou", "Angelou"],
  ["A journey of a thousand miles begins with a single step.", "Laozi", "Laozi"],
  ["Knowledge itself is power.", "Francis Bacon", "Bacon"],
  ["Life is short, and the art long.", "Hippocrates", "Hippocrates"],
  ["We are what we repeatedly do.", "Will Durant", "Will Durant"],
  ["If winter comes, can spring be far behind?", "Percy Shelley", "Shelley"],
  ["Nothing in biology makes sense except in the light of evolution.", "Theodosius Dobzhansky", "Dobzhansky"],
  ["The unexamined life is not worth living.", "Socrates", "Socrates"],
  ["Try again. Fail again. Fail better.", "Samuel Beckett", "Beckett"],
  ["An ounce of prevention is worth a pound of cure.", "Benjamin Franklin", "B. Franklin"],
  ["The only thing we have to fear is fear itself.", "Franklin Roosevelt", "Roosevelt"],
  ["I am large, I contain multitudes.", "Walt Whitman", "Whitman"],
  ["Common sense is not so common.", "Voltaire", "Voltaire"],
  ["Science knows no country, because knowledge belongs to humanity.", "Louis Pasteur", "Pasteur"],
  ["How we spend our days is, of course, how we spend our lives.", "Annie Dillard", "Dillard"],
  ["Make haste slowly.", "Augustus", "Augustus"],
  ["Waste no more time arguing what a good man should be. Be one.", "Marcus Aurelius", "M. Aurelius"],
  ["Science is the belief in the ignorance of experts.", "Richard Feynman", "Feynman"],
  ["The truth is rarely pure and never simple.", "Oscar Wilde", "Wilde"],
  ["Fortune favors the bold.", "Virgil", "Virgil"],
  ["Medicine is a social science.", "Rudolf Virchow", "Virchow"],
];

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  const p = {};
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(when))) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const sayDay = (day, locale, options) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));

const GROUND = { light: "#E0C8FE", dark: "#2E1C41" }, INK = { light: "#261736", dark: "#F5EEFF" }, GRAY = { light: "#261736BF", dark: "#F5EEFFB8" }, ACCENT = { light: "#5D258B", dark: "#D7B6FF" };
const ROOT = { containerBackground: { linear: [GROUND, GROUND] }, tint: ACCENT, color: INK, lineGap: 3, padding: 4, ...FULL };

// The quote of a day. "Both" takes the two languages in turn.
const quoteOf = (ctx, back = 0) => {
  const day = dayOf(ctx.now, ctx.timeZone) - back, { option } = settingsOf(ctx);
  const ar = option === "Arabic" || (option !== "English" && day % 2 === 0), list = ar ? ARABIC : ENGLISH;
  const [text, author, short] = list[(option === "Both" ? Math.floor(day / 2) : day) % list.length];
  return { day, ar, text, author, short, side: ar ? "trailing" : "leading" };
};
const words = (q, s, font, weight, o = {}) => Text(s, { font, weight, lineLimit: 1, textAlign: q.side, maxWidth: "infinity", frameAlign: q.side, ...o });
const said = (q, font, lines, o) => words(q, q.text, font, "bold", { lineLimit: lines, accentable: true, ...o });
const by = (q, font = 15, name = q.author) => words(q, name, font, "regular", { color: GRAY });

// The opening mark. It stands where the language starts, so it is mirrored for Arabic.
const mark = (q, width) => {
  const X = x => (q.ar ? 1 - x : x), one = s => [["M", X(s), 1], ["L", X(s), 0.5], ["Q", X(s), 0, X(s + 0.42), 0], ["L", X(s + 0.42), 0.22], ["Q", X(s + 0.22), 0.24, X(s + 0.22), 0.5], ["L", X(s + 0.44), 0.5], ["L", X(s + 0.44), 1], ["Z"]];
  return Path({ d: [...one(0), ...one(0.56)], width, height: Math.round(width * 0.78), fill: ACCENT, label: "Quote" });
};
const sides = (q, start, end, o) => HStack({ spacing: 12, maxWidth: "infinity", ...o }, q.ar ? [end, start] : [start, end]);

const LOCALE = q => (q.ar ? "ar-SA-u-ca-gregory-nu-latn" : "en-US");
const today = (q, font = 15, weekday) => Text((q.ar ? "\u200f" : "") + sayDay(q.day, LOCALE(q), { weekday, month: "short", day: "numeric" }), { font, color: GRAY, lineLimit: 1, fixedSize: true });
const hero = (q, width, big = 30) =>
  VStack({ align: q.side, spacing: 0, maxWidth: "infinity" },
    sides(q, mark(q, width), HStack({ spacing: 0, maxWidth: "infinity", frameAlign: q.ar ? "leading" : "trailing" }, today(q, 15, "long")), { align: "top" }),
    said(q, q.text.length > big ? 20 : 28, 4, { padding: { top: 12 } }), VStack({ padding: { top: 8 }, maxWidth: "infinity" }, by(q)));
const earlier = (ctx, back) => {
  const q = quoteOf(ctx, back), name = back === 1 ? (q.ar ? "أمس" : "Yesterday") : sayDay(q.day, LOCALE(q), { weekday: "long" });
  return VStack({ align: q.side, spacing: 8, maxWidth: "infinity" }, words(q, q.text, 15, "semibold", { lineLimit: 2 }), by(q, 13, q.author + " · " + name));
};

widget = {
  layout: 2,
  settings: { option: { title: "Language", type: "list", choices: ["Both", "Arabic", "English"], default: "Both" } },
  initialState: {}, refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  render(ctx) {
    const f = ctx.family, q = quoteOf(ctx), n = q.text.length;
    if (f === "small") return VStack({ ...ROOT, align: q.side, spacing: 0 },
      said(q, n <= 26 ? 17 : n <= 36 ? 15 : 13, 5), Spacer({ minLength: 4 }),
      sides(q, by(q, 13, q.short), mark(q, 28), { align: "bottom", spacing: 6 }));
    if (f === "medium") return sides(q, mark(q, 56),
      VStack({ align: q.side, spacing: 0, ...FULL }, said(q, n <= 46 ? 20 : 17, 4), Spacer({ minLength: 6 }), sides(q, by(q, 13), today(q, 13))), { ...ROOT, align: "top", spacing: 16 });
    if (f === "extraWide") return HStack({ ...ROOT, align: "top", spacing: 32 }, hero(q, 120, 46),
      VStack({ spacing: 0, ...FULL }, earlier(ctx, 1), Spacer(), earlier(ctx, 2), Spacer(), earlier(ctx, 3), Spacer(), earlier(ctx, 4)));
    const rows = f === "large" ? [1, 2] : [1, 2, 3];
    return VStack({ ...ROOT, spacing: 0 }, hero(q, f === "large" ? 48 : 120, f === "large" ? 30 : 46), rows.map(back => [Spacer({ minLength: 12 }), earlier(ctx, back)]).flat());
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 }, Icon("quotes", { font: 22, style: "fill", label: "Quote" }), Text(sayDay(quoteOf(ctx).day, "en-US", { weekday: "short" }), { font: 13, weight: "semibold", lineLimit: 1 })),
    rectangular: ctx => {
      const q = quoteOf(ctx), n = q.text.length;
      return VStack({ align: q.side, spacing: 0, maxWidth: "infinity", frameAlign: q.side },
        words(q, q.text, n <= 42 ? 15 : 12, "semibold", { lineLimit: n <= 28 ? 2 : n <= 42 ? 3 : 4 }),
        n <= 28 ? words(q, q.short, 15, "regular", { color: "secondary" }) : null);
    },
    inline: ctx => { const q = quoteOf(ctx); return Text((q.ar ? "اقتباس: " : "Quote: ") + q.short); },
  },
};
