/* All interface text in Arabic and English. */

export const COPY = {
  ar: {
    dir: "rtl", cur: "ج.م", blockedNote: "الصور متقفلة في المعاينة دي. افتح الملف في المتصفح عشان تشوف صور الفطير.", switchTo: "EN", switchLabel: "Switch to English",
    nav: { box: "شير بوكس", match: "اختارلي", menu: "المنيو", branches: "الفروع" },
    order: "اطلب دلوقتي",
    hero: {
      live: "دليفري", chip: "إسكندرية والساحل", a: "فطير", b: "مختلف", c: "بطعم فليكي",
      fresh: "طازة كل يوم", items: (n) => `+${n} صنف`,
      lead: "فطير شرقي مقرمش من برّه ومحشي على الآخر من جوّه. حادق وحلو وبوكسات للشلة، معمول طازة كل يوم.",
      menu: "شوف المنيو", rating: "تقييم العملاء", fans: "متابع على فيسبوك", branches: "فرع في إسكندرية",
    },
    why: {
      title: "ليه فليكي؟",
      fresh: "طازة كل يوم", freshSub: "العجينة بتتفرد والفطير بيدخل الفرن يوميًا.",
      fans: "متابع على فيسبوك", rating: "تقييم العملاء",
      delivery: "دليفري وأكل في الفرع", deliverySub: "اطلب لحد البيت أو تعالى كُل عندنا.",
      where: "إسكندرية والساحل", items: "صنف حادق وحلو",
    },
    box: {
      kicker: "Flaky = Happiness in a Box", title: "سعادة في علبة",
      body: "مش لازم تختار نوع واحد. الشير بوكس فيه 4 أنواع فطير مع بعض، على مقاس القعدة الحلوة مع الصحاب والعيلة.",
      seg: ["ميكس", "بسطرمة", "فراخ"], cta: "اطلب البوكس", sticker: ["4", "أنواع", "في بوكس"],
    },
    match: {
      title: "مش عارف تختار؟", sub: "اختار مزاجك، ولف العجلة، وسيب فليكي يختارلك.",
      moods: { savory: "حادق", sweet: "حلو", squad: "للشلة" },
      spin: "لف العجلة", again: "لف تاني", spinning: "بنختار...", pick: "نصيبك النهارده", cta: "اطلبها",
      idle: "اضغط لف العجلة",
    },
    menu: {
      title: "اختار فطيرتك", sub: (n) => `${n} صنف بين الحادق والحلو، والأسعار بالجنيه المصري.`,
      search: "دوّر على فطيرتك... جبنة، فراخ، نوتيلا",
      empty: (q) => `مفيش نتيجة لـ «${q}». جرّب «جبنة» أو «نوتيلا».`,
      results: (n) => `${n} نتيجة`, clear: "امسح البحث",
      cta: "اطلبها", details: "تفاصيل", addons: "زوّد على فطيرتك", close: "اقفل",
      noPhoto: "الصورة قريب",
    },
    bites: {
      kicker: "وللحلو حكاية تانية", cta: "عايز أجربها", badge: "كنافة + بستاشيو + نوتيلا",
    },
    branches: {
      title: "قريبين منك", body: "دليفري لحد باب البيت، أو تعالى كُل عندنا في الفرع.",
      perks: ["دليفري", "أكل في الفرع", "طازة كل يوم", "إسكندرية والساحل"],
      map: "افتح الخريطة", callKicker: "كلمنا", callTitle: "عندك سؤال؟",
    },
    final: {
      title: "جعان؟", sub: "الفطير طالع من الفرن دلوقتي، وطلبك على بعد ضغطة.", cta: "اطلب فطيرتك دلوقتي",
    },
    foot: "فطير مختلف بطعم فليكي",
    bar: { call: "اتصل", order: "اطلب دلوقتي", branches: "الفروع" },
  },
  en: {
    dir: "ltr", cur: "EGP", blockedNote: "Photos are blocked in this preview. Open the file in your browser to see the pies.", switchTo: "ع", switchLabel: "التحويل للعربي",
    nav: { box: "Share Box", match: "Pick for me", menu: "Menu", branches: "Branches" },
    order: "Order now",
    hero: {
      live: "Delivery", chip: "Alexandria & Sahel", a: "Pies", b: "that hit", c: "different.",
      fresh: "Fresh every day", items: (n) => `${n}+ items`,
      lead: "Oriental feteer, crispy outside and loaded inside. Savory, sweet and share boxes, made fresh every day.",
      menu: "See the menu", rating: "Customer rating", fans: "Facebook followers", branches: "Branches in Alex",
    },
    why: {
      title: "Why Flaky?",
      fresh: "Fresh every day", freshSub: "Dough stretched and pies baked daily.",
      fans: "Facebook followers", rating: "Customer rating",
      delivery: "Delivery & dine-in", deliverySub: "Get it to your door or eat with us.",
      where: "Alexandria & Sahel", items: "savory & sweet items",
    },
    box: {
      kicker: "Flaky = Happiness in a Box", title: "Happiness in a box",
      body: "Why pick just one? Every Share Box holds 4 different pies, made for nights in with friends and family.",
      seg: ["Mix", "Pastrami", "Chicken"], cta: "Order the box", sticker: ["4", "pies", "per box"],
    },
    match: {
      title: "Can't decide?", sub: "Pick your mood, spin the wheel and let Flaky choose for you.",
      moods: { savory: "Savory", sweet: "Sweet", squad: "For the squad" },
      spin: "Spin it", again: "Spin again", spinning: "Picking...", pick: "Today's pick", cta: "Order it",
      idle: "Hit spin",
    },
    menu: {
      title: "Pick your pie", sub: (n) => `${n} savory and sweet items. Prices in Egyptian pounds.`,
      search: "Search... cheese, chicken, Nutella",
      empty: (q) => `No match for “${q}”. Try “cheese” or “Nutella”.`,
      results: (n) => `${n} result${n === 1 ? "" : "s"}`, clear: "Clear search",
      cta: "Order", details: "Details", addons: "Add extra", close: "Close",
      noPhoto: "Photo coming soon",
    },
    bites: {
      kicker: "Sweet tooth?", cta: "I want to try it", badge: "Kunafa + pistachio + Nutella",
    },
    branches: {
      title: "Close to you", body: "Delivered to your door, or come eat with us at the branch.",
      perks: ["Delivery", "Dine-in", "Fresh every day", "Alexandria & Sahel"],
      map: "Open map", callKicker: "Call us", callTitle: "Got a question?",
    },
    final: {
      title: "Hungry?", sub: "Fresh pies are coming out of the oven. Your order is one tap away.", cta: "Order your pie now",
    },
    foot: "Pies that hit different",
    bar: { call: "Call", order: "Order now", branches: "Branches" },
  },
};
