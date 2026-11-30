import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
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
    default: "Web Majstori | Izrada sajtova, webshopova i web aplikacija",
    template: "%s | Web Majstori",
  },
  description:
    "Web Majstori: izrada modernih sajtova, webshopova i web aplikacija po meri. Brzo, prilagođeno telefonu, sa osnovnom SEO optimizacijom. Besplatna ponuda.",
  keywords: ["izrada sajtova", "izrada webshopa", "web aplikacije", "web dizajn", "Srbija", "Next.js"],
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
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
