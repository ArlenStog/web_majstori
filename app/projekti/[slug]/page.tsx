import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KljucLinija, Kota, NaslovStrane, Slika, Stavke } from "@/components/ui";
import { domen, getProjekat, projekti, slika } from "@/lib/projekti";

type Props = { params: Promise<{ slug: string }> };

// Strana se pravi za svaki projekat iz lib/projekti.ts, a nepoznata adresa daje 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return projekti.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjekat(slug);
  if (!p) return {};
  return {
    title: p.naziv,
    description: p.opis,
    alternates: { canonical: `/projekti/${slug}` },
    openGraph: { images: [{ url: slika(slug), width: 1440, height: 900 }] },
  };
}

export default async function ProjekatStrana({ params }: Props) {
  const { slug } = await params;
  const p = getProjekat(slug);
  if (!p) notFound();
  const d = p.detalji;

  return (
    <>
      <section className="vrh vrh--dugacak">
        <div className="vrh__nazad">
          <Link href="/projekti" className="veza">
            Svi projekti
          </Link>
        </div>
        <NaslovStrane naslov={p.naziv} kota={`${p.status} projekat`} />
        <p className="uvod uvod--sredina vrh__uvod">{d.uvod}</p>
      </section>

      <section className="primer">
        <Slika src={slika(slug)} alt={`Početna strana, ${p.naziv}`} sizes="94vw" prva />
        <Kota>
          {p.link ? (
            <a href={p.link} target="_blank" rel="noopener noreferrer">
              {domen(p.link)}
            </a>
          ) : (
            p.tip
          )}
        </Kota>
      </section>

      <section className="celina projekat sa-kljucem">
        <h2 className="naslov">{d.naslovStavki}</h2>
        <div className="dve-kolone">
          <KljucLinija />
          <div className="stavke--zatvorene">
            <Stavke stavke={[...d.stavke, { naslov: "Napravljeno u", opis: d.tehnologije }]} />
          </div>
        </div>
      </section>

      {d.kadrovi && (
        <section className="celina projekat projekat--kadrovi">
          <div className="kadrovi">
            {d.kadrovi.map((k) => (
              <div key={k.slika}>
                <Slika src={k.slika} alt={k.alt} sizes="(max-width: 740px) 92vw, 47vw" />
                <Kota>{k.opis}</Kota>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
