/* Menu, prices and photo file names — from Flaky's Keeto page. */

const it = (ar, en, price, img, dAr = "", dEn = "") => ({
  id: en.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name: { ar, en }, price, img, desc: { ar: dAr, en: dEn },
});

export const MENU = [
  {
    id: "savory", label: { ar: "فطير حادق", en: "Savory" },
    items: [
      it("فراخ رانش", "Ranch Chicken", 210, "1786440867365-99789812.webp",
        "فراخ متبلة مع موتزاريلا ورومي وطماطم وفلفل ألوان وزيتون، وفوقها صوص رانش.",
        "Seasoned chicken, mozzarella, roumy cheese, tomato, bell peppers and olives, finished with ranch sauce."),
      it("فيلي ستيك", "Philly Steak", 280, "1786440733844-613923991.webp",
        "فيلي ستيك مستوي مع بصل وهالبينو حار، موتزاريلا وأمريكان تشيز وصوص شيدر.",
        "Philly steak cooked with onions and hot jalapeño, mozzarella, American cheese and cheddar sauce."),
      it("مشكل لحوم", "Mix Beef", 235, "1786440413221-707168418.webp",
        "لحمة مفرومة وسجق وبسطرمة وهوت دوج وسموكد تركي وسلامي مع موتزاريلا ورومي.",
        "Minced beef, sausage, pastrami and hot dog with smoked turkey, salami, mozzarella and roumy."),
      it("كولد كات", "Cold Cut", 210, "1786440207787-689084052.webp",
        "سموكد تركي وهوت دوج وسلامي مع موتزاريلا ورومي وصوص شيدر.",
        "Smoked turkey, hot dog and salami with mozzarella, roumy and cheddar sauce."),
      it("فراخ باربيكيو", "BBQ Chicken", 200, "1786439926315-587109595.webp",
        "فراخ متبلة مع موتزاريلا ورومي وخضار وزيتون، وفوقها صوص باربيكيو.",
        "Seasoned chicken, mozzarella, roumy, veggies and olives, finished with BBQ sauce."),
      it("ألفريدو", "Alfredo", 210, "1791380806642-524147379.jpeg",
        "شرائح فراخ مشوية مع صوص ألفريدو وموتزاريلا وفلفل ألوان.",
        "Grilled chicken strips with Alfredo sauce, mozzarella and bell peppers."),
      it("سجق", "Sausage", 210, "1786440995959-597148439.webp",
        "سجق مع جبنة رومي وموتزاريلا وطماطم وفلفل ألوان وزيتون.",
        "Sausage with roumy, mozzarella, tomato, bell peppers and olives."),
      it("حواوشي لحم", "Hawawshi", 200, "1791380732448-529272595.jpeg",
        "لحمة بلدي بتتبيلة الحواوشي مع رومي وموتزاريلا وسمسم وحبة البركة.",
        "Baladi beef in hawawshi spices with roumy, mozzarella, sesame and black seed."),
      it("لحم مفروم", "Minced Meat", 200, "1791380824577-455893924.jpeg",
        "لحم مفروم مع موتزاريلا وطماطم وزيتون وفلفل ألوان وجبنة تركي.",
        "Minced beef with mozzarella, tomato, olives, bell peppers and Turkish cheese."),
      it("بسطرمة", "Pastrami", 200, "1786440541165-902077214.webp",
        "بسطرمة مع موتزاريلا وطماطم وفلفل ألوان.",
        "Pastrami with mozzarella, tomato and bell peppers."),
      it("ويتش", "Witch", 170, "1786441623835-218064639.webp"),
    ],
  },
  {
    id: "cheese", label: { ar: "مادنس جبنة", en: "Cheese Madness" },
    items: [
      it("كيري سجق", "Kiri Sausage", 235, "1786441762908-166528458.webp",
        "سجق مع موتزاريلا وجبنة كيري وجبنة تركي وطماطم وفلفل ألوان وزيتون.",
        "Sausage with mozzarella, Kiri and Turkish cheese, tomato, bell peppers and olives."),
      it("كيري بسطرمة", "Pastrami Kiri", 220, "1786442101231-846828273.webp",
        "بسطرمة مع موتزاريلا وجبنة كيري وطماطم وفلفل ألوان وزيتون.",
        "Pastrami with mozzarella and Kiri cheese, tomato, bell peppers and olives."),
      it("ميكس جبن", "Mix Cheese", 210, "1786441964460-480674456.webp",
        "ريكفورد وكيري ورومي وموتزاريلا مع صوص شيدر وطماطم وفلفل ألوان وزيتون.",
        "Roquefort, Kiri, roumy and mozzarella with cheddar sauce, tomato, bell peppers and olives."),
    ],
  },
  {
    id: "box", label: { ar: "شير بوكس", en: "Share Box" },
    items: [
      it("شير بوكس ميكس", "Share Box Mix", 410, "1786442472176-822942478.webp",
        "4 أنواع: سجق، ستيك لحم، بسطرمة، فراخ.", "4 pies: sausage, beef steak, pastrami and chicken."),
      it("شير بوكس بسطرمة", "Share Box Pastrami", 410, "1786442585301-113184823.webp",
        "4 أنواع: سجق، ستيك لحم، بسطرمة، لحمة باردة.", "4 pies: sausage, beef steak, pastrami and cold cuts."),
      it("شير بوكس فراخ", "Share Box Chicken", 410, "1786442306449-819193067.webp",
        "4 أنواع: سجق، ستيك لحم، لحمة باردة، فراخ.", "4 pies: sausage, beef steak, cold cuts and chicken."),
    ],
  },
  {
    id: "special", label: { ar: "سبيشال", en: "Specials" },
    items: [
      it("جمبري", "Shrimp", 440, "1791380669115-262613996.jpeg",
        "جمبري مع موتزاريلا ورومي وفلفل ألوان وطماطم وزيتون أسود.",
        "Shrimp with mozzarella, roumy, bell peppers, tomato and black olives."),
      it("سجق بسطرمة", "Sausage Pastrami", 305, "1791380657963-434547845.jpeg",
        "نصها سجق ونصها بسطرمة، مع موتزاريلا وفلفل وطماطم ورومي.",
        "Half sausage, half pastrami, with mozzarella, peppers, tomato and roumy."),
      it("تونة", "Tuna", 295, "1791380765837-8498915.jpeg",
        "تونة قطع مع موتزاريلا ورومي وفلفل ألوان وزيتون.",
        "Tuna chunks with mozzarella, roumy, bell peppers and olives."),
    ],
  },
  {
    id: "sweet", label: { ar: "حلو", en: "Sweet" },
    items: [
      it("فور سيزون", "Four Season", 355, "1786443076480-297047193.webp",
        "أربع نكهات في فطيرة واحدة.", "Four flavours in one pie."),
      it("بستاشيو", "Pistachio", 255, "1786444015229-235675639.webp"),
      it("لوتس", "Lotus", 235, "1786443299667-827810159.webp"),
      it("نوتيلا", "Nutella", 235, "1786443959072-632140484.webp"),
      it("كيندر", "Kinder", 235, "1786443226558-288855279.webp"),
      it("غزل بيروت", "Ghazal Beirut", 235, "1786443158314-380727257.webp"),
      it("المرجان", "Al Marjan", 275, null,
        "فطيرة كاستر كريم بصوص المرجان.", "Custard cream pie with Al Marjan sauce."),
      it("قشطة وعسل", "Cream Honey", 165, "1786442921666-879416694.webp",
        "فطيرة كاستر كريم ولبن مع قشطة وعسل.", "Custard cream and milk pie with eshta and honey."),
      it("قشطة وسكر", "Cream Sugar", 155, "1786442849551-737292426.webp",
        "فطيرة كاستر كريم ولبن مع قشطة وسكر.", "Custard cream and milk pie with eshta and sugar."),
      it("سكر", "Sugar", 120, "1786444062057-931403348.webp",
        "فطيرة كاستر كريم ولبن مع سكر.", "Custard cream and milk pie with sugar."),
      it("بغاشة", "Baghasha", 120, "1791380434998-547185505.jpeg",
        "سكر وجوز هند مع عسل، من غير لبن.", "Sugar and coconut with honey, no milk."),
      it("ميكس سلايز", "Mix Slice", 250, null, "ميكس سلايسات حلو.", "A mix of sweet slices."),
    ],
  },
  {
    id: "crispy", label: { ar: "هش", en: "Flaky & Crispy" },
    items: [
      it("فلاكي بايتس", "Flaky Bites", 295, "1786443016314-668855119.webp",
        "رول فطير محشي كنافة بالبستاشيو، متغطي نوتيلا أو نص نوتيلا ونص قشطة وعسل.",
        "Pie rolls stuffed with pistachio kunafa, topped with Nutella, or half Nutella, half eshta and honey."),
      it("كرواسون مشلتت", "Meshaltet Croissant", 275, "1786442751015-927630038.webp",
        "فطير مشلتت كرواسون سادة.", "Plain croissant-style feteer meshaltet."),
      it("4 قطع مشلتت", "4 Pieces Meshaltet", 110, "1786442677084-301097151.webp",
        "4 قطع مشلتت كرواسون مع عسل نحل وجبنة قديمة.", "4 croissant-style meshaltet pieces with honey and aged cheese."),
    ],
  },
];
export const ALL_ITEMS = MENU.flatMap((c) => c.items.map((i) => ({ ...i, cat: c.id })));
export const byId = (id) => ALL_ITEMS.find((i) => i.id === id);

export const ADDONS = [
  { ar: "جبن زيادة", en: "Extra cheese", price: 40 },
  { ar: "جمبري زيادة", en: "Extra shrimp", price: 105 },
  { ar: "دجاج أو لحوم زيادة", en: "Extra chicken or meat", price: 75 },
  { ar: "كريمة، جبنة قديمة، عسل أو صوص حلو", en: "Cream, aged cheese, honey or sweet sauce", price: 40 },
];

export const MARQUEE = ["ranch-chicken", "philly-steak", "kiri-sausage", "mix-beef", "shrimp", "pistachio", "lotus", "nutella", "ghazal-beirut", "flaky-bites", "share-box-mix", "meshaltet-croissant"];
export const STRIP = ["philly-steak", "four-season", "mix-beef", "nutella", "shrimp", "lotus", "mix-cheese", "cream-honey", "bbq-chicken", "ghazal-beirut", "kiri-sausage", "flaky-bites"];
export const MOODS = [
  { id: "savory", cats: ["savory", "cheese", "special"] },
  { id: "sweet", cats: ["sweet", "crispy"] },
  { id: "squad", cats: ["box"] },
];
