import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import IntroProvider from "@/components/IntroProvider";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingChat from "@/components/FloatingChat";
import Cursor from "@/components/Cursor";
import { site } from "@/data/site";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const desc = "Portfolio Muh. Dedy Yusuf (MkdirCup) — Student Developer & Web Developer dari SMK Karya Bhakti Brebes.";
export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: "Muh. Dedy Yusuf — MkdirCup", template: "%s | MkdirCup" },
  description: desc,
  keywords: ["Muh. Dedy Yusuf", "MkdirCup", "Web Developer", "Next.js", "Portfolio", "TJKT"],
  authors: [{ name: site.name, url: site.github }],
  openGraph: { title: "Muh. Dedy Yusuf — MkdirCup", description: desc, type: "website", locale: "id_ID", images: [{ url: "/profile.jpg", width: 1280, height: 1280, alt: site.name }] },
  twitter: { card: "summary", title: "Muh. Dedy Yusuf — MkdirCup", description: desc, images: ["/profile.jpg"] },
  applicationName: "MkdirCup",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  // Kode verifikasi Google Search Console (metode "HTML tag"), isi di env GOOGLE_SITE_VERIFICATION
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

// Data terstruktur agar Google mengenali nama situs & pemiliknya
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.siteUrl}/#website`, url: site.siteUrl, name: "MkdirCup", alternateName: site.name, inLanguage: "id-ID" },
    { "@type": "Person", "@id": `${site.siteUrl}/#person`, name: site.name, alternateName: site.brand, url: site.siteUrl, image: `${site.siteUrl}/profile.jpg`, jobTitle: site.headline, sameAs: [site.github] },
  ],
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#080808" }, { media: "(prefers-color-scheme: light)", color: "#F5F5F5" }], width: "device-width", initialScale: 1 };

const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("theme")||"dark";try{if(sessionStorage.getItem("intro-seen"))document.documentElement.classList.add("no-intro")}catch(e){}var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.classList.toggle("light",!d);r.style.colorScheme=d?"dark":"light"}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} /></head>
      <body className="font-sans antialiased"><SmoothScroll><ScrollProgress /><Cursor /><IntroProvider>{children}</IntroProvider><FloatingChat /></SmoothScroll></body>
    </html>
  );
}
