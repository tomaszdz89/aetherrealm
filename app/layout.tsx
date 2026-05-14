import type { Metadata } from "next";
import "./globals.css";
import LocalFont from "next/font/local";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { getServerSession } from "@/lib/get-session";

const satoshi = LocalFont({
  src: [
    {
      path: "../public/fonts/Satoshi-Medium.woff2",
      weight: "500",
    },
    {
      path: "../public/fonts/Satoshi-Bold.woff2",
      weight: "700",
    },
    {
      path: "../public/fonts/Satoshi-Black.woff2",
      weight: "900",
    },
  ],
  variable: "--font-satoshi",
});

const cabinet = LocalFont({
  src: [
    {
      path: "../public/fonts/CabinetGrotesk-Black.woff2",
    },
  ],
  variable: "--font-cabinet",
});

export const metadata: Metadata = {
  title: "AetherRealm",
  description: "A web-based RPG progression game featuring strategic raid mechanics, skill development, cooldown systems, and competitive global rankings.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession();

  return (
    <html lang="en">
      <body
        className={`bg-gradient text-slate-100" min-h-screen ${satoshi.variable} ${cabinet.variable} antialiased`}
      >
        <Header session={session} />
        {children}
        <Footer session={session} />
      </body>
    </html>
  );
}
