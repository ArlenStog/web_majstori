"use client";

import { useState } from "react";
import { site, usluge } from "@/lib/site";

// Forma otvara email klijent sa popunjenom porukom (radi bez servera).
// Ako želiš da poruke stižu direktno, poveži Formspree ili Resend (vidi README).
export default function ContactForm({ defaultUsluga }: { defaultUsluga?: string }) {
  const [sent, setSent] = useState(false);
  const validUsluga = usluge.some((u) => u.id === defaultUsluga) ? defaultUsluga : "";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const uslugaId = String(f.get("usluga") || "");
    const uslugaNaziv = usluge.find((u) => u.id === uslugaId)?.naslov || "Nisam siguran/na";
    const subject = `Upit sa sajta: ${uslugaNaziv}`;
    const body = [
      `Ime: ${f.get("ime")}`,
      `Kontakt: ${f.get("kontakt")}`,
      `Usluga: ${uslugaNaziv}`,
      "",
      String(f.get("poruka") || ""),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h2>Pošalji upit</h2>
      <label>
        Ime i prezime / naziv firme
        <input name="ime" required autoComplete="name" placeholder="npr. Marko, Salon Lepota" />
      </label>
      <label>
        Email ili telefon
        <input name="kontakt" required placeholder="Kako da te kontaktiramo?" />
      </label>
      <label>
        Šta ti treba?
        <select name="usluga" defaultValue={validUsluga}>
          <option value="">Nisam siguran/na, posavetujte me</option>
          {usluge.map((u) => (
            <option key={u.id} value={u.id}>
              {u.naslov}
            </option>
          ))}
        </select>
      </label>
      <label>
        Poruka
        <textarea name="poruka" rows={5} required placeholder="Čime se baviš i šta bi želeo/la da sajt radi?" />
      </label>
      <button type="submit" className="btn btn--orange btn--block">
        Pošalji upit
      </button>
      {sent ? (
        <p className="form__note form__note--ok">
          Otvoren je tvoj email program sa porukom. Samo klikni „Pošalji”. Ako se ništa nije otvorilo, piši nam na{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> ili na Instagramu.
        </p>
      ) : (
        <p className="form__note">Odgovaramo u roku od 24 sata. Ponuda je besplatna i bez obaveze.</p>
      )}
    </form>
  );
}
