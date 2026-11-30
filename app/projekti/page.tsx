import type { Metadata } from "next";
import Link from "next/link";
import { projekti, img } from "@/lib/projekti";
import { BrowserFrame, Icon, CtaSection } from "@/components/ui";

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
            Restorani, saloni, ordinacije, prodavnice i aplikacije. Svaki projekat je rađen po meri, za stvarne
            potrebe jednog posla.
          </p>
        </div>
      </section>

      <section className="section section--top0">
        <div className="container pgrid">
          {projekti.map((p) => (
            <Link key={p.slug} href={`/projekti/${p.slug}`} className="pcard">
              <div className="pcard__media" style={{ ["--c" as string]: p.boja }}>
                <BrowserFrame src={img(p.slug, "desktop")} alt={`${p.naziv}: ${p.kratko}`} sizes="(max-width: 900px) 92vw, 46vw" />
              </div>
              <div className="pcard__body">
                <div className="pcard__meta">
                  <span className="tag">{p.tip}</span>
                  <span>{p.grana}</span>
                </div>
                <h2>{p.naziv}</h2>
                <p>{p.kratko}</p>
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
