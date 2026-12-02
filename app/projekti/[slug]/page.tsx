import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projekti, getProjekat, img, domen } from "@/lib/projekti";
import { BrowserFrame, PhoneFrame, Icon, CtaSection, StatusBadge } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projekti.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjekat(slug);
  if (!p) return {};
  return {
    title: `${p.naziv}: ${p.tip}`,
    description: p.kratko,
    openGraph: { images: [{ url: img(p.slug, "desktop"), width: 1440, height: 900 }] },
  };
}

export default async function ProjekatPage({ params }: Props) {
  const { slug } = await params;
  const p = getProjekat(slug);
  if (!p) notFound();

  const i = projekti.indexOf(p);
  const next = projekti[(i + 1) % projekti.length];

  return (
    <>
      <section className="page-hero page-hero--project">
        <div className="container">
          <Link href="/projekti" className="back">
            ← Svi projekti
          </Link>
          <div className="pcard__meta">
            <StatusBadge status={p.status} />
            <span className="tag">{p.tip}</span>
            <span>{p.grana}</span>
          </div>
          <h1>{p.naziv}</h1>
          <p className="lead">{p.opis}</p>
          {p.status === "demo" && (
            <p className="demo-note">
              Demo projekat: pokazuje kako bi izgledao sajt za ovu delatnost. Nazivi i logoi su opšti.
            </p>
          )}
          {p.link && (
            <div className="btns">
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn btn--orange">
                Otvori sajt: {domen(p.link)} {Icon.ext}
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="section section--top0">
        <div className="container">
          <div className="showcase" style={{ ["--c" as string]: p.boja }}>
            <BrowserFrame src={img(p.slug, "desktop")} alt={`${p.naziv}, prikaz na računaru`} priority sizes="(max-width: 900px) 92vw, 70vw" className="showcase__browser" />
            <PhoneFrame src={img(p.slug, "mobile")} alt={`${p.naziv}, prikaz na telefonu`} className="showcase__phone" />
          </div>

          <div className="ps">
            <div className="ps__box ps__box--problem">
              <span>Problem</span>
              <p>{p.problem}</p>
            </div>
            <div className="ps__box ps__box--solution">
              <span>Rešenje</span>
              <p>{p.resenje}</p>
            </div>
            {p.rezultat && (
              <div className="ps__box ps__box--result">
                <span>Rezultat</span>
                <p>{p.rezultat}</p>
              </div>
            )}
          </div>
          {p.istaknuto && <div className="highlight">{Icon.spark} {p.istaknuto}</div>}

          <div className="detail">
            <div>
              <h2>Šta smo uradili</h2>
              <ul className="checks checks--lg">
                {p.uradjeno.map((u) => (
                  <li key={u}>
                    {Icon.check} {u}
                  </li>
                ))}
              </ul>
            </div>
            <div className="detail__side">
              <div className="detail__box">
                <h3>Tehnologije</h3>
                <div className="chips">
                  {p.tehnologije.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="detail__box">
                <h3>Želiš nešto slično?</h3>
                <p>Napravićemo sajt po meri tvog posla.</p>
                <Link href="/kontakt" className="btn btn--orange btn--sm">
                  Pošalji upit {Icon.arrow}
                </Link>
              </div>
            </div>
          </div>

          <Link href={`/projekti/${next.slug}`} className="nextp">
            <span>Sledeći projekat</span>
            <b>
              {next.naziv} {Icon.arrow}
            </b>
          </Link>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
