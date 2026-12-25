// ============================================================
//  OSNOVNI PODACI O SAJTU: ovde se menjaju kontakt i tekstovi
// ============================================================

export const site = {
  name: "Web Majstori",
  // Adresa sajta. Kad kupite domen (npr. webmajstori.rs), na Vercelu dodajte
  // promenljivu NEXT_PUBLIC_SITE_URL=https://webmajstori.rs. Do tada se koristi
  // adresa sa Vercela, pa meta tagovi i slike uvek pokazuju na pravu adresu.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://webmajstori.vercel.app"),
  opis: "Izrada sajtova, webshopova i web aplikacija po meri, po celoj Srbiji.",
  instagram: "https://www.instagram.com/web_majstori/",
  instagramHandle: "@web_majstori",
  email: "majstoriweb@gmail.com",
  // Telefoni: "broj" se prikazuje, "tel" se koristi za poziv (+381 bez nule)
  telefoni: [
    { ime: "Aleksandar", broj: "065 556 5546", tel: "+381655565546" },
    { ime: "Vojin", broj: "062 890 4556", tel: "+381628904556" },
  ],
  // Link ka Google Business profilu (Google mape), za podatke koje čita Google.
  googleProfil: "",
};

// Broj na dugmetu "Pozovite"
export const glavniTelefon = site.telefoni[1];

export const stranice = [
  { href: "/projekti", naziv: "Projekti" },
  { href: "/usluge", naziv: "Usluge" },
  { href: "/o-nama", naziv: "O nama" },
  { href: "/kontakt", naziv: "Kontakt" },
];

export const tim = [
  { ime: "Aleksandar Mijailović", portfolio: "https://aleksandar-mijailovic.vercel.app" },
  { ime: "Vojin Krstić", portfolio: "https://vojin-portfolio.vercel.app" },
];

export type Stavka = { naslov: string; opis: string };

// ---------- USLUGE ----------
// "ukratko" se vidi na početnoj, ostalo na strani Usluge.
// "projekat" je slug iz lib/projekti.ts čija slika stoji kao primer.
export const usluge: {
  id: string;
  naziv: string;
  ukratko: string;
  opis: string;
  rok: string;
  projekat: string;
  primer: string;
  stavke: Stavka[];
}[] = [
  {
    id: "sajt",
    naziv: "Sajt",
    ukratko:
      "Sajt po meri koji pomaže ljudima da vas lako pronađu i kontaktiraju. Uključuje kontakt formu, mapu, društvene mreže i osnovnu SEO optimizaciju.",
    opis: "Sajt po meri koji pomaže ljudima da vas lako pronađu i kontaktiraju.",
    rok: "obično 7 do 14 dana",
    projekat: "igraonica-nedodjija",
    primer: "primer: igraonica Nedođija",
    stavke: [
      { naslov: "Kome je namenjen", opis: "Firmama, zanatlijama, ustanovama i svima koji žele da predstave svoj rad i budu dostupni na internetu." },
      { naslov: "Dizajn po meri", opis: "Izgled se pravi prema vašem poslu, bez gotovih šablona, i prilagođen je telefonu, tabletu i računaru." },
      { naslov: "Kontakt i lokacija", opis: "Kontakt forma, poziv jednim dodirom, mapa i linkovi ka društvenim mrežama." },
      { naslov: "Osnovna SEO optimizacija", opis: "Sajt se podešava tako da Google razume čime se bavite i gde radite." },
    ],
  },
  {
    id: "webshop",
    naziv: "Webshop",
    ukratko:
      "Internet prodavnica sa katalogom, pretragom i korpom, uz plaćanje pouzećem ili karticom. Porudžbinama upravljate kroz admin panel, uz obuku za korišćenje.",
    opis: "Internet prodavnica u kojoj kupci samostalno pronalaze i poručuju proizvode.",
    rok: "rok piše u ponudi",
    projekat: "webshop-auto-delova",
    primer: "primer: webshop auto delova, demo",
    stavke: [
      { naslov: "Kome je namenjen", opis: "Prodavnicama i proizvođačima koji žele da prodaju i preko interneta." },
      { naslov: "Katalog, pretraga i korpa", opis: "Kupci pretražuju proizvode, dodaju ih u korpu i poručuju bez poziva." },
      { naslov: "Plaćanje pouzećem ili karticom", opis: "Način plaćanja se bira prema tome kako želite da prodajete." },
      { naslov: "Admin panel i obuka", opis: "Samostalno upravljate proizvodima i porudžbinama, uz obuku za korišćenje." },
    ],
  },
  {
    id: "aplikacija",
    naziv: "Web aplikacija",
    ukratko:
      "Aplikacija za online zakazivanje, rezervacije i korisničke naloge. Funkcije se prilagođavaju načinu na koji vaš posao radi.",
    opis: "Aplikacija prilagođena načinu na koji vaš posao radi, dostupna iz pregledača.",
    rok: "rok piše u ponudi",
    projekat: "berbernica-zakazivanje",
    primer: "primer: zakazivanje u berbernici, demo",
    stavke: [
      { naslov: "Kome je namenjena", opis: "Salonima, ordinacijama, servisima i firmama koje rade sa terminima, rezervacijama ili evidencijom." },
      { naslov: "Online zakazivanje i rezervacije", opis: "Klijenti biraju uslugu i slobodan termin, a vi imate pregled celog rasporeda." },
      { naslov: "Korisnički nalozi", opis: "Klijenti i zaposleni imaju svoje naloge, a svako vidi samo ono što mu je potrebno." },
      { naslov: "Baza podataka i automatizacija", opis: "Podaci se čuvaju na jednom mestu, a poslovi koji se ponavljaju obavljaju se automatski." },
    ],
  },
];

