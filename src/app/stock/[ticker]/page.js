"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

const stockData = {
  TSLA: {
    name: "טסלה",
    ticker: "TSLA",
    price: "182.45",
    change: "+4.2%",
    positive: true,
    marketCap: "$580B",
    pe: "45.2",
    description: "חברת טסלה עוסקת בייצור רכבים חשמליים ופתרונות אנרגיה נקייה.",
    chartData: {
      ALL: [40,45,42,50,48,55,52,60,58,65,62,70,68,72,65,75,70,80,78,82],
      "1Y": [50,48,55,52,60,58,65,62,70,68,72,75],
      "1M": [65,60,55,58,48,45,50,55,45,40,50,62,65,55,70,80],
      "1W": [70,68,65,72,75,78,80],
      "1D": [75,77,74,76,78,79,80],
    },
    balance: { cash: "$25B", cashWidth: 74, debt: "$9B", debtWidth: 27 },
    risks: [
      { icon: "⚡", text: "צמיחה חזקה בסכינה רכבים בגובות האחרון." },
      { icon: "📈", text: "שינוי משמעותי בשלי הנהלת הגלובלי של החברה." },
      { icon: "⚠️", text: "סיכון חתרחנו גבוה מצד יצרניות רכב סיניות." },
      { icon: "🔑", text: "הקמת מאוטונומיה בטכנולוגיה בתחום אוטוסנות (FSD)." },
    ],
    financials: {
      netProfit: { label: "רווח נקי", value: "$7.93B", chart: [4,5,4.5,6,7,7.93] },
      revenue: { label: "הכנסות", value: "$25.17B", chart: [15,18,20,22,24,25.17] },
    },
    revenueSources: [
      { icon: "🚗", name: "מכירת רכבים", desc: "הכנסה ישירה ממכירת דגמי Y, S, 3, X." },
      { icon: "⚡", name: "פתרונות אנרגיה", desc: "מכר ה-החברה של פנלים סולאריים ומאלות רבית." },
      { icon: "⚙️", name: "שרותים ותוכנה", desc: "מנוי נהיגה אוטונומית ושירדצי טכניים." },
    ],
    targetPrice: 225,
    analystBuy: 65,
  },
  AAPL: {
    name: "אפל",
    ticker: "AAPL",
    price: "189.43",
    change: "+1.2%",
    positive: true,
    marketCap: "$2.9T",
    pe: "29.1",
    description: "אפל היא חברת הטכנולוגיה הגדולה בעולם, המייצרת את האייפון, המק, האייפד ומוכרת שירותים דיגיטליים.",
    chartData: {
      ALL: [30,35,40,38,45,50,48,55,60,62,65,70,68,72,75,78,80,82,84,85],
      "1Y": [60,62,65,68,70,72,74,76,78,80,82,85],
      "1M": [75,78,76,80,82,79,81,83,82,85,83,86,85,87,86,85],
      "1W": [82,84,83,85,84,86,85],
      "1D": [84,85,84,86,85,86,85],
    },
    balance: { cash: "$162B", cashWidth: 85, debt: "$97B", debtWidth: 51 },
    risks: [
      { icon: "📱", text: "תלות חזקה באייפון — כ-55% מסך ההכנסות." },
      { icon: "🌍", text: "חשיפה גבוהה לשוק הסיני ולסיכוני רגולציה." },
      { icon: "⚠️", text: "תחרות גוברת בשוק הסמארטפונים מסמסונג וחברות סיניות." },
      { icon: "🔑", text: "צמיחה מהירה בעסקי השירותים — iCloud, App Store." },
    ],
    financials: {
      netProfit: { label: "רווח נקי", value: "$97B", chart: [60,70,75,80,90,97] },
      revenue: { label: "הכנסות", value: "$383B", chart: [270,300,330,350,370,383] },
    },
    revenueSources: [
      { icon: "📱", name: "אייפון", desc: "המוצר המרכזי — 55% מההכנסות." },
      { icon: "☁️", name: "שירותים", desc: "App Store, iCloud, Apple Music — צומח מהיר." },
      { icon: "💻", name: "מק ואייפד", desc: "מחשבים וטאבלטים — כ-16% מההכנסות." },
    ],
    targetPrice: 210,
    analystBuy: 72,
  },
  MSFT: {
    name: "מיקרוסופט",
    ticker: "MSFT",
    price: "415.50",
    change: "+2.4%",
    positive: true,
    marketCap: "$3.1T",
    pe: "36.2",
    description: "מיקרוסופט היא חברת ענן ותוכנה מובילה — Azure, Office 365 ו-AI.",
    chartData: {
      ALL: [20,25,30,35,40,45,50,55,60,65,70,75,78,80,82,84,85,87,88,90],
      "1Y": [65,68,70,72,75,78,80,82,84,86,88,90],
      "1M": [82,84,83,85,84,86,85,87,86,88,87,89,88,90,89,90],
      "1W": [86,87,88,89,88,90,90],
      "1D": [88,89,88,90,89,90,90],
    },
    balance: { cash: "$80B", cashWidth: 65, debt: "$42B", debtWidth: 34 },
    risks: [
      { icon: "☁️", text: "תחרות עזה בענן מול AWS של אמזון." },
      { icon: "🤖", text: "השקעה עצומה ב-AI עם Copilot ו-OpenAI." },
      { icon: "⚠️", text: "רגולציה אנטי-מונופולית בארה\'ב ואירופה." },
      { icon: "📈", text: "צמיחת Azure של 28% בשנה — מרשים." },
    ],
    financials: {
      netProfit: { label: "רווח נקי", value: "$88B", chart: [50,60,65,70,80,88] },
      revenue: { label: "הכנסות", value: "$245B", chart: [160,185,200,215,230,245] },
    },
    revenueSources: [
      { icon: "☁️", name: "ענן Azure", desc: "שירותי ענן לחברות — הצמיחה המהירה ביותר." },
      { icon: "📊", name: "Office 365", desc: "Word, Excel, Teams — מנויים יציבים." },
      { icon: "🎮", name: "Xbox ו-Activision", desc: "משחקים ו-Game Pass." },
    ],
    targetPrice: 470,
    analystBuy: 80,
  },
  NVDA: {
    name: "אנבידיה",
    ticker: "NVDA",
    price: "875.28",
    change: "+4.1%",
    positive: true,
    marketCap: "$2.2T",
    pe: "65.3",
    description: "NVIDIA היא יצרנית השבבים המובילה לבינה מלאכותית — שבביה הם הלב הפועם של ChatGPT.",
    chartData: {
      ALL: [5,8,10,15,20,25,30,40,50,55,65,70,72,75,80,82,84,88,90,95],
      "1Y": [50,55,60,65,70,75,80,82,84,88,90,95],
      "1M": [80,82,84,83,85,84,86,85,87,86,88,87,89,88,90,95],
      "1W": [88,89,90,91,92,93,95],
      "1D": [92,93,92,94,93,94,95],
    },
    balance: { cash: "$26B", cashWidth: 70, debt: "$8B", debtWidth: 22 },
    risks: [
      { icon: "🤖", text: "ביקוש עצום לשבבי AI — H100 ו-H200 אזלים." },
      { icon: "📈", text: "צמיחה של 122% בשנה — יוצאת דופן." },
      { icon: "⚠️", text: "הגבלות ייצוא לסין עלולות לפגוע בהכנסות." },
      { icon: "🔑", text: "תחרות גוברת מ-AMD ומשבבים מותאמים (Google, Amazon)." },
    ],
    financials: {
      netProfit: { label: "רווח נקי", value: "$53B", chart: [10,15,20,30,42,53] },
      revenue: { label: "הכנסות", value: "$96B", chart: [20,30,40,55,75,96] },
    },
    revenueSources: [
      { icon: "🤖", name: "מרכזי נתונים (AI)", desc: "שבבים לאימון מודלי AI ענקיים — 78%." },
      { icon: "🎮", name: "Gaming", desc: "כרטיסי מסך לגיימרים — עסק הליבה ההיסטורי." },
      { icon: "🚗", name: "רכב ותעשייה", desc: "שבבים לרכבים אוטונומיים." },
    ],
    targetPrice: 1000,
    analystBuy: 85,
  },
};

