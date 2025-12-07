import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

export const metadata: Metadata = {
  title: "Loyalty System - نظام الولاء",
  description: "An integrated platform for managing loyalty programs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="font-arabic">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

