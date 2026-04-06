import Link from "next/link";

const stockData = {
  AAPL: {
    name: "Apple Inc.",
    ticker: "AAPL",
    price: "228.50",
    change: "+1.2%",
    positive: true,
    marketCap: "3.5T",
    sector: "טכנולוגיה",
    description: "אפל היא חברת הטכנולוגיה הגדולה בעולם, המייצרת את האייפון, המק, האייפד ומוכרת שירותים דיגיטליים למאות מיליוני לקוחות ברחבי העולם.",
    aiSummary: {
      growth: "ההכנסות של אפל גדלות בקצב יציב של כ-6% בשנה — לא צמיחה מטאורית, אבל עקבית ואמינה.",
      profit: "החברה רווחית ביותר: על כל 100 דולר של מכירות, היא שומרת כ-26 דולר כרווח נקי — מספר מרשים מאוד.",
      risk: "הסיכון הגדול הוא תלות חזקה באייפון (55% מההכנסות) — אם מכירות הטלפון ייפלו, כל החברה תרגיש את זה.",
    },
    financials: {
      revenue: { value: 383, label: "הכנסות שנתיות", unit: "מיליארד $", bar: 92, note: "הכנסות הן כמה כסף אפל קיבלה מלקוחות לפני שהורידה כלשהי הוצאה." },
      netProfit: { value: 97, label: "רווח נקי", unit: "מיליארד $", bar: 70, note: "הרווח הנקי הוא מה שנשאר אחרי שאפל שילמה את כל ההוצאות שלה — זה הכסף האמיתי." },
      grossMargin: { value: "45%", label: "מרווח גולמי", bar: 45, note: "על כל 100 דולר של מכירות, 45 דולר נשארים אחרי עלות הייצור — לפני הוצאות אחרות." },
    },
    revenueSources: [
      { name: "אייפון", percent: 55, color: "bg-[#1D1D1F]", note: "המוצר המרכזי של אפל — הסמארטפון הפופולרי בעולם" },
      { name: "שירותים", percent: 22, color: "bg-blue-500", note: "App Store, iCloud, Apple Music — הכנסות חוזרות וצומחות מהר" },
      { name: "מק", percent: 9, color: "bg-purple-400", note: "מחשבים ניידים ושולחניים למשתמשים וחברות" },
      { name: "אייפד", percent: 7, color: "bg-orange-400", note: "טאבלטים לצרכנים ותחום החינוך" },
      { name: "אחר", percent: 7, color: "bg-gray-300", note: "Apple Watch, AirPods ואביזרים נוספים" },
    ],
  },
  MSFT: {
    name: "Microsoft Corporation",
    ticker: "MSFT",
    price: "415.30",
    change: "+0.8%",
    positive: true,
    marketCap: "3.1T",
    sector: "טכנולוגיה",
    description: "מיקרוסופט היא אחת מחברות הטכנולוגיה הגדולות בעולם, עם עסקי ענן ענקיים (Azure), חבילת Office, ומשחקי Xbox — לצד השקעה עצומה בבינה מלאכותית.",
    aiSummary: {
      growth: "מיקרוסופט צומחת בקצב מרשים של כ-15% בשנה, בעיקר בזכות עסקי הענן שמואצים בצורה יוצאת דופן.",
      profit: "החברה רווחית מאוד: היא שומרת כ-35 דולר מכל 100 דולר של מכירות — אחד היחסים הטובים בתעשייה.",
      risk: "התחרות בענן מול Amazon ו-Google היא עצומה, וכל האטה בצמיחת Azure עלולה להוריד את מחיר המניה משמעותית.",
    },
    financials: {
      revenue: { value: 245, label: "הכנסות שנתיות", unit: "מיליארד $", bar: 65, note: "הכנסות הן כמה כסף מיקרוסופט קיבלה מלקוחות לפני כל הוצאה." },
      netProfit: { value: 88, label: "רווח נקי", unit: "מיליארד $", bar: 65, note: "הרווח הנקי הוא מה שנשאר לאחר שכל ההוצאות שולמו." },
      grossMargin: { value: "70%", label: "מרווח גולמי", bar: 70, note: "על כל 100 דולר, 70 דולר נשארים אחרי עלויות הייצור — גבוה מאוד!" },
    },
    revenueSources: [
      { name: "ענן (Azure)", percent: 43, color: "bg-blue-500", note: "שירותי ענן לחברות — הצמיחה המהירה ביותר של מיקרוסופט" },
      { name: "Office 365", percent: 32, color: "bg-[#1D1D1F]", note: "תוכנות Word, Excel, Teams — מנויים חודשיים יציבים" },
      { name: "Xbox ומשחקים", percent: 14, color: "bg-green-500", note: "קונסולת Xbox, Game Pass ו-Activision Blizzard" },
      { name: "Windows", percent: 11, color: "bg-purple-400", note: "מערכת ההפעלה הנפוצה ביותר בעולם למחשבים" },
    ],
  },
  NVDA: {
    name: "NVIDIA Corporation",
    ticker: "NVDA",
    price: "875.40",
    change: "+3.1%",
    positive: true,
    marketCap: "2.2T",
    sector: "טכנולוגיה",
    description: "NVIDIA היא יצרנית השבבים המובילה לבינה מלאכותית — השבבים שלה (GPU) הם הלב הפועם של רוב מערכות ה-AI בעולם, כולל ChatGPT.",
    aiSummary: {
      growth: "NVIDIA צומחת בקצב מדהים של מעל 100% בשנה — כמעט שלא קיים כזה בחברה בשווי טריליון דולר.",
      profit: "החברה רווחית בצורה יוצאת דופן: על כל 100 דולר של מכירות, כ-55 דולר הם רווח נקי.",
      risk: "הסיכון הגדול הוא שהביקוש לשבבי AI הוא ציקלי — אם חברות יפסיקו להשקיע ב-AI, ההכנסות יירדו בחדות.",
    },
    financials: {
      revenue: { value: 96, label: "הכנסות שנתיות", unit: "מיליארד $", bar: 50, note: "הכנסות של NVIDIA קפצו פי 3 תוך שנה בזכות ביקוש עצום לשבבי AI." },
      netProfit: { value: 53, label: "רווח נקי", unit: "מיליארד $", bar: 80, note: "הרווח הנקי גבוה באופן יוצא דופן — NVIDIA שומרת יותר מחצי מהמכירות כרווח." },
      grossMargin: { value: "74%", label: "מרווח גולמי", bar: 74, note: "על כל 100 דולר של מכירות, 74 דולר נשארים לאחר עלויות הייצור." },
    },
    revenueSources: [
      { name: "מרכזי נתונים (AI)", percent: 78, color: "bg-green-500", note: "שבבים לאימון ולהרצת מודלי AI ענקיים — הצמיחה העיקרית" },
      { name: "משחקים (Gaming)", percent: 14, color: "bg-purple-400", note: "כרטיסי מסך לגיימרים — עסק הליבה ההיסטורי של NVIDIA" },
      { name: "רכב וייצור", percent: 5, color: "bg-orange-400", note: "שבבים לרכבים אוטונומיים ולאוטומציה תעשייתית" },
      { name: "אחר", percent: 3, color: "bg-gray-300", note: "מחקר, ויזואליזציה וסקטורים נוספים" },
    ],
  },
  GOOGL: {
    name: "Alphabet Inc.",
    ticker: "GOOGL",
    price: "175.60",
    change: "-0.4%",
    positive: false,
    marketCap: "2.2T",
    sector: "טכנולוגיה",
    description: "Alphabet היא חברת האם של גוגל — החברה שמפעילה את מנוע החיפוש הגדול בעולם, את YouTube, את מערכת ההפעלה Android, ואת שירותי הענן Google Cloud.",
    aiSummary: {
      growth: "גוגל צומחת בקצב נאה של כ-11% בשנה — בעיקר בזכות צמיחה חזקה בפרסום דיגיטלי ובענן.",
      profit: "החברה רווחית מאוד: על כל 100 דולר של מכירות, גוגל שומרת כ-24 דולר כרווח נקי — ביצועים מצוינים.",
      risk: "הסיכון הגדול הוא תלות בפרסום (77% מהכנסות) — כלכלה חלשה תפגע בתקציבי הפרסום ותוריד את הכנסות גוגל.",
    },
    financials: {
      revenue: { value: 307, label: "הכנסות שנתיות", unit: "מיליארד $", bar: 80, note: "הכנסות גוגל מגיעות בעיקר ממכירת פרסום ממוקד לכל מי שמחפש ברשת." },
      netProfit: { value: 74, label: "רווח נקי", unit: "מיליארד $", bar: 60, note: "הרווח הנקי הוא מה שנשאר לגוגל אחרי כל ההוצאות — מספר ענק." },
      grossMargin: { value: "57%", label: "מרווח גולמי", bar: 57, note: "על כל 100 דולר, 57 דולר נשארים אחרי עלויות הייצור — גבוה מאוד." },
    },
    revenueSources: [
      { name: "חיפוש גוגל", percent: 57, color: "bg-[#1D1D1F]", note: "פרסומות שמוצגות כשאנשים מחפשים מילות מפתח בגוגל" },
      { name: "YouTube", percent: 10, color: "bg-red-500", note: "פרסומות לפני סרטונים ובמהלכם — פלטפורמת הוידאו הגדולה בעולם" },
      { name: "Google Cloud", percent: 12, color: "bg-blue-500", note: "שירותי ענן לחברות — העסק הצומח הכי מהר בגוגל" },
      { name: "רשת גוגל", percent: 10, color: "bg-purple-400", note: "פרסומות שמוצגות באתרים אחרים דרך רשת הפרסום של גוגל" },
      { name: "אחר", percent: 11, color: "bg-gray-300", note: "Google Play, חומרה (Pixel, Nest) ושירותים נוספים" },
    ],
  },
  AMZN: {
    name: "Amazon.com Inc.",
    ticker: "AMZN",
    price: "192.10",
    change: "+0.6%",
    positive: true,
    marketCap: "2.0T",
    sector: "מסחר וטכנולוגיה",
    description: "אמזון היא הרבה יותר מחנות אינטרנט — היא מפעילה את שירות הענן הגדול בעולם (AWS), חנות מכולת (Whole Foods), ופלטפורמת שידור (Prime Video).",
    aiSummary: {
      growth: "אמזון צומחת בקצב מרשים של כ-12% בשנה, עם צמיחה מואצת במיוחד בענן ובפרסום הדיגיטלי.",
      profit: "הרווחיות של אמזון השתפרה מאוד: על כל 100 דולר מכירות, היא שומרת כ-7 דולר — נמוך בהשוואה לטכנולוגיה, אבל צומח בקצב מהיר.",
      risk: "הסיכון הגדול הוא הרגישות לצריכה הפרטית — בעת מיתון, אנשים קונים פחות אונליין ואמזון תרגיש את זה מיד.",
    },
    financials: {
      revenue: { value: 575, label: "הכנסות שנתיות", unit: "מיליארד $", bar: 100, note: "אמזון היא אחת החברות עם ההכנסות הגבוהות ביותר בעולם — מרבית הכסף מגיע ממכירות קמעונאיות." },
      netProfit: { value: 30, label: "רווח נקי", unit: "מיליארד $", bar: 30, note: "הרווח הנקי של אמזון נמוך יחסית כי היא משקיעה כסף עצום בצמיחה ותשתיות." },
      grossMargin: { value: "47%", label: "מרווח גולמי", bar: 47, note: "על כל 100 דולר, 47 דולר נשארים אחרי עלויות — הענן מרוויח הרבה, הקמעונאות פחות." },
    },
    revenueSources: [
      { name: "קמעונאות מקוונת", percent: 39, color: "bg-[#1D1D1F]", note: "מכירת מוצרים ישירות ללקוחות דרך amazon.com" },
      { name: "AWS (ענן)", percent: 17, color: "bg-orange-400", note: "שירותי ענן לחברות — הכי רווחי מכל מגזרי אמזון" },
      { name: "מוכרי צד שלישי", percent: 24, color: "bg-blue-400", note: "עמלות ממוכרים חיצוניים שמוכרים דרך הפלטפורמה של אמזון" },
      { name: "פרסום", percent: 9, color: "bg-yellow-400", note: "פרסומות שמוכרים משלמים כדי להופיע בראש תוצאות החיפוש" },
      { name: "מנויים (Prime)", percent: 7, color: "bg-purple-400", note: "דמי מנוי חודשיים/שנתיים ל-Prime שכוללים משלוח ו-Prime Video" },
      { name: "אחר", percent: 4, color: "bg-gray-300", note: "Whole Foods, מכשירי Alexa ושירותים נוספים" },
    ],
  },
  TSLA: {
    name: "Tesla Inc.",
    ticker: "TSLA",
    price: "245.80",
    change: "-1.8%",
    positive: false,
    marketCap: "783B",
    sector: "רכב ואנרגיה",
    description: "טסלה היא יצרנית רכב החשמל המובילה בעולם, עם מפעלי ייצור בארה\"ב, גרמניה וסין — ובמקביל מפתחת טכנולוגיות אנרגיה סולארית ונהיגה עצמאית.",
    aiSummary: {
      growth: "הצמיחה של טסלה האטה מאוד — מ-50% בשנה בעבר לכ-2% כיום, בעקבות תחרות חזקה מחברות סיניות.",
      profit: "הרווחיות ירדה: על כל 100 דולר מכירות, טסלה שומרת כ-5 דולר — פחות ממחצי מה שהיה לפני שנתיים.",
      risk: "הסיכון הגדול הוא התחרות ממתחרות סיניות כמו BYD שמוכרות רכבים חשמליים זולים יותר — עם נתח שוק גדל.",
    },
    financials: {
      revenue: { value: 97, label: "הכנסות שנתיות", unit: "מיליארד $", bar: 51, note: "מרבית ההכנסות של טסלה מגיעות ממכירת רכבים חשמליים ברחבי העולם." },
      netProfit: { value: 7, label: "רווח נקי", unit: "מיליארד $", bar: 18, note: "הרווח הנקי ירד משמעותית בשנה האחרונה עקב הפחתות מחירים שנועדו לשמור על מכירות." },
      grossMargin: { value: "18%", label: "מרווח גולמי", bar: 18, note: "על כל 100 דולר, רק 18 דולר נשארים אחרי עלות ייצור הרכב — נמוך מהרמות ההיסטוריות." },
    },
    revenueSources: [
      { name: "מכירת רכבים", percent: 85, color: "bg-[#1D1D1F]", note: "Model 3, Model Y, Model S/X — המוצרים המרכזיים של טסלה" },
      { name: "אנרגיה ואחסון", percent: 8, color: "bg-green-500", note: "פאנלים סולאריים ומצברי Powerwall לבתים ולחברות" },
      { name: "שירותים", percent: 7, color: "bg-blue-400", note: "תחזוקה, תוכנה (FSD), ביטוח ורשת טעינת Supercharger" },
    ],
  },
};

