import StockPageClient from "./StockPageClient";

export async function generateStaticParams() {
  return ["TSLA", "AAPL", "MSFT", "NVDA"].map((ticker) => ({ ticker }));
}

export default async function StockPage({ params }) {
  const { ticker } = await params;
  return <StockPageClient ticker={ticker.toUpperCase()} />;
}
