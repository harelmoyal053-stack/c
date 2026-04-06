import "./globals.css";

export const metadata = {
  title: "מניות - ניתוח חכם",
  description: "פלטפורמת ניתוח מניות בעברית",
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FBFBFB] text-[#1D1D1F]" style={{ fontFamily: "'SF Pro Display', 'Helvetica Neue', Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
