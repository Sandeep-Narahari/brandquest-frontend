import type { Metadata } from "next";
import { Bodoni_Moda, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  // Bodoni works well for the high-contrast look
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400"], // Light weights
});

export const metadata: Metadata = {
  title: "BrandQuest",
  description: "Connect brands with creators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bodoni.variable} ${inter.variable} antialiased font-light tracking-widest selection:bg-black selection:text-white`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
