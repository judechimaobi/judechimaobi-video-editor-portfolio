import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Jude Chimaobi — Video Editor",
  description:
    "Professional video editor with 8+ years of experience. Premiere Pro, CapCut & more. Cinematic storytelling that converts viewers into customers.",
  keywords: "video editor, premiere pro, capcut, cinematic, professional video editing, content creation",
  openGraph: {
    title: "Jude Chimaobi — Video Editor",
    description: "8 years of cinematic storytelling. Let's make your brand unforgettable.",
    type: "website",
  },
  themeColor: "#020B18",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${bebasNeue.variable} ${dmSans.variable} ${spaceMono.variable} font-body bg-deep text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
