import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "財務分析ガイド | Financial Analysis Guide",
  description:
    "財務諸表の読み方から主要な財務指標の計算方法まで、財務分析の基礎を解説します。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-[var(--color-bg)] text-[var(--color-text)] antialiased">
        {children}
      </body>
    </html>
  );
}
