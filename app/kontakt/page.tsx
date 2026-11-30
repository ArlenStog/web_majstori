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

          <div className="contact__cards">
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
            {site.phone && (
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="ccard">
                <span className="ccard__icon">{Icon.phone}</span>
                <span>
                  <b>Telefon</b>
                  <small>{site.phone}</small>
                </span>
              </a>
            )}
            {site.whatsapp && (
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="ccard">
                <span className="ccard__icon">{Icon.phone}</span>
                <span>
                  <b>WhatsApp / Viber</b>
                  <small>Piši nam bilo kada</small>
                </span>
              </a>
            )}
          </div>
        </div>

        <ContactForm defaultUsluga={usluga} />
      </div>
    </section>
  );
}
