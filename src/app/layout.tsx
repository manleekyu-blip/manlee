import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google"; // Using Google Fonts as requested
import "./globals.css";
import GooeyTouch from "@/components/ui/GooeyTouch";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false, // Prevent zoom on general UI, allow specific pinch zones if managed
};

export const metadata: Metadata = {
  title: "Bio-Medical AI Lab",
  description: "Architecting the Future of Cellular Longevity",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="antialiased bg-black text-white overflow-x-hidden">
        <GooeyTouch />
        {children}
      </body>
    </html>
  );
}
