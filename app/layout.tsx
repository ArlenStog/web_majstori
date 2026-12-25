import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Zaglavlje from "@/components/Zaglavlje";
import Footer from "@/components/Footer";
import { site, tim } from "@/lib/site";
import "./globals.css";

const font = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Web Majstori | Izrada sajtova i webshopova po meri",
    template: "%s | Web Majstori",
  },
  description:
    "Izrada sajtova, webshopova i web aplikacija po meri, po celoj Srbiji. Redizajn, SEO i održavanje. Cena i rok za 24 sata.",
  keywords: [
    "izrada sajtova",
    "izrada sajtova Srbija",
    "izrada sajtova Beograd",
    "izrada sajtova Mladenovac",
    "izrada webshopa",
    "web aplikacije",
    "redizajn sajta",
    "SEO optimizacija",
    "održavanje sajta",
  ],
  openGraph: {
    type: "website",
    locale: "sr_RS",
    siteName: site.name,
    images: [{ url: "/og.png", width: 1080, height: 1080, alt: "Web Majstori" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1630",
};

// Ko je već video otvaranje početne strane, ne vidi ga ponovo (vidi components/Otvaranje.tsx).
const VIDJENO_SKRIPTA = `try{if(localStorage.getItem("otvaranje"))document.documentElement.setAttribute("data-vidjeno","")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-Latn" className={font.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: VIDJENO_SKRIPTA }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: site.name,
              url: site.url,
              logo: `${site.url}/logo-znak.svg`,
              image: `${site.url}/og.png`,
              email: site.email,
              telephone: site.telefoni[0].tel,
              areaServed: { "@type": "Country", name: "Srbija" },
              address: { "@type": "PostalAddress", addressLocality: "Mladenovac", addressCountry: "RS" },
              sameAs: [site.instagram, site.googleProfil].filter(Boolean),
              founder: tim.map((t) => ({ "@type": "Person", name: t.ime, url: t.portfolio })),
            }),
          }}
        />
        <div className="okvir">
          <div className="list">
            <div className="lenjir-levo" aria-hidden />
            <div className="lenjir-gore" aria-hidden />
            <Zaglavlje />
            <main>{children}</main>
          </div>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
