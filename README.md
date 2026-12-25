# Web Majstori — Web Development Studio

The official website of **Web Majstori**, a web development studio from Serbia that builds websites, webshops and web applications.

🔗 **Live website:** [webmajstori.vercel.app](https://webmajstori.vercel.app)
📸 **Instagram:** [@web_majstori](https://www.instagram.com/web_majstori/)

---

## About

Web Majstori helps small businesses get a modern online presence: from simple presentation websites to webshops and custom web applications. The site presents our services, our work process and the projects we have delivered, and lets potential clients send an inquiry in a few clicks.

## What we offer

| Service | Includes |
| ------- | -------- |
| **Websites** | Custom design, mobile-first layout, basic SEO, contact form, map and social links |
| **Webshops** | Product catalog, search, cart, cash-on-delivery or card payment, admin panel and owner training |
| **Web applications** | Online booking and reservations, user accounts and admin access, database and automation, custom solutions |

- ⚡ Response to every inquiry within **24h**
- 🗓️ Finished presentation website in **7–14 days**
- 📱 **100% mobile-first** design

## Selected projects

| Project | Type |
| ------- | ---- |
| [Igraonica Nedođija](https://nedodjija.rs) (live) | Website for a children's playroom and party venue, with a booking message builder |
| [RA Global](https://raglobal.rs) (live) | Website for a funeral company with five business lines |
| [OŠ „Živomir Savković”](https://oszivomirsavkovic.edu.rs) (live) | Elementary school website with news and notices |
| Barbershop booking app (demo) | Booking app that finds free slots from a plain sentence |
| Auto parts webshop (demo) | Webshop with search by vehicle model and admin panel |

## Features of this website

- Pages: home, projects, services, about, contact, privacy policy and 404
- A detail page for every project in `lib/projekti.ts`, generated from that list
- Opening animation on the home page, played only on the first visit (`components/Otvaranje.tsx`)
- Full-screen menu on phones
- Contact form that sends inquiries via FormSubmit, with email/phone validation
- No tracking cookies (Vercel Analytics is cookieless)
- Metadata, sitemap and Open Graph images

## Tech stack

| Area       | Technology   |
| ---------- | ------------ |
| Framework  | Next.js      |
| Language   | TypeScript   |
| Styling    | Custom CSS   |
| Images     | next/image   |
| Deployment | Vercel       |

## Getting started

```bash
# install dependencies
npm install

# run the development server
npm run dev

# build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Editing content

All content lives in two files:

| What | Where |
| ---- | ----- |
| Contact, phones, menu, services, 14-day schedule, FAQ | `lib/site.ts` |
| Projects (live/demo, description, link, details) | `lib/projekti.ts` |
| About page text | `app/o-nama/page.tsx` |
| Project screenshots | `public/projekti/<slug>-desktop.jpg` (1440 × 900) |

Still to fill in: the Google Business profile link (`googleProfil`) and, once the domain is bought, `NEXT_PUBLIC_SITE_URL` on Vercel.

## Team

- **Vojin Krstić** — Co-Founder & Full-Stack Engineer · [GitHub](https://github.com/VojinKrstic) · [Portfolio](https://vojin-portfolio.vercel.app/)
- **Aleksandar Mijailović** — Co-Founder & Full-Stack Engineer · [GitHub](https://github.com/ArlenStog) · [Portfolio](https://aleksandar-mijailovic.vercel.app/)

## Contact

📧 [majstoriweb@gmail.com](mailto:majstoriweb@gmail.com)
📸 [@web_majstori](https://www.instagram.com/web_majstori/)

---

© 2026 Web Majstori. All rights reserved.