export const dodatneUsluge: (Stavka & { ukratko: string })[] = [
  {
    naslov: "Održavanje",
    ukratko: "Mesečne izmene, ažuriranja, rezervne kopije, domen i SSL.",
    opis: "Mesečne izmene teksta, cena i slika, ažuriranja, rezervne kopije i produžavanje domena i SSL sertifikata.",
  },
  {
    naslov: "Redizajn",
    ukratko: "Osvežavanje i ubrzavanje postojećeg sajta, uz zadržan sadržaj.",
    opis: "Osvežavanje i ubrzavanje postojećeg sajta i prilagođavanje telefonu, uz zadržan sadržaj.",
  },
  {
    naslov: "SEO",
    ukratko: "Tehnička i lokalna optimizacija, uz Google Business profil.",
    opis: "Tehnička i lokalna optimizacija, uz podešavanje Google Business profila.",
  },
  {
    naslov: "WordPress",
    ukratko: "Sajt na kome samostalno menjate tekstove, vesti i slike.",
    opis: "Sajt na kome samostalno menjate tekstove, vesti i slike. Primer je sajt OŠ „Živomir Savković”.",
  },
  {
    naslov: "AI funkcije",
    ukratko: "Chatbot, zakazivanje običnom rečenicom i pametna pretraga.",
    opis: "Chatbot koji odgovara na pitanja posetilaca, zakazivanje običnom rečenicom i pametna pretraga.",
  },
  {
    naslov: "Desktop aplikacije",
    ukratko: "Aplikacije za Windows i Mac, za interne procese u firmi.",
    opis: "Aplikacije za Windows i Mac, za interne procese u firmi i rad bez pregledača.",
  },
];

// Usluge koje se nude u formi za upit
export const uslugeZaUpit = [
  "Sajt",
  "Webshop",
  "Web aplikacija",
  "Redizajn",
  "SEO",
  "WordPress sajt",
  "AI funkcije",
  "Desktop aplikacija",
  "Održavanje",
  "Još ne znam",
];

// ---------- SAJT ZA 14 DANA ----------
export const koraci: Stavka[] = [
  {
    naslov: "1. dan: razgovor",
    opis: "Predstavite nam čime se bavite i šta vam je potrebno. U roku od 24 sata dobijate besplatnu ponudu sa cenom i rokom.",
  },
  {
    naslov: "2–5. dan: dizajn",
    opis: "Dobijate predlog izgleda, koji zajedno dorađujemo dok vam ne bude odgovarao.",
  },
  {
    naslov: "6–13. dan: izrada",
    opis: "Programiramo sajt, unosimo sadržaj i testiramo prikaz na telefonu, tabletu i računaru.",
  },
  {
    naslov: "14. dan: objava",
    opis: "Povezujemo domen i objavljujemo sajt. Domen, kod i sadržaj pripadaju vama.",
  },
];

// ---------- ČESTA PITANJA ----------
export const pitanja = [
  {
    pitanje: "Koliko košta sajt?",
    odgovor:
      "Cena zavisi od obima i funkcija koje su vam potrebne. Pošaljite upit i u roku od 24 sata dobijate ponudu sa tačnom cenom i rokom, bez obaveze.",
  },
  {
    pitanje: "Da li mogu samostalno da menjam sadržaj?",
    odgovor:
      "Da. Webshopovi i aplikacije imaju admin panel, uz obuku za korišćenje. Prezentacioni sajt može da se napravi na WordPress-u, a sitne izmene možemo da radimo i mi.",
  },
  {
    pitanje: "Da li rešavate domen i hosting?",
    odgovor:
      "Da. Pomažemo pri zakupu domena (.rs ili .com), postavljamo sajt na hosting i podešavamo SSL sertifikat.",
  },
  {
    pitanje: "Šta je potrebno da pripremim?",
    odgovor:
      "Logo, fotografije i osnovne podatke o svom poslu. Ako nemate logo ili tekstove, pomažemo i oko toga.",
  },
];
