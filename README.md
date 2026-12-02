# Web Majstori — Web Development Studio

The official website of **Web Majstori**, a web development studio from Serbia that builds websites, webshops and web applications for small businesses.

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

| Project | Type | Tech |
| ------- | ---- | ---- |
| [RA Global](https://raglobal.rs) (client) | Website for a funeral company with five business lines, local SEO | Next.js, TypeScript, Tailwind CSS |
| [OŠ „Živomir Savković”](https://oszivomirsavkovic.edu.rs) (client) | Elementary school website with news and notices | WordPress, PHP |
| [Barbershop booking app](https://webmajstori.vercel.app/projekti/berbernica-zakazivanje) | Full-stack booking app with AI-powered scheduling | Next.js, TypeScript, PostgreSQL, AI |
| [Auto parts webshop](https://webmajstori.vercel.app/projekti/webshop-auto-delova) | Webshop with search by vehicle model and admin panel | Next.js, Prisma, SQLite, Tailwind CSS |
| [Hair salon](https://webmajstori.vercel.app/projekti/frizerski-salon) | Website with online appointment booking | Next.js, TypeScript, Node.js |
| [Furniture showroom](https://webmajstori.vercel.app/projekti/salon-namestaja) | Website with an online catalog | Next.js, TypeScript, React |
| [Home-style restaurant](https://webmajstori.vercel.app/projekti/restoran) | Digital menu and table reservations | Next.js, TypeScript, React |
| [Veterinary clinic](https://webmajstori.vercel.app/projekti/veterinarska-ordinacija) | Clinic website with a pet shop offering | Next.js, React |

## Features of this website

- Service pages with an inquiry button that pre-fills the selected service
- Portfolio with a detail page for each project (description, features, tech, desktop and mobile screenshots)
- Work process overview: consultation → design → build → launch and support
- FAQ section
- About section with the team, additional services (redesign, SEO, WordPress, AI, desktop apps) and a maintenance plan
- Testimonials section (shown once real testimonials are added)
- Contact form that sends inquiries via FormSubmit, with email/phone validation
- Privacy policy page; no tracking cookies (Vercel Analytics is cookieless)
- Fully responsive, mobile-first design
- SEO-ready metadata and Open Graph images for every page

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
| Contact, phones, city, Google Business profile, team, testimonials, services, maintenance, FAQ | `lib/site.ts` |
| Projects (client/demo, problem, solution, result, links) | `lib/projekti.ts` |
| Project screenshots | `public/projekti/<slug>-desktop.jpg` and `<slug>-mobile.jpg` |

Still to fill in: real client testimonials (`utisci`), team photos (`public/tim/` + `slika`), verified project results (`rezultat`), the Google Business profile link (`googleProfil`) and, once the domain is bought, `NEXT_PUBLIC_SITE_URL` on Vercel.

## Team

- **Vojin Krstić** — Co-Founder & Full-Stack Engineer · [GitHub](https://github.com/VojinKrstic) · [Portfolio](https://vojin-portfolio.vercel.app/)
- **Aleksandar Mijailović** — Co-Founder & Full-Stack Engineer · [GitHub](https://github.com/ArlenStog) · [Portfolio](https://aleksandar-mijailovic.vercel.app/)

## Contact

📧 [majstoriweb@gmail.com](mailto:majstoriweb@gmail.com)
📸 [@web_majstori](https://www.instagram.com/web_majstori/)

---

© 2026 Web Majstori. All rights reserved.
