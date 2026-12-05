import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Dela_Gothic_One, JetBrains_Mono } from "next/font/google";
import { motionBootScript } from "@/lib/motion";
import { person } from "@/data/profile";
import "./globals.css";

const body = Bricolage_Grotesque({ variable: "--font-body", subsets: ["latin"] });
const dela = Dela_Gothic_One({ variable: "--font-dela", subsets: ["latin"], weight: "400" });
const mono = JetBrains_Mono({ variable: "--font-mono-face", subsets: ["latin"] });

const description =
  "Chandra Aji Anindra, senior engineer for hire: web apps, Android & desktop, AI agents and integrations, on backends that don't fall over. 9+ years in fintech, insurance and logistics.";

export const metadata: Metadata = {
  metadataBase: new URL("https://chand-midgard.my.id"),
  title: {
    default: `${person.name}: AI products, web & apps that hold up in production`,
    template: `%s · ${person.name}`,
  },
  description,
  openGraph: {
    title: `${person.name}: engineer for hire`,
    description,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f3eee3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-motion="off"
      suppressHydrationWarning
      className={`${body.variable} ${dela.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body className="relative min-h-screen">{children}</body>
    </html>
  );
}
