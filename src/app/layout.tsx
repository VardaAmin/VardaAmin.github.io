import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/profile";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

const sans = Inter({ variable: "--font-sans-face", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono-face", subsets: ["latin"] });
// Display face for names and headings (kept on the font-serif utility so components need no changes).
const serif = Space_Grotesk({ variable: "--font-serif-face", subsets: ["latin"] });

const description =
  "Warda Amin, Electrical Engineering student at the University of Central Punjab. Embedded systems, RISC-V and digital design, robotics and biomedical signal processing.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: "Warda Amin, Electrical Engineering",
    template: "%s · Warda Amin",
  },
  description,
  authors: [{ name: profile.name, url: profile.contact.github }],
  keywords: [
    "Warda Amin",
    "Electrical Engineering",
    "Embedded Systems",
    "RISC-V",
    "SystemVerilog",
    "Robotics",
    "Signal Processing",
    "PPG",
    "UCP",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Warda Amin, Electrical Engineering",
    description,
    siteName: "Warda Amin",
    locale: "en_US",
  },
  twitter: { card: "summary", title: "Warda Amin, Electrical Engineering", description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#08140f" },
  ],
};

// Applies the saved (or system) theme before first paint to avoid a flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Electrical Engineering student",
  affiliation: { "@type": "CollegeOrUniversity", name: profile.university },
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  sameAs: [profile.contact.linkedin, profile.contact.github],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} ${serif.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
