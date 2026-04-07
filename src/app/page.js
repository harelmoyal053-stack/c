"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const popularStocks = [
  { ticker: "AAPL", name: "אפל", price: "189.43", change: "+1.2%", positive: true, exchange: "NASDAQ" },
  { ticker: "TSLA", name: "טסלה", price: "175.22", change: "-0.8%", positive: false, exchange: "NASDAQ" },
  { ticker: "MSFT", name: "מיקרוסופט", price: "415.50", change: "+2.4%", positive: true, exchange: "NASDAQ" },
  { ticker: "NVDA", name: "אנבידיה", price: "875.28", change: "+4.1%", positive: true, exchange: "NASDAQ" },
];

const filterChips = ["S&P 500", "טסלה", "אפל", "גוגל/אלפבית"];

function HomeIcon({ active }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? "#1D1D1F" : "none"} stroke={active ? "none" : "#AEAEB2"} strokeWidth="2">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
      <path d="M9 21V12h6v9" fill="none" stroke={active ? "#1D1D1F" : "#AEAEB2"} strokeWidth="2" />
    </svg>
  );
}

function SearchIcon({ active }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#1D1D1F" : "#AEAEB2"} strokeWidth="2.2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7.5" />
      <line x1="16.5" y1="16.5" x2="21" y2="21" />
    </svg>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeChip, setActiveChip] = useState("S&P 500");
  const router = useRouter();

  function handleSearch(e) {
    e.preventDefault();
    const ticker = query.trim().toUpperCase();
    if (ticker) router.push(`/stock/${ticker}`);
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7]" dir="rtl">
      <div className="max-w-sm mx-auto bg-[#F5F5F7] min-h-screen pb-28">

        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-14 pb-2">
          <div className="w-8 h-8" />
          <span className="text-[15px] font-semibold text-[#1D1D1F]">ניתוח מניות</span>
          <div className="w-8 h-8 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" strokeWidth="2.5" strokeLinecap="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </div>
        </div>

        {/* Search section */}
        <div className="px-5 pt-5 pb-4">
          <h1 className="text-[28px] font-bold text-[#1D1D1F] mb-5 leading-snug">
            חפש מנייה לניתוח
          </h1>

          {/* Search input */}
          <form onSubmit={handleSearch} className="relative mb-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="חפש לפי שם או סימנול..."
              className="w-full bg-white rounded-2xl py-3.5 pr-5 pl-12 text-[14px] text-[#1D1D1F] placeholder-[#AEAEB2] border-0 shadow-sm outline-none text-right"
              dir="rtl"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#AEAEB2" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="7.5" />
                <line x1="16.5" y1="16.5" x2="21" y2="21" />
              </svg>
            </div>
          </form>

          {/* Filter chips */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar flex-row-reverse">
            {filterChips.map((chip) => (
              <button
                key={chip}
                onClick={() => setActiveChip(chip)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                  activeChip === chip
                    ? "bg-[#1D1D1F] text-white"
                    : "bg-white text-[#1D1D1F] border border-[#E5E5EA]"
                }`}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Popular stocks */}
        <div className="px-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[13px] font-medium text-[#AEAEB2]">הכל</span>
            <span className="text-[15px] font-bold text-[#1D1D1F]">מניות פופולריות</span>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
            {popularStocks.map((stock, idx) => (
              <Link key={stock.ticker} href={`/stock/${stock.ticker}`}>
                <div
                  className={`flex items-center justify-between px-5 py-4 active:bg-[#F5F5F7] transition-colors ${
                    idx < popularStocks.length - 1 ? "border-b border-[#F2F2F7]" : ""
                  }`}
                >
                  {/* Left: price + change */}
                  <div className="text-left">
                    <div className="text-[15px] font-bold text-[#1D1D1F]">{stock.price}$</div>
                    <div className={`text-[13px] font-medium flex items-center gap-0.5 ${stock.positive ? "text-[#34C759]" : "text-[#FF3B30]"}`}>
                      <span>{stock.positive ? "↑" : "↓"}</span>
                      <span>{stock.change}</span>
                    </div>
                  </div>

                  {/* Right: name + ticker */}
                  <div className="text-right">
                    <div className="text-[15px] font-bold text-[#1D1D1F]">{stock.name}</div>
                    <div className="text-[13px] text-[#AEAEB2]">{stock.ticker} • {stock.exchange}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 flex justify-center pointer-events-none">
        <div className="w-full max-w-sm bg-white border-t border-[#E5E5EA] px-10 pt-3 pb-6 flex items-center justify-around pointer-events-auto">
          <button className="flex flex-col items-center">
            <HomeIcon active={true} />
          </button>
          <button className="flex flex-col items-center">
            <SearchIcon active={false} />
          </button>
        </div>
      </div>
    </div>
  );
}
