# Web Majstori: sajt

Next.js 16 (App Router) + TypeScript. Bez baze i bez servera, pa radi na Vercelu bez ikakvog podešavanja.

## Šta još treba popuniti (sve je u `lib/site.ts` i `lib/projekti.ts`)

| Šta | Gde | Napomena |
| --- | --- | --- |
| Utisci klijenata | `utisci` u `lib/site.ts` | Sekcija se prikazuje tek kad upišete bar jedan pravi utisak (uz dozvolu klijenta). |
| Fotografije tima | `public/tim/` + polje `slika` u `tim` | Dok nema slike, prikazuju se inicijali. |
| Rezultati projekata | polje `rezultat` u `lib/projekti.ts` | Samo proveren podatak, npr. pozicija na Google-u ili broj upita mesečno. |
| Google Business profil | `googleProfil` u `lib/site.ts` | Link ka profilu na Google mapama; prikazuje se u footeru i u strukturiranim podacima. |
| Pravi domen | Vercel → Settings → Environment Variables: `NEXT_PUBLIC_SITE_URL` | Do tada sajt automatski koristi adresu sa Vercela. |

## Pokretanje na računaru

```bash
npm install      # samo prvi put
npm run dev      # http://localhost:3000
npm run build    # provera produkcijskog builda
```

## Gde se šta menja

| Šta | Fajl |
| --- | --- |
| Email, telefon, WhatsApp, Instagram, adresa sajta | `lib/site.ts` (vrh fajla) |
| Usluge, cene, česta pitanja | `lib/site.ts` |
| Projekti (tekstovi, tehnologije, linkovi) | `lib/projekti.ts` |
| Slike projekata | `public/projekti/<slug>-desktop.jpg` (1440×900) i `<slug>-mobile.jpg` (390×844) |
| Boje i izgled | `app/globals.css` (promenljive na vrhu) |
| Logo / ikonica | `public/logo-znak.svg`, `app/icon.svg` |
| Početna strana | `app/page.tsx` |

**Novi projekat:** dodaj objekat u `lib/projekti.ts` i dve slike u `public/projekti/`. Stranica projekta, kartica i sitemap se prave automatski.

## Postavljanje na Vercel

### Opcija A: preko GitHub-a (preporuka, svaka izmena se automatski objavljuje)

1. Napravi novi repozitorijum na GitHub-u (npr. `web-majstori-sajt`).
2. U ovom folderu (`sajt`) pokreni:
   ```bash
   git init
   git add .
   git commit -m "Web Majstori sajt"
   git branch -M main
   git remote add origin https://github.com/TVOJ-NALOG/web-majstori-sajt.git
   git push -u origin main
   ```
3. Na [vercel.com/new](https://vercel.com/new) izaberi taj repozitorijum i klikni **Deploy**. Vercel sam prepoznaje Next.js, pa ništa ne moraš da podešavaš.

### Opcija B: direktno iz terminala

```bash
npx vercel          # prvi put: prijava i pravljenje projekta (preview link)
npx vercel --prod   # objava na glavnu adresu
```

### Posle objave

- U Vercelu: **Settings → Environment Variables** dodaj `NEXT_PUBLIC_SITE_URL` = tvoja adresa (npr. `https://webmajstori.rs`), pa uradi redeploy. To koriste sitemap i deljenje na mrežama.
- **Settings → Domains**: poveži svoj domen (`webmajstori.rs`).

## Kontakt forma

Forma šalje upit direktno na email iz `lib/site.ts` preko besplatnog servisa [FormSubmit](https://formsubmit.co), bez naloga i bez servera.

**Aktivacija (samo jednom):** posle prvog poslatog upita na taj email stiže poruka od FormSubmit-a sa dugmetom **Activate Form**. Klikni ga, i od tada svi upiti stižu u inbox. Ako proveravaš sa lokalnog računara, aktiviraj formu i za objavljeni sajt (FormSubmit pamti adresu sa koje forma šalje).

Ako ne želiš da se email vidi u kodu sajta, posle aktivacije FormSubmit u istom mejlu daje nasumičan kod. Njega upiši umesto emaila u `ENDPOINT` u `components/ContactForm.tsx`.
