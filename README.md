# Web Majstori: sajt

Next.js 16 (App Router) + TypeScript. Bez baze i bez servera, pa radi na Vercelu bez ikakvog podešavanja.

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

Forma trenutno otvara email program posetioca sa već popunjenom porukom, pa radi bez servera. Ako želiš da poruke stižu direktno u inbox, najlakše je da napraviš besplatan nalog na [Formspree](https://formspree.io) i u `components/ContactForm.tsx` umesto `mailto` uradiš `fetch` na Formspree adresu.
