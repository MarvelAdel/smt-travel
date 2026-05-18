import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "../context/LanguageContext";

export const metadata: Metadata = {
  title: "San Mena Travel | سان مينا ترافل للسياحة والرحلات",
  description: "Book your exclusive vacation with San Mena Travel (سان مينا ترافل للسياحة والرحلات). Discover over 119+ premium resorts, dynamic seasonal rates, and instant booking confirmations in Hurghada, Sharm El Sheikh, and El-Alamein.",
  icons: {
    icon: "/favicon.ico"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        <LanguageProvider>
          <main className="min-h-screen flex flex-col">
            {children}
          </main>
        </LanguageProvider>
      </body>
    </html>
  );
}
