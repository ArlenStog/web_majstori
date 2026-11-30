// ============================================================
//  PROJEKTI: novi projekat dodaješ ovde.
//  Slike idu u public/projekti/<slug>-desktop.jpg i <slug>-mobile.jpg
//  Nazivi i logoi klijenata su namerno zamenjeni opštim nazivima.
// ============================================================

export type Projekat = {
  slug: string;
  naziv: string;
  tip: "Sajt" | "Webshop" | "Web aplikacija";
  grana: string;
  kratko: string;
  opis: string;
  uradjeno: string[];
  tehnologije: string[];
  link?: string;
  boja: string; // boja akcenta kartice
};

export const projekti: Projekat[] = [
  {
    slug: "ra-global",
    naziv: "RA Global",
    tip: "Sajt",
    grana: "Pogrebne usluge",
    kratko: "Sajt za pogrebno preduzeće sa pet delatnosti.",
    opis:
      "Dostojanstven, smiren sajt za firmu koja pruža pogrebne usluge, kamenorezačke usluge, uvoz i veleprodaju spomenika, ketering i cvećaru. Svaka delatnost ima svoju stranicu, a porodica u teškom trenutku brzo pronalazi informacije i kontakt.",
    uradjeno: [
      "Posebna stranica za svaku od pet delatnosti",
      "Diskretan, elegantan dizajn primeren delatnosti",
      "Brz kontakt sa svake stranice",
      "Potpuno prilagođeno telefonima",
    ],
    tehnologije: ["Next.js", "React"],
    link: "https://raglobal.rs",
    boja: "#B08D57",
  },
  {
    slug: "salon-namestaja",
    naziv: "Salon nameštaja",
    tip: "Sajt",
    grana: "Nameštaj i enterijer",
    kratko: "Sajt sa online katalogom za salon nameštaja.",
    opis:
      "Elegantan sajt za salon nameštaja: ugaone garniture, spavaće sobe, trpezarije i fotelje predstavljene kroz pregledan online katalog sa kategorijama i akcijama. Kupac pre dolaska u salon vidi ponudu, cene i kako da stigne do salona.",
    uradjeno: [
      "Online katalog sa kategorijama proizvoda",
      "Istaknute akcije i pogodnosti (dostava, plaćanje na rate)",
      "Stranica o salonu, kontakt i mapa",
      "Potpuno prilagođeno telefonima",
    ],
    tehnologije: ["Next.js", "TypeScript", "React"],
    boja: "#B4492F",
  },
  {
    slug: "restoran",
    naziv: "Restoran domaće kuhinje",
    tip: "Sajt",
    grana: "Ugostiteljstvo",
    kratko: "Sajt restorana sa digitalnim menijem i rezervacijama.",
    opis:
      "Topao, atmosferičan sajt za restoran domaće kuhinje. Gosti na jednom mestu vide dnevni meni sa cenama, roštilj i specijalitete kuće, informacije o proslavama i mogu odmah da rezervišu sto.",
    uradjeno: [
      "Digitalni meni sa cenama po kategorijama",
      "Rezervacije i poziv jednim dodirom",
      "Sekcija za proslave i događaje",
      "Galerija, radno vreme i lokacija",
    ],
    tehnologije: ["Next.js", "TypeScript", "React"],
    boja: "#C08A3E",
  },
  {
    slug: "veterinarska-ordinacija",
    naziv: "Veterinarska ordinacija",
    tip: "Sajt",
    grana: "Veterina i pet shop",
    kratko: "Sajt veterinarske ordinacije sa pet shop ponudom.",
    opis:
      "Vedar i pregledan sajt za veterinarsku ordinaciju sa pet shopom. Vlasnici ljubimaca brzo pronađu usluge, upoznaju tim, pogledaju ponudu pet shopa i zakažu pregled.",
    uradjeno: [
      "Pregled veterinarskih usluga",
      "Pet shop kategorije",
      "Zakazivanje pregleda i brzi poziv",
      "Tim, utisci klijenata i kontakt",
    ],
    tehnologije: ["Next.js", "React"],
    boja: "#3FA34D",
  },
  {
    slug: "frizerski-salon",
    naziv: "Frizerski salon",
    tip: "Web aplikacija",
    grana: "Lepota i nega",
    kratko: "Sajt frizerskog salona sa online zakazivanjem termina.",
    opis:
      "Luksuzan sajt za frizerski salon sa sopstvenim sistemom za zakazivanje. Klijenti biraju uslugu i slobodan termin direktno na sajtu, bez poziva i dopisivanja.",
    uradjeno: [
      "Online zakazivanje termina",
      "Node.js backend za termine",
      "Cenovnik i galerija radova",
      "Elegantan dizajn prilagođen brendu",
    ],
    tehnologije: ["Next.js", "TypeScript", "Node.js"],
    boja: "#A8743F",
  },
  {
    slug: "webshop-auto-delova",
    naziv: "Webshop auto delova",
    tip: "Webshop",
    grana: "Auto delovi",
    kratko: "Webshop za auto delove sa admin panelom.",
    opis:
      "Kompletna internet prodavnica za nove i polovne auto delove. Kupci pretražuju delove po modelu vozila, dodaju ih u korpu i poručuju, a vlasnik kroz admin panel vodi proizvode i porudžbine.",
    uradjeno: [
      "Pretraga delova po modelu vozila",
      "Korpa i poručivanje",
      "Admin panel za proizvode i porudžbine",
      "Baza podataka sa Prisma ORM-om",
    ],
    tehnologije: ["Next.js", "Prisma", "SQLite", "Tailwind CSS"],
    boja: "#1F4FB4",
  },
  {
    slug: "berbernica-zakazivanje",
    naziv: "Aplikacija za berbernicu",
    tip: "Web aplikacija",
    grana: "Zakazivanje termina",
    kratko: "Full-stack aplikacija za zakazivanje u berbernici.",
    opis:
      "Aplikacija u kojoj se mušterije registruju, biraju uslugu i slobodan termin i upravljaju svojim rezervacijama, a vlasnik vidi dnevni raspored. Termin može da se zakaže i običnom rečenicom, npr. „šišanje i brada sledećeg petka posle 14h”.",
    uradjeno: [
      "Nalozi i bezbedna prijava",
      "Slobodni termini računati u realnom vremenu",
      "Zaštita od duplih rezervacija",
      "AI pretraga termina i admin raspored",
    ],
    tehnologije: ["Next.js", "TypeScript", "PostgreSQL", "AI"],
    boja: "#1B1B1B",
  },
];

export const getProjekat = (slug: string) => projekti.find((p) => p.slug === slug);
export const img = (slug: string, kind: "desktop" | "mobile") => `/projekti/${slug}-${kind}.jpg`;
