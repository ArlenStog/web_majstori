import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Icon } from "@/components/ui";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Pošalji upit Web Majstorima i dobij besplatnu ponudu za sajt, webshop ili web aplikaciju.",
};

type Props = { searchParams: Promise<{ usluga?: string }> };

export default async function KontaktPage({ searchParams }: Props) {
  const { usluga } = await searchParams;

  return (
    <section className="page-hero page-hero--contact">
      <div className="container contact">
        <div className="contact__info">
          <p className="eyebrow">Kontakt</p>
          <h1>Hajde da napravimo nešto dobro</h1>
          <p className="lead">
            Opiši nam ukratko svoj posao i šta ti treba. Javljamo se u roku od 24 sata sa idejom, rokom i besplatnom
            ponudom.
          </p>

          <p className="contact__city">📍 {site.location}</p>
          <div className="contact__cards">
            {site.telefoni.map((t) => (
              <a key={t.tel} href={`tel:${t.tel}`} className="ccard">
                <span className="ccard__icon">{Icon.phone}</span>
                <span>
                  <b>{t.ime}</b>
                  <small>{t.broj}: pozovi ili piši na Viber/WhatsApp</small>
                </span>
              </a>
            ))}
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="ccard">
              <span className="ccard__icon">{Icon.instagram}</span>
              <span>
                <b>Instagram</b>
                <small>{site.instagramHandle}: najbrži odgovor u DM-u</small>
              </span>
            </a>
            <a href={`mailto:${site.email}`} className="ccard">
              <span className="ccard__icon">{Icon.mail}</span>
              <span>
                <b>Email</b>
                <small>{site.email}</small>
              </span>
            </a>
          </div>
        </div>

        <ContactForm defaultUsluga={usluga} />
      </div>
    </section>
  );
}
