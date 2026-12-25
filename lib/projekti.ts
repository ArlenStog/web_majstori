// ============================================================
//  PROJEKTI: novi projekat se dodaje ovde.
//  Slika ide u public/projekti/<slug>-desktop.jpg (1440 × 900).
//
//  status:  "live" = sajt klijenta, "demo" = projekat koji pokazuje šta
//           možemo (nazivi i logoi su opšti).
//  pocetna: prikazuje se i na početnoj strani.
//  detalji: tekst na strani projekta. Strana /projekti/<slug> se pravi sama
//           za svaki projekat sa ovog spiska.
// ============================================================
import type { Stavka } from "./site";

export type Projekat = {
  slug: string;
  naziv: string;
  status: "live" | "demo";
  tip: string;
  opis: string;
  link?: string;
  pocetna?: boolean;
  detalji: {
    uvod: string;
    naslovStavki: string;
    stavke: Stavka[];
    tehnologije: string;
    kadrovi?: { slika: string; alt: string; opis: string }[];
  };
};

export const projekti: Projekat[] = [
  {
    slug: "igraonica-nedodjija",
    naziv: "Igraonica Nedođija",
    status: "live",
    tip: "sajt",
    opis: "Sajt dečije igraonice i sale za proslave, sa prikazom prostora i pripremom poruke za rezervaciju termina.",
    link: "https://nedodjija.rs",
    pocetna: true,
    detalji: {
      uvod: "Sajt dečije igraonice i sale za proslave u Kovačevcu. Posetioci mogu da istraže prostor i sadržaje, odaberu vrstu proslave, unesu broj gostiju i jednostavno sastave poruku za rezervaciju termina.",
      naslovStavki: "Šta sajt radi",
      stavke: [
        { naslov: "Sastavite poruku za rezervaciju", opis: "Izaberite vrstu proslave i broj gostiju, a sajt automatski priprema SMS poruku za slanje." },
        { naslov: "Interaktivni prikaz broja gostiju", opis: "Broj izabranih gostiju vizuelno se prikazuje kroz animaciju loptica." },
        { naslov: "Lokacija i navigacija", opis: "Prikaz lokacije na mapi, navigacija do igraonice i fotografija ulaza." },
      ],
      tehnologije: "Next.js i TypeScript",
      kadrovi: [
        { slika: "/projekti/igraonica-nedodjija-proslave.jpg", alt: "Strana za izbor slavlja i broja gostiju", opis: "izbor slavlja i broja gostiju" },
        { slika: "/projekti/igraonica-nedodjija-prostor.jpg", alt: "Strana sa slikama prostora", opis: "slike prostora" },
      ],
    },
  },
  {
    slug: "ra-global",
    naziv: "RA Global",
    status: "live",
    tip: "sajt",
    opis: "Sajt pogrebnog preduzeća sa posebnom stranicom za svaku od pet delatnosti i kontaktom na svakoj stranici.",
    link: "https://raglobal.rs",
    pocetna: true,
    detalji: {
      uvod: "Sajt pogrebnog preduzeća koje objedinjuje pet delatnosti. Porodica u teškom trenutku brzo pronalazi potrebne informacije i kontakt.",
      naslovStavki: "Šta sajt radi",
      stavke: [
        { naslov: "Posebna stranica za svaku delatnost", opis: "Pogrebne i kamenorezačke usluge, uvoz i veleprodaja spomenika, ketering i cvećara predstavljeni su odvojeno." },
        { naslov: "Kontakt na svakoj stranici", opis: "Posetioci mogu da se jave sa bilo kog mesta na sajtu, bez traženja broja." },
        { naslov: "Lokalni SEO", opis: "Sajt je podešen tako da firmu na Google-u lakše pronađu ljudi iz okoline." },
        { naslov: "Smiren izgled", opis: "Dizajn je diskretan i primeren delatnosti, a slike su pripremljene za brzo učitavanje." },
      ],
      tehnologije: "Next.js, TypeScript i Tailwind CSS",
      kadrovi: [
        { slika: "/projekti/ra-global-kamenorezacke.jpg", alt: "Stranica za kamenorezačke usluge", opis: "stranica za kamenorezačke usluge" },
        { slika: "/projekti/ra-global-cvecara.jpg", alt: "Stranica cvećare", opis: "stranica cvećare" },
      ],
    },
  },
  {
    slug: "os-zivomir-savkovic",
    naziv: "OŠ „Živomir Savković”",
    status: "live",
    tip: "sajt",
    opis: "Sajt osnovne škole u Kovačevcu sa vestima i obaveštenjima koje zaposleni samostalno objavljuju.",
    link: "https://oszivomirsavkovic.edu.rs",
    pocetna: true,
    detalji: {
      uvod: "Sajt osnovne škole u Kovačevcu. Učenici, roditelji i zaposleni na jednom mestu pronalaze vesti, obaveštenja i informacije o školi.",
      naslovStavki: "Šta sajt radi",
      stavke: [
        { naslov: "Vesti i obaveštenja", opis: "Zaposleni u školi samostalno objavljuju vesti i dokumenta, bez pomoći programera." },
        { naslov: "Stranice za učenike, roditelje i zaposlene", opis: "Svako brzo dolazi do informacija koje su mu potrebne, uključujući raspored pripremne nastave." },
        { naslov: "Informator i važni linkovi", opis: "Informator o radu i linkovi ka važnim sajtovima dostupni su na jednom mestu." },
      ],
      tehnologije: "WordPress i PHP",
      kadrovi: [
        { slika: "/projekti/os-zivomir-savkovic-obavestenja.jpg", alt: "Strana sa obaveštenjima", opis: "obaveštenja za učenike i roditelje" },
        { slika: "/projekti/os-zivomir-savkovic-informacije.jpg", alt: "Strana sa informacijama o organizaciji rada škole", opis: "informacije o radu škole" },
      ],
    },
  },
  {
    slug: "webshop-auto-delova",
    naziv: "Webshop auto delova",
    status: "demo",
    tip: "webshop",
    opis: "Internet prodavnica sa pretragom delova po modelu vozila, korpom i admin panelom za zalihe i porudžbine.",
    pocetna: true,
    detalji: {
      uvod: "Internet prodavnica novih i polovnih auto delova. Kupci pronalaze deo prema modelu vozila i poručuju ga, a prodavac sve vodi kroz admin panel.",
      naslovStavki: "Šta webshop radi",
      stavke: [
        { naslov: "Pretraga po modelu vozila", opis: "Kupci biraju model vozila i vide delove koji mu odgovaraju, sa cenom i stanjem." },
        { naslov: "Korpa i poručivanje", opis: "Delovi se dodaju u korpu i poručuju direktno na sajtu, bez poziva." },
        { naslov: "Admin panel", opis: "Prodavac na jednom mestu vodi proizvode, porudžbine i zalihe." },
      ],
      tehnologije: "Next.js, Prisma, SQLite i Tailwind CSS",
    },
  },
  {
    slug: "salon-namestaja",
    naziv: "Salon nameštaja",
    status: "demo",
    tip: "sajt",
    opis: "Sajt salona nameštaja sa katalogom proizvoda po kategorijama, cenama i aktuelnim akcijama.",
    pocetna: true,
    detalji: {
      uvod: "Sajt salona nameštaja sa online katalogom. Kupci pre dolaska u salon mogu da pogledaju ponudu, cene i lokaciju.",
      naslovStavki: "Šta sajt radi",
      stavke: [
        { naslov: "Katalog po kategorijama", opis: "Ugaone garniture, spavaće sobe, trpezarije i fotelje raspoređene su po kategorijama, sa cenama." },
        { naslov: "Akcije i pogodnosti", opis: "Aktuelne akcije, dostava i plaćanje na rate istaknuti su na sajtu." },
        { naslov: "Kontakt i mapa", opis: "Stranica o salonu sa kontaktom i lokacijom na mapi." },
      ],
      tehnologije: "Next.js, React i TypeScript",
    },
  },
  {
    slug: "berbernica-zakazivanje",
    naziv: "Zakazivanje u berbernici",
    status: "demo",
    tip: "web aplikacija",
    opis: "Aplikacija za online zakazivanje koja na osnovu obične rečenice automatski pronalazi slobodne termine.",
    pocetna: true,
    detalji: {
      uvod: "Aplikacija za online zakazivanje termina u berbernici. Klijenti mogu da odaberu uslugu i slobodan termin ili da jednom rečenicom opišu šta im odgovara. Naziv i logo su opšti, jer je u pitanju demo projekat.",
      naslovStavki: "Šta aplikacija radi",
      stavke: [
        { naslov: "Zakazivanje običnom rečenicom", opis: "Napišite „šišanje i brada sledećeg petka posle 14h”, a aplikacija automatski pronalazi odgovarajuće termine." },
        { naslov: "Zaštita od duplih rezervacija", opis: "Slobodni termini se računaju u realnom vremenu, pa isti termin ne može da se rezerviše dva puta." },
        { naslov: "Nalozi i dnevni raspored", opis: "Klijenti upravljaju svojim rezervacijama, a vlasnik ima pregled rasporeda za ceo dan." },
      ],
      tehnologije: "Next.js, TypeScript, PostgreSQL i Claude API",
    },
  },
  {
    slug: "restoran",
    naziv: "Restoran domaće kuhinje",
    status: "demo",
    tip: "sajt",
    opis: "Sajt restorana sa digitalnim menijem i cenama, ponudom za proslave i rezervacijom stola.",
    detalji: {
      uvod: "Sajt restorana domaće kuhinje. Gosti mogu da pogledaju meni sa cenama, informišu se o proslavama i rezervišu sto.",
      naslovStavki: "Šta sajt radi",
      stavke: [
        { naslov: "Digitalni meni", opis: "Dnevna jela, roštilj i specijaliteti kuće prikazani su po kategorijama, sa cenama." },
        { naslov: "Rezervacija stola", opis: "Gosti rezervišu sto preko sajta ili pozivaju restoran jednim dodirom." },
        { naslov: "Proslave i događaji", opis: "Poseban deo sajta predstavlja ponudu za proslave." },
        { naslov: "Galerija, radno vreme i lokacija", opis: "Sve što je gostima potrebno pre dolaska nalazi se na jednom mestu." },
      ],
      tehnologije: "Next.js, React i TypeScript",
    },
  },
  {
    slug: "veterinarska-ordinacija",
    naziv: "Veterinarska ordinacija",
    status: "demo",
    tip: "sajt",
    opis: "Sajt veterinarske ordinacije sa pregledom usluga, pet shop ponudom i zakazivanjem pregleda.",
    detalji: {
      uvod: "Sajt veterinarske ordinacije sa pet shopom. Vlasnici ljubimaca mogu da pregledaju usluge, upoznaju tim i zakažu pregled.",
      naslovStavki: "Šta sajt radi",
      stavke: [
        { naslov: "Pregled usluga", opis: "Veterinarske usluge su jasno navedene, pa vlasnici ljubimaca odmah vide šta ordinacija nudi." },
        { naslov: "Pet shop ponuda", opis: "Ponuda pet shopa raspoređena je po kategorijama." },
        { naslov: "Zakazivanje i poziv", opis: "Dugmad za zakazivanje pregleda i poziv uvek su vidljiva." },
      ],
      tehnologije: "Next.js i React",
    },
  },
  {
    slug: "frizerski-salon",
    naziv: "Frizerski salon",
    status: "demo",
    tip: "web aplikacija",
    opis: "Sajt frizerskog salona na kome klijenti biraju uslugu i termin, a salon ima pregled svih rezervacija.",
    detalji: {
      uvod: "Sajt frizerskog salona sa sopstvenim sistemom za zakazivanje. Klijenti biraju uslugu i slobodan termin bez poziva i dopisivanja.",
      naslovStavki: "Šta aplikacija radi",
      stavke: [
        { naslov: "Online zakazivanje", opis: "Klijenti samostalno biraju uslugu i slobodan termin direktno na sajtu." },
        { naslov: "Pregled termina", opis: "Salon na jednom mestu vidi sve zakazane termine." },
        { naslov: "Cenovnik i galerija", opis: "Cene usluga i radovi salona dostupni su pre zakazivanja." },
      ],
      tehnologije: "Next.js, TypeScript i Node.js",
    },
  },
];

export const live = projekti.filter((p) => p.status === "live");
export const demo = projekti.filter((p) => p.status === "demo");
export const getProjekat = (slug: string) => projekti.find((p) => p.slug === slug);
export const slika = (slug: string) => `/projekti/${slug}-desktop.jpg`;
export const domen = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
