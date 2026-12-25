import type { Metadata } from "next";
import { NaslovStrane } from "@/components/ui";
import { site, tim } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politika privatnosti",
  description: "Kako Web Majstori prikupljaju i koriste podatke poslate preko sajta.",
  alternates: { canonical: "/politika-privatnosti" },
};

const AZURIRANO = "25. decembar 2026.";

export default function PolitikaPrivatnosti() {
  return (
    <>
      <section className="vrh vrh--dugacak">
        <NaslovStrane naslov="Politika privatnosti" kota={`poslednja izmena ${AZURIRANO}`} />
      </section>
      <div className="pravila">
        <section>
          <h2>Ko smo</h2>
          <div>
            <p>
              Ovaj sajt vode {site.name} ({tim.map((t) => t.ime).join(" i ")}). Za sva pitanja o podacima pišite nam na{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </section>
        <section>
          <h2>Koje podatke prikupljamo</h2>
          <div>
            <p>Podatke prikupljamo samo kada nam ih sami pošaljete preko forme za upit:</p>
            <ul>
              <li>ime i prezime ili naziv firme,</li>
              <li>email adresu ili broj telefona,</li>
              <li>uslugu koja vas zanima i tekst poruke.</li>
            </ul>
            <p>Ne tražimo i ne čuvamo podatke o plaćanju, lične dokumente niti druge osetljive podatke.</p>
          </div>
        </section>
        <section>
          <h2>Zašto ih koristimo</h2>
          <div>
            <p>
              Podatke koristimo isključivo da odgovorimo na vaš upit i pošaljemo ponudu. Osnov za obradu je vaš zahtev da
              vas kontaktiramo. Ne šaljemo reklamne poruke bez vaše saglasnosti i ne prodajemo niti ustupamo podatke trećim
              licima radi marketinga.
            </p>
          </div>
        </section>
        <section>
          <h2>Ko još ima pristup</h2>
          <div>
            <ul>
              <li>
                <b>FormSubmit</b> (formsubmit.co): servis koji vašu poruku iz forme prosleđuje na naš email.
              </li>
              <li>
                <b>Google (Gmail)</b>: email servis u kome primamo i čuvamo poruke.
              </li>
              <li>
                <b>Vercel</b>: hosting sajta. Za merenje posećenosti koristimo Vercel Analytics, koji ne koristi kolačiće i
                ne prikuplja podatke po kojima se posetilac može lično identifikovati.
              </li>
            </ul>
          </div>
        </section>
        <section>
          <h2>Kolačići i pregledač</h2>
          <div>
            <p>
              Sajt ne koristi kolačiće za praćenje ni reklame, pa zbog toga nemamo obaveštenje o kolačićima. Ako to promenimo,
              pre toga ćemo tražiti vašu saglasnost.
            </p>
            <p>Sajt u vašem pregledaču pamti samo da ste videli uvodnu animaciju. Taj podatak ne šaljemo nikome.</p>
          </div>
        </section>
        <section>
          <h2>Koliko dugo čuvamo podatke</h2>
          <div>
            <p>
              Poruke čuvamo dok traje komunikacija o upitu i saradnji, a najduže dve godine od poslednjeg kontakta, osim ako
              zakon ne nalaže duže čuvanje (npr. zbog računa). Nakon toga ih brišemo.
            </p>
          </div>
        </section>
        <section>
          <h2>Vaša prava</h2>
          <div>
            <p>U skladu sa Zakonom o zaštiti podataka o ličnosti Republike Srbije imate pravo da:</p>
            <ul>
              <li>zatražite uvid u podatke koje imamo o vama,</li>
              <li>zatražite ispravku ili brisanje podataka,</li>
              <li>ograničite obradu ili joj se usprotivite,</li>
              <li>podnesete pritužbu Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti (poverenik.rs).</li>
            </ul>
            <p>
              Zahtev pošaljite na <a href={`mailto:${site.email}`}>{site.email}</a>. Odgovaramo najkasnije u roku od 30 dana.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
