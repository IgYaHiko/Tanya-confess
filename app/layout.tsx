import type { Metadata } from "next";
import ExperienceProvider from "@/components/providers/ExperienceProvider";

import {
  Cormorant_Garamond,
  Dancing_Script,
  Inter,
} from "next/font/google";

import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "My Favourite December",
  description: "A little something, just for you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
  className={`${cormorant.variable} ${dancing.variable} ${inter.variable} antialiased`}
>
  <ExperienceProvider>
    {children}
  </ExperienceProvider>
</body>
    </html>
  );
}