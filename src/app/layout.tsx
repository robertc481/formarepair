import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "FORMA Surface Repair — renowacja powierzchni w Poznaniu",
    template: "%s | FORMA Surface Repair",
  },
  description:
    "Naprawa blatów, wanien, płytek, mebli i innych powierzchni twardych w Poznaniu i okolicach. Prześlij zdjęcia uszkodzenia i otrzymaj wycenę.",
  openGraph: {
    locale: "pl_PL",
    type: "website",
    title: "FORMA Surface Repair — renowacja powierzchni w Poznaniu",
    description:
      "Precyzyjna naprawa i rekonstrukcja powierzchni twardych w Poznaniu i okolicach.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
