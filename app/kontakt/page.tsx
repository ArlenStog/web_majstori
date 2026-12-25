import type { Metadata } from "next";
import { Fragment } from "react";
import ContactForm from "@/components/ContactForm";
import { Ikonica, KljucLinija, NaslovStrane } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Pošaljite upit ili pozovite Web Majstore. Cenu i rok za sajt, webshop ili web aplikaciju dobijate za 24 sata.",
  alternates: { canonical: "/kontakt" },
};

export default function Kontakt() {
  return (
    <section className="vrh">
      <NaslovStrane naslov="Kontakt" kota="brzo odgovaramo" />
      <div className="dve-kolone kontakt">
        <div className="kontakt__podaci">
          {site.telefoni.map((t) => (
            <Fragment key={t.tel}>
              <p className="kontakt__ime">{t.ime}</p>
              <a href={`tel:${t.tel}`} className="kontakt__broj">
                <Ikonica vrsta="telefon" />
                {t.broj}
              </a>
            </Fragment>
          ))}
          <p className="kontakt__napomena">Pozovite ili pišite na Viber i WhatsApp.</p>
          <a href={`mailto:${site.email}`} className="veza">
            <Ikonica vrsta="mejl" />
            {site.email}
          </a>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="veza"
            aria-label={`Instagram ${site.instagramHandle}`}
          >
            <Ikonica vrsta="instagram" />
            {site.instagramHandle}
          </a>
          <KljucLinija />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