const defaultStock = (ticker) => ({
  name: ticker,
  ticker,
  price: "0.00",
  change: "0%",
  positive: false,
  marketCap: "—",
  pe: "—",
  description: "אין לנו נתונים על המניה הזו כרגע. נסה AAPL, MSFT, NVDA, או TSLA.",
  chartData: { "1M": [50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50] },
  balance: { cash: "—", cashWidth: 0, debt: "—", debtWidth: 0 },
  risks: [],
  financials: {
    netProfit: { label: "רווח נקי", value: "—", chart: [0,0,0,0,0,0] },
    revenue: { label: "הכנסות", value: "—", chart: [0,0,0,0,0,0] },
  },
  revenueSources: [],
  targetPrice: 0,
  analystBuy: 50,
});

function buildPath(data, w, h) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * w,
    y: h - ((v - min) / range) * (h * 0.8) - h * 0.1,
  }));
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i - 1];
    const c = pts[i];
    const mx = (p.x + c.x) / 2;
    d += ` C ${mx} ${p.y} ${mx} ${c.y} ${c.x} ${c.y}`;
  }
  return { d, pts };
}

function StockChart({ data, positive }) {
  const w = 300;
  const h = 110;
  const color = positive ? "#34C759" : "#FF3B30";
  const { d, pts } = buildPath(data, w, h);
  const lastPt = pts[pts.length - 1];
  const fillD = `${d} L ${w} ${h + 5} L 0 ${h + 5} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h + 5}`} className="w-full" preserveAspectRatio="none" style={{ height: 120 }}>
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={fillD} fill="url(#grad)" />
      <path d={d} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lastPt.x} cy={lastPt.y} r="4" fill={color} />
    </svg>
  );
}

