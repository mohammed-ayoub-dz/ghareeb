import type { Metadata } from "next";
import {  Readex_Pro } from "next/font/google";
import "./globals.css";



const arabic_font = Readex_Pro({
  weight: "400",
  subsets : ["arabic"],
})

export const metadata: Metadata = {
  title: "ghareeb",
  description: "ماركة جزائرية بلمسة إسلامية",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      className={`${arabic_font.className} h-full antialiased`}
      dir="rtl"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
