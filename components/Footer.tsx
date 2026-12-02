import Link from "next/link";
import { site } from "@/lib/site";
import { projekti } from "@/lib/projekti";
import { Logo, Icon } from "./ui";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo light />
          <p className="footer__about">
            Izrada sajtova, webshopova i web aplikacija po meri. {site.slogan}, od ideje do objave.
          </p>
          <p className="footer__muted">{site.location}</p>
          {site.googleProfil && (
            <a href={site.googleProfil} target="_blank" rel="noopener noreferrer" className="footer__icon">
              Pogledaj nas na Google mapama
            </a>
          )}
        </div>
        <div>
          <h4>Usluge</h4>
          <Link href="/#usluge">Izrada sajtova</Link>
          <Link href="/#usluge">Izrada webshopova</Link>
          <Link href="/#usluge">Web aplikacije</Link>
          <Link href="/#jos-usluga">Redizajn, SEO, WordPress</Link>
          <Link href="/#odrzavanje">Održavanje sajta</Link>
          <Link href="/kontakt">Besplatna ponuda</Link>
        </div>
        <div>
          <h4>Projekti</h4>
          {projekti.slice(0, 5).map((p) => (
            <Link key={p.slug} href={`/projekti/${p.slug}`}>
              {p.naziv}
            </Link>
          ))}
        </div>
        <div>
          <h4>Kontakt</h4>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="footer__icon">
            {Icon.instagram} {site.instagramHandle}
          </a>
          <a href={`mailto:${site.email}`} className="footer__icon">
            {Icon.mail} {site.email}
          </a>
          {site.telefoni.map((t) => (
            <a key={t.tel} href={`tel:${t.tel}`} className="footer__icon">
              {Icon.phone} {t.broj} ({t.ime})
            </a>
          ))}
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {site.name}. Sva prava zadržana.</span>
        <span>
          <Link href="/politika-privatnosti">Politika privatnosti</Link> · Sajt ne koristi kolačiće za praćenje
        </span>
      </div>
    </footer>
  );
}
