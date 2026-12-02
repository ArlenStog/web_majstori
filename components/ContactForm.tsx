"use client";

import { useState } from "react";
import Link from "next/link";
import { site, sveUsluge as usluge } from "@/lib/site";

// Forma šalje poruku direktno na site.email preko FormSubmit-a (besplatno, bez naloga).
// PRVI PUT: posle prvog slanja na site.email stiže mejl „Activate Form”: klikni na link
// i od tada sve poruke stižu u inbox.
const ENDPOINT = `https://formsubmit.co/ajax/${site.email}`;

type Status = "idle" | "sending" | "ok" | "activate" | "error";

// ---- Provera polja "Email ili telefon" ----
const EMAIL_RE = /^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i;
// Srpski brojevi: 06x... (mobilni) ili 0xx... (fiksni), sa +381 / 00381 ili bez,
// kao i ostali međunarodni brojevi koji počinju sa + ili 00.
const SRB_RE = /^(?:\+381|00381|0)[1-9]\d{6,9}$/;
const INTL_RE = /^(?:\+|00)[1-9]\d{7,14}$/;

function proveriKontakt(raw: string): string | null {
  const v = raw.trim();
  if (!v) return "Upiši email ili broj telefona.";
  if (v.includes("@")) {
    return EMAIL_RE.test(v) ? null : "Email nije ispravan. Primer: ime@gmail.com";
  }
  // telefon: dozvoljeni su razmaci, crtice, tačke, kose crte i zagrade
  if (!/^[+\d\s\-./()]+$/.test(v)) {
    return "Upiši ispravan email (npr. ime@gmail.com) ili broj telefona (npr. 065 123 4567).";
  }
  const digits = v.replace(/[\s\-./()]/g, "");
  if (/^(\d)\1+$/.test(digits.replace(/^\+|^00|^0/, ""))) return "Broj telefona nije ispravan.";
  return SRB_RE.test(digits) || INTL_RE.test(digits)
    ? null
    : "Broj telefona nije ispravan. Primer: 065 123 4567 ili +381 65 123 4567";
}

export default function ContactForm({ defaultUsluga }: { defaultUsluga?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [kontaktErr, setKontaktErr] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const validUsluga = usluge.some((u) => u.id === defaultUsluga) ? defaultUsluga : "";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get("_honey")) return; // zaštita od botova

    const err = proveriKontakt(String(f.get("kontakt") || ""));
    setTouched(true);
    setKontaktErr(err);
    if (err) {
      (form.elements.namedItem("kontakt") as HTMLInputElement | null)?.focus();
      return;
    }

    const uslugaId = String(f.get("usluga") || "");
    const uslugaNaziv = usluge.find((u) => u.id === uslugaId)?.naslov || "Nisam siguran/na";

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Ime: f.get("ime"),
          Kontakt: f.get("kontakt"),
          Usluga: uslugaNaziv,
          Poruka: f.get("poruka"),
          _subject: `Novi upit sa sajta: ${uslugaNaziv}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && String(data.success) === "true") {
        setStatus("ok");
        form.reset();
      } else if (/activat/i.test(String(data.message || ""))) {
        setStatus("activate");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="form form--done">
        <span className="form__check" aria-hidden>
          ✓
        </span>
        <h2>Hvala, upit je poslat!</h2>
        <p>Javićemo ti se u roku od 24 sata. Ako je hitno, slobodno nas pozovi:</p>
        <Phones />
        <button type="button" className="btn btn--outline btn--sm" onClick={() => setStatus("idle")}>
          Pošalji još jedan upit
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h2>Pošalji upit</h2>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="form__honey" aria-hidden />
      <label>
        Ime i prezime / naziv firme
        <input name="ime" required autoComplete="name" placeholder="npr. Marko, Salon Lepota" />
      </label>
      <label>
        Email ili telefon
        <input
          name="kontakt"
          required
          placeholder="npr. ime@gmail.com ili 065 123 4567"
          aria-invalid={!!kontaktErr}
          aria-describedby={kontaktErr ? "kontakt-err" : undefined}
          className={kontaktErr ? "is-invalid" : touched && !kontaktErr ? "is-valid" : ""}
          onBlur={(e) => {
            if (!e.currentTarget.value.trim()) return;
            setTouched(true);
            setKontaktErr(proveriKontakt(e.currentTarget.value));
          }}
          onChange={(e) => {
            if (touched) setKontaktErr(proveriKontakt(e.currentTarget.value));
          }}
        />
        {kontaktErr && (
          <span id="kontakt-err" className="form__err" role="alert">
            {kontaktErr}
          </span>
        )}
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
      <button type="submit" className="btn btn--orange btn--block" disabled={status === "sending"}>
        {status === "sending" ? "Šaljem…" : "Pošalji upit"}
      </button>

      {status === "activate" && (
        <p className="form__note form__note--warn">
          Forma još nije aktivirana. Na {site.email} je stigao mejl od FormSubmit-a: klikni „Activate Form” i pošalji
          upit ponovo.
        </p>
      )}
      {status === "error" && (
        <div className="form__note form__note--err">
          Upit nije poslat, proveri internet vezu i pokušaj ponovo. Ili nas odmah pozovi:
          <Phones />
        </div>
      )}
      {(status === "idle" || status === "sending") && (
        <p className="form__note">
          Odgovaramo u roku od 24 sata. Ponuda je besplatna i bez obaveze. Slanjem upita prihvataš{" "}
          <Link href="/politika-privatnosti">politiku privatnosti</Link>.
        </p>
      )}
    </form>
  );
}

function Phones() {
  return (
    <span className="form__phones">
      {site.telefoni.map((t) => (
        <a key={t.tel} href={`tel:${t.tel}`}>
          {t.ime}: {t.broj}
        </a>
      ))}
    </span>
  );
}
