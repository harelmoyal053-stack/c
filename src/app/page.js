"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const popularStocks = [
  { ticker: "AAPL", name: "Apple", price: "228.50", change: "+1.2%", positive: true, desc: "טכנולוגיה • חומרה ותוכנה" },
  { ticker: "MSFT", name: "Microsoft", price: "415.30", change: "+0.8%", positive: true, desc: "טכנולוגיה • ענן ותוכנה" },
  { ticker: "GOOGL", name: "Alphabet", price: "175.60", change: "-0.4%", positive: false, desc: "טכנולוגיה • פרסום וענן" },
  { ticker: "NVDA", name: "NVIDIA", price: "875.40", change: "+3.1%", positive: true, desc: "טכנולוגיה • שבבים ובינה מלאכותית" },
  { ticker: "AMZN", name: "Amazon", price: "192.10", change: "+0.6%", positive: true, desc: "מסחר • ענן וקמעונאות" },
  { ticker: "TSLA", name: "Tesla", price: "245.80", change: "-1.8%", positive: false, desc: "רכב • חשמל ואנרגיה" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch(e) {
    e.preventDefault();
    const ticker = query.trim().toUpperCase();
    if (ticker) router.push(`/stock/${ticker}`);
  }

  return (
    <main className="min-h-screen bg-[#FBFBFB]">
      {/* Hero */}
      <div className="flex flex-col items-center justify-center px-6 pt-32 pb-20">
        <p className="text-sm font-medium tracking-widest text-[#86868B] uppercase mb-4 transition-all duration-300 ease-out">
          ניתוח מניות חכם
        </p>
        <h1 className="text-5xl md:text-7xl font-bold text-[#1D1D1F] text-center leading-tight mb-4 tracking-tight transition-all duration-300 ease-out">
          הבן כל מניה.
        </h1>
        <p className="text-xl text-[#86868B] text-center mb-16 max-w-md leading-relaxed transition-all duration-300 ease-out">
          ניתוח פשוט, ברור, וחכם — בעברית.
        </p>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="w-full max-w-xl relative">
          <div className="relative group">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="חפש מניה... (AAPL, MSFT, TSLA)"
              className="w-full bg-white rounded-3xl py-5 px-8 text-[#1D1D1F] text-lg placeholder-[#86868B] shadow-[0_8px_30px_rgb(0,0,0,0.06)] focus:shadow-[0_8px_40px_rgb(0,0,0,0.10)] transition-all duration-300 ease-out border-0 text-right"
              dir="rtl"
            />
            <button
              type="submit"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#1D1D1F] text-white text-sm font-medium px-5 py-2.5 rounded-2xl hover:bg-[#3a3a3c] transition-all duration-300 ease-out"
            >
              חפש
            </button>
          </div>
        </form>
      </div>

      {/* Popular stocks */}
      <div className="max-w-5xl mx-auto px-6 pb-32">
        <p className="text-sm font-medium text-[#86868B] mb-8 text-right tracking-wide">
          מניות פופולריות
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularStocks.map((stock) => (
            <Link key={stock.ticker} href={`/stock/${stock.ticker}`}>
              <div className="bg-white rounded-3xl p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 ease-out cursor-pointer">
                <div className="flex items-start justify-between mb-5">
                  <div className={`text-sm font-semibold px-3 py-1 rounded-xl transition-all duration-300 ease-out ${stock.positive ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"}`}>
                    {stock.change}
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-[#1D1D1F] text-lg leading-tight">{stock.name}</div>
                    <div className="text-[#86868B] text-sm font-medium">{stock.ticker}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[#1D1D1F] tracking-tight">${stock.price}</div>
                  <div className="text-[#86868B] text-sm mt-2">{stock.desc}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
