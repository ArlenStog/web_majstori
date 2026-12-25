import type { Metadata } from "next";
import Link from "next/link";
import { Kota, Metar, NaslovStrane, SlikaProjekta, Stavke } from "@/components/ui";
import { getProjekat } from "@/lib/projekti";
import { dodatneUsluge, usluge } from "@/lib/site";

export const metadata: Metadata = {
  title: "Izrada sajtova, webshopova i aplikacija",
  description:
    "Izrada sajtova, webshopova i web aplikacija po meri, uz održavanje, redizajn, SEO, WordPress, AI funkcije i desktop aplikacije.",
  alternates: { canonical: "/usluge" },
};

export default function Usluge() {
  return (
    <>
      <section className="vrh">
        <NaslovStrane naslov="Usluge" kota="sajt, webshop i web aplikacija" />
      </section>

      {usluge.map((u) => {
        const projekat = getProjekat(u.projekat)!;
        return (
          <section key={u.id} id={u.id} className="usluga">
            <h2 className="naslov">{u.naziv}</h2>
            <p className="usluga__opis">{u.opis}</p>
            <div className="usluga__red">
              <div>
                <SlikaProjekta projekat={projekat} sizes="(max-width: 740px) 92vw, 47vw" />
                <Kota>
                  <Link href={`/projekti/${u.projekat}`}>{u.primer}</Link>
                </Kota>
              </div>
              <div>
                <div className="stavke--zatvorene">
                  <Stavke stavke={u.stavke} />
                </div>
                <Kota>{u.rok}</Kota>
              </div>
            </div>
          </section>
        );
      })}

      <Metar />

      <section id="dodatne" className="celina dodatne">
        <h2 className="naslov">Dodatne usluge</h2>
        <div className="stavke--mreza">
          <Stavke stavke={dodatneUsluge} />
        </div>
      </section>
    </>
  );
}
