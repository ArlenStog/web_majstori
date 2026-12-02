import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site, tim } from "@/lib/site";
import "./globals.css";

const font = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Web Majstori | Izrada sajtova i webshopova, Mladenovac i Beograd",
    template: "%s | Web Majstori",
  },
  description:
    "Web Majstori iz Mladenovca i Beograda: izrada modernih sajtova, webshopova i web aplikacija po meri, redizajn, SEO i održavanje. Brzo, prilagođeno telefonu. Besplatna ponuda.",
  keywords: [
    "izrada sajtova",
    "izrada sajtova Mladenovac",
    "izrada sajtova Beograd",
    "izrada webshopa",
    "web aplikacije",
    "redizajn sajta",
    "SEO optimizacija",
    "održavanje sajta",
    "web dizajn",
  ],
  alternates: { canonical: "/" },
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr" className={font.variable}>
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
              telephone: site.telefoni[0]?.tel,
              areaServed: site.gradovi.map((g) => ({ "@type": "City", name: g })),
              address: { "@type": "PostalAddress", addressLocality: site.gradovi[0], addressCountry: "RS" },
              sameAs: [site.instagram, site.googleProfil].filter(Boolean),
              founder: tim.map((t) => ({ "@type": "Person", name: t.ime, url: t.portfolio })),
            }),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
