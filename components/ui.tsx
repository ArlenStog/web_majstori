import Image from "next/image";
import Link from "next/link";
import { type Projekat, domen, slika } from "@/lib/projekti";
import type { Stavka } from "@/lib/site";

export function Znak({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" className="znak" aria-label="Web Majstori, početna">
      <Image src="/logo-znak.svg" alt="" width={62} height={62} loading={footer ? "lazy" : "eager"} />
      Web Majstori
    </Link>
  );
}

const IKONICE = {
  telefon: "M5 3H9L11 8L8.5 10C9.6 12.4 11.6 14.4 14 15.5L16 13L21 15V19C21 20.1 20.1 21 19 21C10.2 21 3 13.8 3 5C3 3.9 3.9 3 5 3Z",
  mejl: "M3 5H21V19H3ZM3 6L12 13L21 6",
  instagram: "M8 3H16A5 5 0 0 1 21 8V16A5 5 0 0 1 16 21H8A5 5 0 0 1 3 16V8A5 5 0 0 1 8 3ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12ZM17 7H17.01",
};

export function Ikonica({ vrsta }: { vrsta: keyof typeof IKONICE }) {
  return (
    <svg className="ikonica" aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <path d={IKONICE[vrsta]} />
    </svg>
  );
}

export function Kota({ children }: { children: React.ReactNode }) {
  return (
    <div className="kota">
      <span>{children}</span>
    </div>
  );
}

export function Metar() {
  return (
    <div className="metar" aria-hidden>
      {Array.from({ length: 41 }, (_, i) => (
        <span key={i}>{i > 0 && i * 10}</span>
      ))}
    </div>
  );
}

export function NaslovStrane({ naslov, kota }: { naslov: string; kota: string }) {
  return (
    <div className="vrh__naslov">
      <div>
        <h1>{naslov}</h1>
        <Kota>{kota}</Kota>
      </div>
    </div>
  );
}

// Ključ iz logoa, iscrtan tankom linijom. Na telefonu se ne prikazuje.
export function KljucLinija({ uspravan = false }: { uspravan?: boolean }) {
  return (
    <div className={`kljuc-linija ${uspravan ? "kljuc-linija--uspravan" : ""}`} aria-hidden>
      <svg viewBox={uspravan ? "-65 -131 145 250" : "-120 -80 251 146"}>
        <g transform={`rotate(${uspravan ? 22 : 68})`} fill="none" stroke="#ff6a00" strokeWidth="1.5" strokeLinejoin="round">
          <path
            vectorEffect="non-scaling-stroke"
            d="M-15 -133.36V-93A5 5 0 0 0 -10 -88H10A5 5 0 0 0 15 -93V-133.36A44 44 0 0 1 19 -52.31V78.82A27 27 0 1 1 -19 78.82V-52.31A44 44 0 0 1 -15 -133.36Z"
          />
          <circle vectorEffect="non-scaling-stroke" cx="0" cy="98" r="10" />
        </g>
      </svg>
    </div>
  );
}

export function Slika({ src, alt, sizes, prva = false }: { src: string; alt: string; sizes: string; prva?: boolean }) {
  return <Image className="slika" src={src} alt={alt} width={1440} height={900} sizes={sizes} preload={prva} />;
}

// Slika vodi na stranu projekta. Čitači ekrana i taster Tab je preskaču, jer isti link stoji odmah ispod nje.
export function SlikaProjekta({ projekat, sizes }: { projekat: Projekat; sizes: string }) {
  return (
    <Link href={`/projekti/${projekat.slug}`} className="slika-link" tabIndex={-1} aria-hidden>
      <Slika src={slika(projekat.slug)} alt="" sizes={sizes} />
    </Link>
  );
}

export function Stavke({ stavke }: { stavke: Stavka[] }) {
  return stavke.map((s) => (
    <div key={s.naslov} className="stavka">
      <h3>{s.naslov}</h3>
      <p>{s.opis}</p>
    </div>
  ));
}

export function GrupaProjekata({ id, naslov, projekti }: { id: string; naslov: string; projekti: Projekat[] }) {
  return (
    <section id={id} className="grupa">
      <h2 className="naslov">{naslov}</h2>
      <div className="kartice">
        {projekti.map((p) => (
          <article key={p.slug} className="kartica">
            <SlikaProjekta projekat={p} sizes="(max-width: 660px) 92vw, (max-width: 970px) 47vw, 32vw" />
            <Kota>
              {p.link ? (
                <a href={p.link} target="_blank" rel="noopener noreferrer">
                  {domen(p.link)}
                </a>
              ) : (
                p.tip
              )}
            </Kota>
            <h3>
              <Link href={`/projekti/${p.slug}`}>{p.naziv}</Link>
            </h3>
            <p>{p.opis}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
