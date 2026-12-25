import type { Metadata } from "next";
import Link from "next/link";
import Otvaranje from "@/components/Otvaranje";
import { GrupaProjekata, KljucLinija, Kota, Metar } from "@/components/ui";
import { demo, live } from "@/lib/projekti";
import { dodatneUsluge, glavniTelefon, koraci, pitanja, usluge } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Boja svakog od 14 dana: razgovor | dizajn | izrada | objava
const bojaDana = (dan: number) =>
  dan === 1 || dan === 14 ? "var(--narandzasta)" : dan <= 5 ? "var(--plava)" : "#fff";

export default function Pocetna() {
  return (
    <>
      <section className="vrh pocetak">
        <div className="vrh__naslov">
          <div>
            <h1>Sajtovi po meri</h1>
            <Kota>po celoj Srbiji</Kota>
          </div>
        </div>
        <div className="pocetak__red">
          <div className="scena">
            <Otvaranje />
          </div>
          <div>
            <p className="uvod pocetak__tekst">
              Čime god da se bavite, napravićemo vam sajt, webshop ili aplikaciju. Cenu i rok dobijate za 24 sata.
            </p>
            <div className="dugmad">
              <Link href="/kontakt" className="dugme">
                Pošaljite upit
              </Link>
              <a href={`tel:${glavniTelefon.tel}`} className="dugme dugme--okvir" aria-label={`Pozovite ${glavniTelefon.broj}`}>
                Pozovite
              </a>
            </div>
          </div>
        </div>
      </section>

      <GrupaProjekata id="projekti" naslov="Live projekti" projekti={live.filter((p) => p.pocetna)} />
      <GrupaProjekata id="demo" naslov="Demo projekti" projekti={demo.filter((p) => p.pocetna)} />
      <Metar />

      <section id="usluge" className="celina ukratko sa-kljucem">
        <h2 className="naslov">Šta pravimo</h2>
        <div className="dve-kolone">
          <KljucLinija uspravan />
          <div>
            {usluge.map((u) => (
              <div key={u.id} className="ukratko__usluga">
                <h3>{u.naziv}</h3>
                <div>
                  <p>{u.ukratko}</p>
                  <Kota>{u.rok}</Kota>
                </div>
              </div>
            ))}
            <div className="ukratko__dodatno">
              {dodatneUsluge.map((d) => (
                <p key={d.naslov}>
                  <strong>{d.naslov}</strong>
                  <span>{d.ukratko}</span>
                </p>
              ))}
            </div>
            <Link href="/usluge" className="veza">
              Detaljno o uslugama
            </Link>
          </div>
        </div>
      </section>

      <section id="proces" className="celina dani">
        <h2 className="naslov">Sajt za 14 dana</h2>
        <p className="dani__uvod">Primer za prezentacioni sajt. Tačan rok dobijate u ponudi.</p>
        <div className="dani__raspon" aria-hidden>
          <div>1</div>
          <div>4 dana</div>
          <div>8 dana</div>
          <div>1</div>
        </div>
        <div
          className="dani__lenjir"
          role="img"
          aria-label="Lenjir od 14 dana: 1. dan razgovor, od 2. do 5. dizajn, od 6. do 13. izrada, 14. dan objava"
        >
          {Array.from({ length: 14 }, (_, i) => (
            <div key={i} style={{ "--boja": bojaDana(i + 1) } as React.CSSProperties}>
              <span>{i + 1}</span>
            </div>
          ))}
        </div>
        <div className="dani__koraci">
          {koraci.map((k) => (
            <div key={k.naslov}>
              <h3>{k.naslov}</h3>
              <p>{k.opis}</p>
            </div>
          ))}
        </div>
      </section>

      <Metar />

      <section id="pitanja" className="celina">
        <h2 className="naslov">Česta pitanja</h2>
        <div className="pitanja">
          {pitanja.map((p, i) => (
            <details key={p.pitanje} open={i === 0}>
              <summary>{p.pitanje}</summary>
              <p>{p.odgovor}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