function MiniChart({ data, color }) {
  const w = 100;
  const h = 40;
  const { d } = buildPath(data, w, h);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none" style={{ height: 40 }}>
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const TIME_FILTERS = ["ALL", "1Y", "1M", "1W", "1D"];

export default function StockPage() {
  const { ticker } = useParams();
  const stock = stockData[ticker?.toUpperCase()] || defaultStock(ticker?.toUpperCase() || "?");
  const [activeTime, setActiveTime] = useState("1M");
  const chartData = stock.chartData[activeTime] || stock.chartData["1M"] || [50];

  return (
    <div className="min-h-screen bg-[#F5F5F7]" dir="rtl">
      <div className="max-w-sm mx-auto bg-[#F5F5F7] min-h-screen pb-28">

        <div className="flex items-center justify-between px-5 pt-14 pb-2">
          <Link href="/" className="w-8 h-8 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" strokeWidth="2.5" strokeLinecap="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </Link>
          <span className="text-[15px] font-semibold text-[#1D1D1F]">ניתוח מניות</span>
          <div className="w-8" />
        </div>

        <div className="px-5 pt-3 space-y-4">

          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <div className="flex items-center gap-2 justify-end mb-1">
              <span className="text-[22px] font-bold text-[#1D1D1F]">{stock.name}</span>
              <span className="bg-[#1D1D1F] text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">{stock.ticker}</span>
            </div>
            <p className="text-[13px] text-[#AEAEB2] text-right mb-4 leading-relaxed">{stock.description}</p>
            <div className="flex items-center gap-3 justify-end">
              <span className={`text-[13px] font-semibold px-3 py-1 rounded-full ${stock.positive ? "bg-[#E8FAF0] text-[#34C759]" : "bg-[#FFEBEA] text-[#FF3B30]"}`}>
                {stock.positive ? "↑" : "↓"} {stock.change}
              </span>
              <span className="text-[32px] font-bold text-[#1D1D1F] tracking-tight">${stock.price}</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <div className="mb-3">
              <StockChart data={chartData} positive={stock.positive} />
            </div>
            <div className="flex items-center justify-between">
              {TIME_FILTERS.map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTime(t)}
                  className={`px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors ${activeTime === t ? "bg-[#1D1D1F] text-white" : "text-[#AEAEB2]"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-3xl p-5 shadow-sm">
              <div className="text-[22px] font-bold text-[#1D1D1F] text-right">{stock.pe}</div>
              <div className="text-[12px] font-semibold text-[#FF9500] text-right mt-1">סכינה רנמה</div>
              <div className="text-[11px] text-[#AEAEB2] text-right mt-0.5">מחיר / רווח למניה</div>
            </div>
            <div className="bg-white rounded-3xl p-5 shadow-sm">
              <div className="text-[22px] font-bold text-[#1D1D1F] text-right">{stock.marketCap}</div>
              <div className="text-[12px] text-[#AEAEB2] text-right mt-1">שווי שוק</div>
              <div className="text-[11px] text-[#AEAEB2] text-right mt-0.5">שווי כלל המניות של החברה</div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <h3 className="text-[15px] font-bold text-[#1D1D1F] text-right mb-4">מאזן החברה</h3>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[13px] font-bold text-[#34C759]">{stock.balance.cash}</span>
                  <span className="text-[13px] font-medium text-[#1D1D1F]">מזומן</span>
                </div>
                <div className="w-full bg-[#F2F2F7] rounded-full h-2.5 overflow-hidden">
                  <div className="h-2.5 rounded-full bg-[#34C759]" style={{ width: `${stock.balance.cashWidth}%` }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[13px] font-bold text-[#FF3B30]">{stock.balance.debt}</span>
                  <span className="text-[13px] font-medium text-[#1D1D1F]">חוב</span>
                </div>
                <div className="w-full bg-[#F2F2F7] rounded-full h-2.5 overflow-hidden">
                  <div className="h-2.5 rounded-full bg-[#FF3B30]" style={{ width: `${stock.balance.debtWidth}%` }} />
                </div>
              </div>
            </div>
            <p className="text-[11px] text-[#34C759] text-right mt-4">להצגת כרטיס אחר מהמסמכים, בוא תסכל על דוח מגמות</p>
          </div>

          {stock.risks.length > 0 && (
            <div className="bg-[#1D1D1F] rounded-3xl p-5 shadow-sm">
              <h3 className="text-[15px] font-bold text-white text-right mb-4">סיכונים חכם</h3>
              <div className="space-y-3">
                {stock.risks.map((risk, i) => (
                  <div key={i} className="flex items-start gap-3 flex-row-reverse">
                    <span className="text-[18px] shrink-0 mt-0.5">{risk.icon}</span>
                    <p className="text-[13px] text-[#D1D1D6] text-right leading-relaxed">{risk.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            {Object.values(stock.financials).map((fin) => (
              <div key={fin.label} className="bg-white rounded-3xl p-4 shadow-sm">
                <div className="text-[11px] font-medium text-[#AEAEB2] text-right mb-1">{fin.label}</div>
                <div className="text-[18px] font-bold text-[#34C759] text-right mb-2">{fin.value}</div>
                <MiniChart data={fin.chart} color="#34C759" />
                <div className="flex items-center justify-between mt-1">
                  {[fin.chart[0], fin.chart[Math.floor(fin.chart.length / 2)], fin.chart[fin.chart.length - 1]].map((v, i) => (
                    <span key={i} className="text-[9px] text-[#AEAEB2]">{v}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <h3 className="text-[15px] font-bold text-[#1D1D1F] text-right mb-4">איך החברה מרוויחה כסף</h3>
            <div className="space-y-4">
              {stock.revenueSources.map((src, i) => (
                <div key={i} className="flex items-start gap-3 flex-row-reverse">
                  <div className="w-10 h-10 rounded-2xl bg-[#F5F5F7] flex items-center justify-center text-[18px] shrink-0">{src.icon}</div>
                  <div className="flex-1 text-right">
                    <div className="text-[14px] font-semibold text-[#1D1D1F]">{src.name}</div>
                    <div className="text-[12px] text-[#AEAEB2] leading-relaxed mt-0.5">{src.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="text-left">
                <div className="text-[10px] font-semibold text-[#AEAEB2] uppercase tracking-wider">TARGET PRICE</div>
                <div className="text-[18px] font-bold text-[#1D1D1F]">${stock.targetPrice.toLocaleString()}</div>
              </div>
              <h3 className="text-[15px] font-bold text-[#1D1D1F]">מה חושבים האנליסטים</h3>
            </div>
            <div className="relative h-4 rounded-full overflow-hidden mb-3" style={{ background: "linear-gradient(to left, #FF3B30 0%, #FF9500 40%, #34C759 100%)" }}>
              <div
                className="absolute w-4 h-4 bg-white rounded-full shadow-md border-2 border-[#1D1D1F]"
                style={{ left: `${100 - stock.analystBuy}%`, top: "50%", transform: "translateX(50%) translateY(-50%)" }}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-[#FF3B30]">מכירה</span>
              <span className="text-[12px] font-medium text-[#FF9500]">המחזק</span>
              <span className="text-[12px] font-medium text-[#34C759]">קנייה</span>
            </div>
          </div>

          <p className="text-center text-[11px] text-[#AEAEB2] pb-2">הנתונים הם לצרכי הדגמה בלבד ואינם ייעוץ פיננסי.</p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 flex justify-center pointer-events-none">
        <div className="w-full max-w-sm bg-white border-t border-[#E5E5EA] px-10 pt-3 pb-6 flex items-center justify-around pointer-events-auto">
          <Link href="/" className="flex flex-col items-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#AEAEB2" strokeWidth="2" strokeLinecap="round">
              <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
              <path d="M9 21V12h6v9" />
            </svg>
          </Link>
          <button className="flex flex-col items-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7.5" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