const defaultStock = {
  name: "מניה לא ידועה",
  ticker: "N/A",
  price: "0.00",
  change: "0%",
  positive: false,
  marketCap: "—",
  sector: "—",
  description: "אין לנו נתונים על המניה הזו כרגע. נסה AAPL, MSFT, NVDA, GOOGL, AMZN, או TSLA.",
  aiSummary: {
    growth: "אין מידע זמין.",
    profit: "אין מידע זמין.",
    risk: "אין מידע זמין.",
  },
  financials: {
    revenue: { value: 0, label: "הכנסות שנתיות", unit: "מיליארד $", bar: 0, note: "אין נתונים." },
    netProfit: { value: 0, label: "רווח נקי", unit: "מיליארד $", bar: 0, note: "אין נתונים." },
    grossMargin: { value: "—", label: "מרווח גולמי", bar: 0, note: "אין נתונים." },
  },
  revenueSources: [],
};

function BarIndicator({ value, color = "bg-[#1D1D1F]" }) {
  return (
    <div className="w-full bg-[#F5F5F7] rounded-full h-2 overflow-hidden">
      <div
        className={`h-2 rounded-full ${color} transition-all duration-700 ease-out`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export default async function StockPage({ params }) {
  const { ticker } = await params;
  const stock = stockData[ticker.toUpperCase()] || { ...defaultStock, ticker: ticker.toUpperCase() };

  return (
    <main className="min-h-screen bg-[#FBFBFB]" dir="rtl">
      {/* Nav */}
      <div className="max-w-4xl mx-auto px-6 pt-10 pb-2">
        <Link href="/" className="inline-flex items-center gap-2 text-[#86868B] hover:text-[#1D1D1F] transition-all duration-300 ease-out text-sm font-medium">
          <span>→</span>
          <span>חזרה לדף הבית</span>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">

        {/* 1. Overview card */}
        <div className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 ease-out">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1 flex-row-reverse md:flex-row-reverse justify-end">
                <span className="text-[#86868B] text-sm font-semibold bg-[#F5F5F7] px-3 py-1 rounded-xl">{stock.sector}</span>
                <span className="text-[#86868B] text-base font-medium">{stock.ticker}</span>
              </div>
              <h1 className="text-4xl font-bold text-[#1D1D1F] mb-4 tracking-tight">{stock.name}</h1>
              <p className="text-[#86868B] leading-relaxed text-base max-w-lg">{stock.description}</p>
            </div>
            <div className="text-right md:text-left shrink-0">
              <div className="text-5xl font-bold text-[#1D1D1F] tracking-tight">${stock.price}</div>
              <div className={`text-lg font-semibold mt-2 ${stock.positive ? "text-green-500" : "text-red-500"}`}>
                {stock.change} היום
              </div>
              <div className="text-[#86868B] text-sm mt-1">שווי שוק: {stock.marketCap}</div>
            </div>
          </div>
        </div>

        {/* 2. AI Smart Summary */}
        <div className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 ease-out">
          <div className="flex items-center gap-3 mb-8 justify-end">
            <h2 className="text-2xl font-bold text-[#1D1D1F]">השורה התחתונה</h2>
            <span className="text-3xl">🤖</span>
          </div>
          <div className="space-y-5">
            {[
              { icon: "📈", label: "צמיחה", text: stock.aiSummary.growth, bg: "bg-green-50", dot: "bg-green-400" },
              { icon: "💵", label: "רווחיות", text: stock.aiSummary.profit, bg: "bg-blue-50", dot: "bg-blue-400" },
              { icon: "⚠️", label: "סיכון", text: stock.aiSummary.risk, bg: "bg-orange-50", dot: "bg-orange-400" },
            ].map((item) => (
              <div key={item.label} className={`${item.bg} rounded-2xl p-6 transition-all duration-300 ease-out`}>
                <div className="flex items-start gap-4 flex-row-reverse">
                  <div className="text-2xl shrink-0">{item.icon}</div>
                  <div className="flex-1 text-right">
                    <div className="flex items-center gap-2 mb-2 justify-end">
                      <p className="text-sm font-bold text-[#1D1D1F]">{item.label}</p>
                      <div className={`w-2 h-2 rounded-full ${item.dot}`} />
                    </div>
                    <p className="text-[#1D1D1F] leading-relaxed">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Financials */}
        <div className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 ease-out">
          <h2 className="text-2xl font-bold text-[#1D1D1F] mb-8 text-right">נתונים פיננסיים</h2>
          <div className="space-y-8">
            {Object.values(stock.financials).map((item) => (
              <div key={item.label} className="transition-all duration-300 ease-out">
                <div className="flex items-end justify-between mb-3">
                  <p className="text-[#86868B] text-sm">{item.note}</p>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-[#1D1D1F]">
                      {typeof item.value === "number" ? item.value : item.value}
                      {typeof item.value === "number" && <span className="text-sm font-normal text-[#86868B] mr-1">{item.unit}</span>}
                    </span>
                    <p className="text-[#86868B] text-sm mt-0.5">{item.label}</p>
                  </div>
                </div>
                <BarIndicator value={item.bar} color={item.bar > 60 ? "bg-green-400" : item.bar > 35 ? "bg-blue-400" : "bg-orange-400"} />
              </div>
            ))}
          </div>
        </div>

        {/* 4. Revenue Sources */}
        {stock.revenueSources.length > 0 && (
          <div className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 ease-out">
            <div className="flex items-center gap-3 mb-8 justify-end">
              <h2 className="text-2xl font-bold text-[#1D1D1F]">מאיפה מגיע הכסף?</h2>
              <span className="text-3xl">💰</span>
            </div>
            <div className="space-y-6">
              {stock.revenueSources.map((source) => (
                <div key={source.name} className="transition-all duration-300 ease-out">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#86868B] text-sm font-semibold">{source.percent}%</span>
                    <div className="text-right">
                      <span className="text-[#1D1D1F] font-semibold">{source.name}</span>
                      <p className="text-[#86868B] text-sm">{source.note}</p>
                    </div>
                  </div>
                  <div className="w-full bg-[#F5F5F7] rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-2.5 rounded-full ${source.color} transition-all duration-700 ease-out`}
                      style={{ width: `${source.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer note */}
        <p className="text-center text-[#86868B] text-xs pb-8">
          הנתונים הם לצרכי הדגמה בלבד ואינם ייעוץ פיננסי.
        </p>
      </div>
    </main>
  );
}
