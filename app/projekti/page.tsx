import type { Metadata } from "next";
import Link from "next/link";
import { projekti, img, domen } from "@/lib/projekti";
import { BrowserFrame, PhoneFrame, Icon, CtaSection, StatusBadge } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projekti",
  description: "Sajtovi, webshopovi i web aplikacije koje su napravili Web Majstori.",
};

export default function ProjektiPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Portfolio</p>
          <h1>Projekti koje smo napravili</h1>
          <p className="lead">
            Sajtovi za naše klijente i demo projekti koji pokazuju šta možemo da napravimo za restorane, salone,
            ordinacije, prodavnice i aplikacije. Kod svakog piše koji problem rešava i kako.
          </p>
        </div>
      </section>

      <section className="section section--top0">
        <div className="container pgrid">
          {projekti.map((p) => (
            <Link key={p.slug} href={`/projekti/${p.slug}`} className="pcard">
              <div className="pcard__media" style={{ ["--c" as string]: p.boja }}>
                <BrowserFrame src={img(p.slug, "desktop")} alt={`${p.naziv}, sajt na računaru`} sizes="(max-width: 900px) 92vw, 46vw" />
                <PhoneFrame src={img(p.slug, "mobile")} alt={`${p.naziv}, sajt na telefonu`} className="pcard__phone" />
              </div>
              <div className="pcard__body">
                <div className="pcard__meta">
                  <StatusBadge status={p.status} />
                  <span className="tag">{p.tip}</span>
                  <span>{p.grana}</span>
                </div>
                <h2>{p.naziv}</h2>
                <p>{p.kratko}</p>
                {p.istaknuto && <p className="pcard__highlight">{p.istaknuto}</p>}
                {p.link && <span className="pcard__live">Uživo: {domen(p.link)}</span>}
                <div className="chips">
                  {p.tehnologije.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="pcard__more">
                  Pogledaj projekat {Icon.arrow}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
