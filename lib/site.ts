// ============================================================
//  OSNOVNI PODACI O SAJTU: ovde menjaš kontakt, cene i tekstove
// ============================================================

export const site = {
  name: "Web Majstori",
  slogan: "Majstorski urađeni sajtovi",
  // Adresa sajta posle objave (npr. https://webmajstori.rs).
  // Na Vercelu možeš da je podesiš i kao promenljivu NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://webmajstori.rs",
  instagram: "https://www.instagram.com/web_majstori/",
  instagramHandle: "@web_majstori",
  // TODO: upiši pravi email i telefon
  email: "kontakt@webmajstori.rs",
  phone: "", // npr. "+381 60 123 4567" (prazno = ne prikazuje se)
  whatsapp: "", // npr. "381601234567" bez + i razmaka (prazno = ne prikazuje se)
  location: "Srbija · radimo i online",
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
    q: "Da li je sajt prilagođen telefonima?",
    a: "Uvek. Većina posetilaca dolazi sa telefona, zato svaki sajt prvo pravimo da izgleda i radi savršeno na mobilnom.",
  },
];
