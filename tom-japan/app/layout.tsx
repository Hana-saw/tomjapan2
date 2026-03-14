import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "TOM Japan", template: "%s | TOM Japan" },
  description: "支援技術と3Dプリンターで、当事者とともに「困りごと」を解決する。TOM Japan — Together, Our Mission.",
  keywords: ["TOM Japan","支援技術","AT","3Dプリンター","当事者参画","困りごと","補助具"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen flex flex-col" style={{background:"#FFFBF5"}}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
