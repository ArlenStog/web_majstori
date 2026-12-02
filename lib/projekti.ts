// ============================================================
//  PROJEKTI: novi projekat dodaješ ovde.
//  Slike idu u public/projekti/<slug>-desktop.jpg i <slug>-mobile.jpg
//
//  status: "klijent" = rađeno za pravog klijenta, "demo" = projekat koji
//  pokazuje šta možemo (nazivi i logoi su zamenjeni opštim nazivima).
//  rezultat: upiši samo stvaran, proveren rezultat (npr. „Prvi na Google-u
//  za ‚pogrebne usluge Mladenovac‘"). Ako je prazno, ne prikazuje se.
// ============================================================

export type Projekat = {
  slug: string;
  naziv: string;
  tip: "Sajt" | "Webshop" | "Web aplikacija";
  status: "klijent" | "demo";
  grana: string;
  kratko: string;
  opis: string;
  problem: string;
  resenje: string;
  rezultat?: string;
  istaknuto?: string; // posebna funkcija koja se ističe (npr. AI)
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
    status: "klijent",
    grana: "Pogrebne usluge",
    kratko: "Sajt za pogrebno preduzeće sa pet delatnosti i lokalnim SEO-om.",
    opis:
      "Dostojanstven, smiren sajt za firmu koja pruža pogrebne usluge, kamenorezačke usluge, uvoz i veleprodaju spomenika, ketering i cvećaru. Svaka delatnost ima svoju stranicu, a porodica u teškom trenutku brzo pronalazi informacije i kontakt.",
    problem:
      "Firma sa pet različitih delatnosti nije imala mesto gde ljudi u teškom trenutku brzo mogu da nađu šta im treba i da se jave.",
    resenje:
      "Posebna stranica za svaku delatnost, kontakt dostupan sa svake stranice i tehnički i lokalni SEO, da firmu lako pronađu ljudi iz okoline koji je traže na Google-u.",
    uradjeno: [
      "Posebna stranica za svaku od pet delatnosti",
      "Tehnički, on-page i lokalni SEO",
      "Optimizovane slike i brzo učitavanje",
      "Diskretan, elegantan dizajn primeren delatnosti",
    ],
    tehnologije: ["Next.js", "TypeScript", "Tailwind CSS", "SEO"],
    link: "https://raglobal.rs",
    boja: "#B08D57",
  },
  {
    slug: "os-zivomir-savkovic",
    naziv: "OŠ „Živomir Savković”",
    tip: "Sajt",
    status: "klijent",
    grana: "Obrazovanje",
    kratko: "Sajt osnovne škole u Kovačevcu, sa vestima i obaveštenjima za roditelje.",
    opis:
      "Sajt osnovne škole na kome učenici, roditelji i zaposleni nalaze vesti, obaveštenja, raspored pripremne nastave i sve informacije o školi. Napravljen na WordPress-u, tako da škola sama objavljuje nove vesti.",
    problem:
      "Škola je trebalo da ima jedno zvanično mesto za obaveštenja, a da osoblje može samo da objavljuje vesti, bez programera.",
    resenje:
      "WordPress sajt sa jasnom strukturom (o školi, učenici, zaposleni, kontakt) i jednostavnim objavljivanjem vesti i dokumenata.",
    uradjeno: [
      "Vesti i obaveštenja koja škola sama objavljuje",
      "Stranice za učenike, roditelje i zaposlene",
      "Informator o radu i važni linkovi",
      "Prikaz prilagođen telefonima",
    ],
    tehnologije: ["WordPress", "PHP"],
    link: "https://oszivomirsavkovic.edu.rs",
    boja: "#2E7D4F",
  },
  {
    slug: "salon-namestaja",
    naziv: "Salon nameštaja",
    tip: "Sajt",
    status: "demo",
    grana: "Nameštaj i enterijer",
    kratko: "Sajt sa online katalogom za salon nameštaja.",
    opis:
      "Elegantan sajt za salon nameštaja: ugaone garniture, spavaće sobe, trpezarije i fotelje predstavljene kroz pregledan online katalog sa kategorijama i akcijama. Kupac pre dolaska u salon vidi ponudu, cene i kako da stigne do salona.",
    problem: "Kupci ne mogu da vide ponudu salona pre nego što dođu, pa mnogi ni ne dođu.",
    resenje: "Online katalog sa kategorijama, cenama i akcijama, uz jasan put do salona i kontakta.",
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
    status: "demo",
    grana: "Ugostiteljstvo",
    kratko: "Sajt restorana sa digitalnim menijem i rezervacijama.",
    opis:
      "Topao, atmosferičan sajt za restoran domaće kuhinje. Gosti na jednom mestu vide dnevni meni sa cenama, roštilj i specijalitete kuće, informacije o proslavama i mogu odmah da rezervišu sto.",
    problem: "Gosti stalno zovu da pitaju za meni, cene i slobodne stolove.",
    resenje: "Digitalni meni sa cenama, sekcija za proslave i rezervacija ili poziv jednim dodirom.",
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
    status: "demo",
    grana: "Veterina i pet shop",
    kratko: "Sajt veterinarske ordinacije sa pet shop ponudom.",
    opis:
      "Vedar i pregledan sajt za veterinarsku ordinaciju sa pet shopom. Vlasnici ljubimaca brzo pronađu usluge, upoznaju tim, pogledaju ponudu pet shopa i zakažu pregled.",
    problem: "Vlasnici ljubimaca ne znaju koje usluge ordinacija nudi niti kako najbrže da zakažu pregled.",
    resenje: "Pregled usluga i pet shopa na jednom mestu, uz stalno vidljive dugmiće za zakazivanje i poziv.",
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
    status: "demo",
    grana: "Lepota i nega",
    kratko: "Sajt frizerskog salona sa online zakazivanjem termina.",
    opis:
      "Luksuzan sajt za frizerski salon sa sopstvenim sistemom za zakazivanje. Klijenti biraju uslugu i slobodan termin direktno na sajtu, bez poziva i dopisivanja.",
    problem: "Zakazivanje preko telefona i poruka oduzima vreme i dovodi do preklapanja termina.",
    resenje: "Online zakazivanje na sajtu: klijent sam bira uslugu i slobodan termin, a salon ima pregled svih termina.",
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
    status: "demo",
    grana: "Auto delovi",
    kratko: "Webshop za auto delove sa pretragom po modelu i admin panelom.",
    opis:
      "Kompletna internet prodavnica za nove i polovne auto delove. Kupci pretražuju delove po modelu vozila, dodaju ih u korpu i poručuju, a vlasnik kroz admin panel vodi proizvode, porudžbine i zalihe.",
    problem: "Prodavac ceo dan odgovara na pozive tipa „imate li ovaj deo i koliko košta?”.",
    resenje: "Pretraga po modelu vozila, cene i stanje uživo, korpa i poručivanje, uz admin panel za proizvode i porudžbine.",
    uradjeno: [
      "Pretraga delova po modelu vozila",
      "Korpa i poručivanje",
      "Admin panel za proizvode, porudžbine i zalihe",
      "Baza podataka sa Prisma ORM-om",
    ],
    tehnologije: ["Next.js", "Prisma", "SQLite", "Tailwind CSS"],
    boja: "#1F4FB4",
  },
  {
    slug: "berbernica-zakazivanje",
    naziv: "Berbernica sa AI zakazivanjem",
    tip: "Web aplikacija",
    status: "demo",
    grana: "Zakazivanje termina",
    kratko: "Aplikacija za zakazivanje u kojoj termin zakazuješ običnom rečenicom, uz pomoć veštačke inteligencije.",
    opis:
      "Full-stack aplikacija u kojoj se mušterije registruju, biraju uslugu i slobodan termin i upravljaju svojim rezervacijama, a vlasnik vidi dnevni raspored. Posebnost je AI zakazivanje: mušterija samo napiše „šišanje i brada sledećeg petka posle 14h”, a aplikacija sama pronađe odgovarajuće slobodne termine.",
    problem: "Klasični obrasci za zakazivanje su spori i zbunjujući, a dupla zakazivanja prave haos.",
    resenje: "Zakazivanje običnom rečenicom preko AI-ja, slobodni termini računati uživo i zaštita od duplih rezervacija.",
    istaknuto: "AI zakazivanje: termin se zakazuje običnom rečenicom, bez klikanja kroz kalendar.",
    uradjeno: [
      "AI zakazivanje običnom rečenicom (Claude API)",
      "Slobodni termini računati u realnom vremenu",
      "Zaštita od duplih rezervacija",
      "Nalozi, bezbedna prijava i admin raspored",
    ],
    tehnologije: ["Next.js", "TypeScript", "PostgreSQL", "AI (Claude API)"],
    boja: "#1B1B1B",
  },
];

export const getProjekat = (slug: string) => projekti.find((p) => p.slug === slug);
export const img = (slug: string, kind: "desktop" | "mobile") => `/projekti/${slug}-${kind}.jpg`;
export const domen = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
