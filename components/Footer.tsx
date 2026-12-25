import Link from "next/link";
import { site, stranice, usluge } from "@/lib/site";
import { Ikonica, Znak } from "./ui";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__kolone">
        <div className="footer__o-nama">
          <Znak footer />
          <p>{site.opis}</p>
        </div>
        <div>
          <h2>Stranice</h2>
          <Link href="/">Početna</Link>
          {stranice.map((s) => (
            <Link key={s.href} href={s.href}>
              {s.naziv}
            </Link>
          ))}
        </div>
        <div>
          <h2>Usluge</h2>
          {usluge.map((u) => (
            <Link key={u.id} href={`/usluge#${u.id}`}>
              {u.naziv}
            </Link>
          ))}
          <Link href="/usluge#dodatne">Dodatne usluge</Link>
        </div>
        <div className="footer__kontakt">
          <h2>Kontakt</h2>
          {site.telefoni.map((t) => (
            <a key={t.tel} href={`tel:${t.tel}`}>
              <Ikonica vrsta="telefon" />
              {t.broj}, {t.ime}
            </a>
          ))}
          <a href={`mailto:${site.email}`}>
            <Ikonica vrsta="mejl" />
            {site.email}
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${site.instagramHandle}`}>
            <Ikonica vrsta="instagram" />
            {site.instagramHandle}
          </a>
        </div>
      </div>
      <div className="footer__dno">
        <span>
          © {new Date().getFullYear()} {site.name}. Sva prava zadržana.
        </span>
        <Link href="/politika-privatnosti" className="veza">
          Politika privatnosti
        </Link>
      </div>
    </footer>
  );
}
