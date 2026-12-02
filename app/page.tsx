import Link from "next/link";
import Image from "next/image";
import { projekti, getProjekat, img } from "@/lib/projekti";
import { usluge, faq, site, dodatneUsluge, odrzavanje, tim, utisci } from "@/lib/site";
import { BrowserFrame, PhoneFrame, Icon, CtaSection } from "@/components/ui";
import Marquee from "@/components/Marquee";
import { Analytics } from "@vercel/analytics/next";

const prednosti = [
  {
    t: "Bez šablona",
    d: "Svaki sajt crtamo od nule, prema tvom poslu i tvojim kupcima, a ne prema gotovoj temi.",
    i: "M4 20h16M6 16l9.5-9.5a2.1 2.1 0 0 1 3 3L9 19H6v-3z",
  },
  {
    t: "Brzina i SEO osnova",
    d: "Moderna tehnologija (Next.js) znači brzo učitavanje i bolju poziciju na Google pretrazi.",
    i: "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
  },
  {
    t: "Sajt je tvoj",
    d: "Domen, kod i sadržaj su tvoje vlasništvo. Bez skrivenih troškova i bez zaključavanja.",
    i: "M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4zM9 12l2 2 4-4",
  },
  {
    t: "Podrška posle predaje",
    d: "Ne nestajemo kad sajt ode online. Izmene, saveti i pomoć su uvek na jednu poruku.",
    i: "M21 12a9 9 0 1 1-3-6.7M21 4v5h-5",
  },
];

const koraci = [
  {
    n: "01",
    t: "Razgovor",
    d: "Ispričaš nam čime se baviš i šta želiš. Dobijaš besplatnu ponudu sa rokom i cenom.",
  },
  {
    n: "02",
    t: "Dizajn",
    d: "Pravimo izgled sajta po meri tvog brenda. Menjamo ga dok ti se ne dopadne u potpunosti.",
  },
  {
    n: "03",
    t: "Izrada",
    d: "Programiramo sajt, ubacujemo sadržaj i testiramo ga na telefonu, tabletu i računaru.",
  },
  {
    n: "04",
    t: "Objava i podrška",
    d: "Povezujemo domen, puštamo sajt online i ostajemo tu za sve izmene i pitanja.",
  },
];

const funkcije = [
  "Prikaz na svim telefonima",
  "Brzo učitavanje",
  "Google mapa i kontakt",
  "Online zakazivanje",
  "Plaćanje karticama",
  "Admin panel",
  "Osnovna SEO optimizacija",
  "Forma za upit",
  "Katalog proizvoda",
  "Korpa i porudžbine",
  "Galerija radova",
  "Instagram povezivanje",
  "Domen i hosting",
  "SSL sertifikat",
  "Google Analytics",
  "Višejezičnost",
];
const tackice = [
  "#FF7A1A",
  "#3B82F6",
  "#22C55E",
  "#A855F7",
  "#EAB308",
  "#EF4444",
];

