// ============================================================
//  OSNOVNI PODACI O SAJTU: ovde menjaš kontakt, cene i tekstove
// ============================================================

export const site = {
  name: "Web Majstori",
  slogan: "Majstorski urađeni sajtovi",
  // Adresa sajta. Kad kupite domen (npr. webmajstori.rs), na Vercelu dodajte
  // promenljivu NEXT_PUBLIC_SITE_URL=https://webmajstori.rs. Do tada se koristi
  // adresa sa Vercela, pa meta tagovi i slike uvek pokazuju na pravu adresu.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://webmajstori.vercel.app"),
  instagram: "https://www.instagram.com/web_majstori/",
  instagramHandle: "@web_majstori",
  email: "majstoriweb@gmail.com",
  // Telefoni: "broj" se prikazuje, "tel" se koristi za poziv (+381 bez nule)
  telefoni: [
    { ime: "Aleksandar", broj: "065 556 5546", tel: "+381655565546" },
    { ime: "Vojin", broj: "062 890 4556", tel: "+381628904556" },
  ],
  location: "Mladenovac · Beograd · radimo i online",
  gradovi: ["Mladenovac", "Beograd"],
  // Link ka Google Business profilu (Google mape). Prazno = ne prikazuje se.
  googleProfil: "",
};

// ---------- O NAMA ----------
// Fotografija: stavite sliku u public/tim/<ime>.jpg (kvadratna, min. 400×400)
// i upišite putanju u "slika" (npr. "/tim/vojin.jpg"). Dok je prazno, prikazuju se inicijali.
export const tim = [
  {
    ime: "Aleksandar Mijailović",
    uloga: "Suosnivač · Full-stack developer",
    slika: "",
    iskustvo: [
      "4+ godine iskustva sa React-om i Next.js-om",
      "Aplikacije za zdravstvo i ugostiteljstvo (Vrize, 2022–2026)",
      "Podigao pokrivenost testovima sa 20% na 86%",
    ],
    portfolio: "https://aleksandar-mijailovic.vercel.app",
  },
  {
    ime: "Vojin Krstić",
    uloga: "Suosnivač · Full-stack developer",
    slika: "",
    iskustvo: [
      "4 godine kao frontend developer (Vrize, 2022–2026)",
      "Desktop aplikacija za pomorsku industriju (Electron + Next.js)",
      "Funkcija „upsell” koja je povećala prosečnu porudžbinu za oko 15%",
    ],
    portfolio: "https://vojin-portfolio.vercel.app",
  },
];

// ---------- UTISCI KLIJENATA ----------
// Upišite samo prave utiske, uz dozvolu klijenta. Dok je lista prazna,
// sekcija se ne prikazuje. Primer:
// { tekst: "…", ime: "Ime Prezime", firma: "RA Global", projekat: "ra-global" },
export const utisci: { tekst: string; ime: string; firma: string; projekat?: string }[] = [];

// ---------- DODATNE USLUGE ----------
export const dodatneUsluge = [
  {
    id: "redizajn",
    naslov: "Redizajn postojećeg sajta",
    opis: "Imaš star ili spor sajt? Osvežimo dizajn, ubrzamo ga i prilagodimo telefonu, a sadržaj zadržimo.",
    ikona: "M4 4v6h6M20 20v-6h-6M20 9a8 8 0 0 0-14-3L4 10M4 15a8 8 0 0 0 14 3l2-4",
  },
  {
    id: "seo",
    naslov: "SEO optimizacija",
    opis: "Tehnički i lokalni SEO, Google Business profil i sadržaj, da te kupci nađu pre konkurencije.",
    ikona: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5",
  },
  {
    id: "wordpress",
    naslov: "WordPress sajtovi",
    opis: "Za one koji žele sami da menjaju tekstove, vesti i slike, bez programera.",
    ikona: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3.6 9h16.8M3.6 15h16.8M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z",
  },
  {
    id: "ai",
    naslov: "AI funkcije i chatbot",
    opis: "Chatbot koji odgovara kupcima 24/7, AI zakazivanje i pametna pretraga na tvom sajtu.",
    ikona: "M12 3v3M12 18v3M3 12h3M18 12h3M7 7h10v10H7zM10 10h4v4h-4z",
  },
  {
    id: "desktop",
    naslov: "Desktop aplikacije",
    opis: "Aplikacije za Windows i Mac (Electron + Next.js) za interne procese i rad bez pregledača.",
    ikona: "M3 5h18v11H3zM8 20h8M12 16v4",
  },
  {
    id: "odrzavanje",
    naslov: "Održavanje sajta",
    opis: "Mesečna briga o sajtu: izmene, ažuriranja, rezervne kopije i provera rada.",
    ikona: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.1-.6-.6-2.1z",
  },
];

