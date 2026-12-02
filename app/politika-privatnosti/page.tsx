import type { Metadata } from "next";
import { site, tim } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politika privatnosti",
  description: "Kako Web Majstori prikupljaju i koriste podatke poslate preko sajta.",
  alternates: { canonical: "/politika-privatnosti" },
};

const AZURIRANO = "2. decembar 2026.";

export default function PolitikaPrivatnosti() {
  return (
    <section className="page-hero">
      <div className="container legal">
        <p className="eyebrow">Pravne informacije</p>
        <h1>Politika privatnosti</h1>
        <p className="legal__date">Poslednja izmena: {AZURIRANO}</p>

        <h2>Ko smo</h2>
        <p>
          Ovaj sajt vode {site.name} ({tim.map((t) => t.ime).join(" i ")}). Za sva pitanja o podacima piši nam na{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>

        <h2>Koje podatke prikupljamo</h2>
        <p>Podatke prikupljamo samo kada nam ih sam pošalješ preko forme za upit:</p>
        <ul>
          <li>ime i prezime ili naziv firme,</li>
          <li>email adresu ili broj telefona,</li>
          <li>uslugu koja te zanima i tekst poruke.</li>
        </ul>
        <p>Ne tražimo i ne čuvamo podatke o plaćanju, lične dokumente niti druge osetljive podatke.</p>

        <h2>Zašto ih koristimo</h2>
        <p>
          Podatke koristimo isključivo da odgovorimo na tvoj upit i pošaljemo ponudu. Osnov za obradu je tvoj zahtev da
          te kontaktiramo. Ne šaljemo reklamne poruke bez tvoje saglasnosti i ne prodajemo niti ustupamo podatke trećim
          licima radi marketinga.
        </p>

        <h2>Ko još ima pristup</h2>
        <ul>
          <li>
            <b>FormSubmit</b> (formsubmit.co): servis koji tvoju poruku iz forme prosleđuje na naš email.
          </li>
          <li>
            <b>Google (Gmail)</b>: email servis u kome primamo i čuvamo poruke.
          </li>
          <li>
            <b>Vercel</b>: hosting sajta. Za merenje posećenosti koristimo Vercel Analytics, koji ne koristi kolačiće i
            ne prikuplja podatke po kojima se posetilac može lično identifikovati.
          </li>
        </ul>

        <h2>Kolačići</h2>
        <p>
          Sajt ne koristi kolačiće za praćenje ni reklame, pa zbog toga nemamo obaveštenje o kolačićima. Ako to promenimo,
          pre toga ćemo tražiti tvoju saglasnost.
        </p>

        <h2>Koliko dugo čuvamo podatke</h2>
        <p>
          Poruke čuvamo dok traje komunikacija o upitu i saradnji, a najduže dve godine od poslednjeg kontakta, osim ako
          zakon ne nalaže duže čuvanje (npr. zbog računa). Nakon toga ih brišemo.
        </p>

        <h2>Tvoja prava</h2>
        <p>U skladu sa Zakonom o zaštiti podataka o ličnosti Republike Srbije imaš pravo da:</p>
        <ul>
          <li>zatražiš uvid u podatke koje imamo o tebi,</li>
          <li>zatražiš ispravku ili brisanje podataka,</li>
          <li>ograničiš obradu ili joj se usprotiviš,</li>
          <li>podneseš pritužbu Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti (poverenik.rs).</li>
        </ul>
        <p>
          Zahtev pošalji na <a href={`mailto:${site.email}`}>{site.email}</a>. Odgovaramo najkasnije u roku od 30 dana.
        </p>
      </div>
    </section>
  );
}