export default function Home() {
  const hero1 = img("salon-namestaja", "desktop");
  const hero2 = img("webshop-auto-delova", "desktop");
  const heroPhone = img("veterinarska-ordinacija", "mobile");

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">Izrada sajtova · Mladenovac i Beograd</p>
            <h1>
              Pravimo sajtove koje klijenti{" "}
              <span className="accent">pronađu</span> i zapamte
            </h1>
            <p className="lead">
              Moderan dizajn, brzo učitavanje i savršen prikaz na telefonu. Ti
              nam ispričaš kako tvoj posao radi, a mi to pretvorimo u sajt koji
              donosi upite, pozive i porudžbine.
            </p>
            <div className="btns">
              <Link href="/kontakt" className="btn btn--orange">
                Pošalji upit za saradnju {Icon.arrow}
              </Link>
              <Link href="/projekti" className="btn btn--outline">
                Pogledaj projekte
              </Link>
            </div>
            <ul className="hero__trust">
              <li>{Icon.check} Rok 7–14 dana</li>
              <li>{Icon.check} Besplatna ponuda</li>
              <li>{Icon.check} Dizajn bez šablona</li>
            </ul>
          </div>

          <div className="hero__visual">
            <div className="hero__glow" />
            <BrowserFrame
              src={hero2}
              alt="Primer našeg rada: webshop auto delova na računaru"
              className="hero__b2"
              sizes="40vw"
            />
            <BrowserFrame
              src={hero1}
              alt="Primer našeg rada: sajt salona nameštaja na računaru"
              className="hero__b1"
              priority
              sizes="45vw"
            />
            <PhoneFrame src={heroPhone} alt="Primer našeg rada: sajt veterinarske ordinacije na telefonu" className="hero__phone" />
            <div className="hero__badge">
              <Image src="/logo-znak.svg" alt="Web Majstori logo" width={40} height={40} />
              <div>
                <b>Majstorski urađeno</b>
                <span>Sajtovi po meri tvog posla</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container brands">
          <p>Radili smo za različite delatnosti</p>
          <div className="brands__row">
            {projekti.map((p) => (
              <Link key={p.slug} href={`/projekti/${p.slug}`} className="brand">
                {p.grana}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ USLUGE ============ */}
      <section id="usluge" className="section">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Usluge</p>
            <h2>Šta možemo da napravimo za tebe</h2>
            <p className="section__sub">
              Od jednostavnog sajta za predstavljanje do kompletne prodavnice
              ili aplikacije.
            </p>
          </div>
          <div className="services">
            {usluge.map((u) => {
              const p = getProjekat(u.projekat)!;
              const p2 = getProjekat(u.projekat2)!;
              return (
                <article key={u.id} className="service">
                  <div className="service__media">
                    <BrowserFrame
                      src={img(p.slug, "desktop")}
                      alt={`${p.naziv}, primer: ${u.naslov}`}
                      className="service__browser"
                      sizes="(max-width: 900px) 90vw, 30vw"
                    />
                    <PhoneFrame
                      src={img(p2.slug, "mobile")}
                      alt={`${p2.naziv} na telefonu`}
                      className="service__phone"
                    />
                  </div>
                  <div className="service__body">
                    <h3>{u.naslov}</h3>
                    <ul className="checks">
                      {u.stavke.map((s) => (
                        <li key={s}>
                          {Icon.check} {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="service__foot">
                    <Link
                      href={`/kontakt?usluga=${u.id}`}
                      className="btn btn--orange btn--sm btn--block"
                    >
                      Pošalji upit {Icon.arrow}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ DODATNE USLUGE ============ */}
      <section className="section section--top0" aria-labelledby="jos-usluga">
        <div className="container">
          <h3 id="jos-usluga" className="more__title">Još usluga</h3>
          <div className="more">
            {dodatneUsluge.map((u) => (
              <Link key={u.id} href={`/kontakt?usluga=${u.id}`} className="more__card">
                <span className="more__icon">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={u.ikona} />
                  </svg>
                </span>
                <h4>{u.naslov}</h4>
                <p>{u.opis}</p>
              </Link>
            ))}
          </div>

          <div id="odrzavanje" className="care">
            <div className="care__intro">
              <p className="eyebrow">Posle objave</p>
              <h3>{odrzavanje.naslov}</h3>
              <p>{odrzavanje.opis}</p>
              <Link href="/kontakt?usluga=odrzavanje" className="btn btn--orange btn--sm">
                Pošalji upit za održavanje {Icon.arrow}
              </Link>
            </div>
            <ul className="checks care__list">
              {odrzavanje.stavke.map((x) => (
                <li key={x}>
                  {Icon.check} {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ BROJKE ============ */}
      <section className="section section--tight">
        <div className="container stats">
          <div className="stat">
            <strong>24h</strong>
            <h3>Odgovor na svaki upit</h3>
            <p>Javljamo se brzo, sa idejom, rokom i besplatnom ponudom.</p>
          </div>
          <div className="stat">
            <strong>7–14</strong>
            <h3>Dana do gotovog sajta</h3>
            <p>Jasan rok u ponudi, bez razvlačenja i čekanja.</p>
          </div>
          <div className="stat">
            <strong>100%</strong>
            <h3>Prilagođeno telefonu</h3>
            <p>Svaki projekat prvo pravimo za mobilni, pa za računar.</p>
          </div>
        </div>
      </section>

      {/* ============ PROJEKTI (traka) ============ */}
      <section className="section section--flush">
        <div className="container section__head section__head--row">
          <div>
            <p className="eyebrow">Portfolio</p>
            <h2>Naši projekti</h2>
          </div>
          <Link href="/projekti" className="btn btn--outline btn--sm">
            Svi projekti {Icon.arrow}
          </Link>
        </div>
        <div className="marquee">
          <Marquee className="marquee__track">
            {projekti.map((p) => (
              <Link
                key={p.slug}
                href={`/projekti/${p.slug}`}
                className="mcard"
              >
                <BrowserFrame
                  src={img(p.slug, "desktop")}
                  alt={`${p.naziv}, ${p.grana.toLowerCase()}`}
                  sizes="420px"
                />
                <div className="mcard__info">
                  <b>{p.naziv}</b>
                  <span>{p.tip}</span>
                </div>
              </Link>
            ))}
          </Marquee>
        </div>
      </section>

      {/* ============ UTISCI (prikazuje se kad se upišu u lib/site.ts) ============ */}
      {utisci.length > 0 && (
        <section id="utisci" className="section">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">Utisci</p>
              <h2>Šta kažu klijenti</h2>
            </div>
            <div className="quotes">
              {utisci.map((u) => (
                <figure key={u.ime} className="quote">
                  <blockquote>„{u.tekst}”</blockquote>
                  <figcaption>
                    <b>{u.ime}</b>
                    <span>{u.firma}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ O NAMA ============ */}
      <section id="o-nama" className="section">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">O nama</p>
            <h2>Iza Web Majstora su dva developera</h2>
            <p className="section__sub">
              Aleksandar i Vojin, programeri sa po četiri godine iskustva u izradi web aplikacija za firme iz zdravstva,
              ugostiteljstva i pomorske industrije. Sa nama razgovaraš direktno, bez posrednika, od prve ideje do objave.
            </p>
          </div>
          <div className="team">
            {tim.map((t) => (
              <article key={t.ime} className="member">
                <div className="member__photo">
                  {t.slika ? (
                    <Image src={t.slika} alt={t.ime} width={160} height={160} />
                  ) : (
                    <span aria-hidden>
                      {t.ime
                        .split(" ")
                        .map((x) => x[0])
                        .join("")}
                    </span>
                  )}
                </div>
                <div className="member__body">
                  <h3>{t.ime}</h3>
                  <p className="member__role">{t.uloga}</p>
                  <ul className="checks">
                    {t.iskustvo.map((x) => (
                      <li key={x}>
                        {Icon.check} {x}
                      </li>
                    ))}
                  </ul>
                  <a href={t.portfolio} target="_blank" rel="noopener noreferrer" className="member__link">
                    Lični portfolio {Icon.ext}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ZAŠTO MI (tamno) ============ */}
      <section className="section">
        <div className="container">
          <div className="dark">
            <div className="dark__intro">
              <div className="dark__logo">
                <Image src="/logo-znak.svg" alt="Web Majstori logo" width={120} height={120} />
              </div>
              <p className="eyebrow eyebrow--light">Zašto Web Majstori</p>
              <h2>Sajt nije vizitkarta, već alat koji radi za tebe</h2>
              <p>
                Ne pravimo sajtove samo da bi lepo izgledali. Pravimo ih da tvoj
                posao bude lakše pronađen, da kupac odmah razume šta nudiš i da
                ti se javi.
              </p>
              <Link href="/kontakt" className="btn btn--light btn--sm">
                Javi nam se {Icon.arrow}
              </Link>
            </div>
            <div className="dark__grid">
              {prednosti.map((p) => (
                <div key={p.t} className="dcard">
                  <span className="dcard__icon">
                    <svg
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d={p.i} />
                    </svg>
                  </span>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ FUNKCIJE (pilule) ============ */}
      <section className="pills" aria-label="Funkcije koje možemo da ugradimo">
        {[0, 1].map((row) => (
          <div
            key={row}
            className={`pills__row ${row ? "pills__row--rev" : ""}`}
          >
            <Marquee className="pills__track">
              {funkcije.map((_, i) => {
                const idx = (i + row * 5) % funkcije.length;
                return (
                  <span key={i} className="pill">
                    <i style={{ background: tackice[idx % tackice.length] }} />
                    {funkcije[idx]}
                  </span>
                );
              })}
            </Marquee>
          </div>
        ))}
      </section>

      {/* ============ PROCES ============ */}
      <section id="proces" className="section">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Kako radimo</p>
            <h2>Od ideje do sajta u 4 koraka</h2>
            <p className="section__sub">
              Jednostavno i jasno, bez tehničkih komplikacija za tebe.
            </p>
          </div>
          <div className="steps">
            {koraci.map((k) => (
              <div key={k.n} className="step">
                <span className="step__n">{k.n}</span>
                <h3>{k.t}</h3>
                <p>{k.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PITANJA ============ */}
      <section id="pitanja" className="section">
        <div className="container faq">
          <div className="faq__head">
            <p className="eyebrow">Pitanja</p>
            <h2>Česta pitanja</h2>
            <p className="section__sub">
              Nisi našao odgovor? Piši nam na{" "}
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagramu
              </a>{" "}
              ili pošalji <Link href="/kontakt">upit</Link>.
            </p>
          </div>
          <div className="faq__list">
            {faq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
      <Analytics />
    </>
  );
}