// ---------- ODRŽAVANJE ----------
export const odrzavanje = {
  naslov: "Održavanje sajta",
  opis: "Sajt posle objave treba neko da čuva i dopunjuje. Mi to radimo umesto tebe, svakog meseca.",
  stavke: [
    "Sitne izmene teksta, cena i slika",
    "Ažuriranja i bezbednosne zakrpe",
    "Rezervne kopije sajta",
    "Praćenje brzine i rada sajta",
    "Produžavanje domena i SSL-a",
    "Mesečni kratak izveštaj",
  ],
};

export const usluge = [
  {
    id: "sajt",
    naslov: "Izrada sajtova",
    stavke: [
      "Dizajn po meri, bez šablona",
      "Savršen prikaz na telefonu",
      "Osnovna SEO optimizacija",
      "Kontakt forma, mapa i društvene mreže",
    ],
    projekat: "salon-namestaja",
    projekat2: "restoran",
  },
  {
    id: "webshop",
    naslov: "Izrada webshopova",
    stavke: [
      "Katalog, pretraga i korpa",
      "Plaćanje pouzećem ili karticom",
      "Admin panel za proizvode i porudžbine",
      "Obuka za vođenje prodavnice",
    ],
    projekat: "webshop-auto-delova",
    projekat2: "veterinarska-ordinacija",
  },
  {
    id: "aplikacija",
    naslov: "Web aplikacije",
    stavke: [
      "Online zakazivanje i rezervacije",
      "Korisnički nalozi i admin pristup",
      "Baza podataka i automatizacija",
      "Rešenja tačno po meri tvog posla",
    ],
    projekat: "berbernica-zakazivanje",
    projekat2: "frizerski-salon",
  },
];

// Sve usluge koje se nude u formi za upit
export const sveUsluge = [
  ...usluge.map((u) => ({ id: u.id, naslov: u.naslov })),
  ...dodatneUsluge.map((u) => ({ id: u.id, naslov: u.naslov })),
];

export const faq = [
  {
    q: "Koliko traje izrada sajta?",
    a: "Prezentacioni sajt je obično gotov za 7 do 14 dana. Webshop i web aplikacije traju duže, zavisno od broja funkcija. Tačan rok dobijaš u ponudi, pre početka rada.",
  },
  {
    q: "Koliko košta sajt?",
    a: "Svaki projekat je drugačiji, pa cenu računamo prema onome što ti zaista treba. Pošalji upit i za 24 sata dobijaš besplatnu ponudu sa tačnom cenom i rokom, bez obaveze.",
  },
  {
    q: "Da li mogu sam da menjam sadržaj na sajtu?",
    a: "Da. Kod webshopova i aplikacija dobijaš admin panel i obuku. Kod prezentacionih sajtova sitne izmene radimo mi, brzo i bez komplikacija.",
  },
  {
    q: "Da li vi rešavate domen i hosting?",
    a: "Da. Pomažemo oko zakupa domena (.rs ili .com), postavljamo sajt na brz hosting i podešavamo SSL sertifikat, da sajt bude bezbedan.",
  },
  {
    q: "Šta mi treba od materijala?",
    a: "Logo (ako ga imaš), fotografije, osnovni podaci o firmi i tvoje znanje o poslu. Ako nemaš logo ili tekstove, pomoći ćemo i oko toga.",
  },
  {
    q: "Da li možete da sredite moj postojeći sajt?",
    a: "Da. Radimo redizajn postojećih sajtova: osvežimo izgled, ubrzamo sajt, prilagodimo ga telefonu i podesimo SEO, a sadržaj koji imaš zadržimo.",
  },
  {
    q: "Da li nudite održavanje posle objave?",
    a: "Da. Uz mesečno održavanje mi radimo izmene, ažuriranja, rezervne kopije i pratimo da sajt radi brzo i bez greške. Ti se baviš poslom.",
  },
  {
    q: "Da li je sajt prilagođen telefonima?",
    a: "Uvek. Većina posetilaca dolazi sa telefona, zato svaki sajt prvo pravimo da izgleda i radi savršeno na mobilnom.",
  },
];
