"use client";

import { useState } from "react";
import Link from "next/link";
import { site, uslugeZaUpit } from "@/lib/site";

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
  if (!v) return "Upišite email ili broj telefona.";
  if (v.includes("@")) {
    return EMAIL_RE.test(v) ? null : "Email nije ispravan. Primer: ime@gmail.com";
  }
  // telefon: dozvoljeni su razmaci, crtice, tačke, kose crte i zagrade
  if (!/^[+\d\s\-./()]+$/.test(v)) {
    return "Upišite ispravan email (npr. ime@gmail.com) ili broj telefona (npr. 065 123 4567).";
  }
  const digits = v.replace(/[\s\-./()]/g, "");
  if (/^(\d)\1+$/.test(digits.replace(/^\+|^00|^0/, ""))) return "Broj telefona nije ispravan.";
  return SRB_RE.test(digits) || INTL_RE.test(digits)
    ? null
    : "Broj telefona nije ispravan. Primer: 065 123 4567 ili +381 65 123 4567";
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [kontaktErr, setKontaktErr] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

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

    const usluga = String(f.get("usluga"));

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Ime: f.get("ime"),
          Kontakt: f.get("kontakt"),
          Usluga: usluga,
          Poruka: f.get("poruka"),
          _subject: `Novi upit sa sajta: ${usluga}`,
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
      <div className="forma" role="status">
        <div className="forma__poruka">
          <h2>Hvala, upit je poslat</h2>
          <p>Javićemo vam se u najkraćem roku. Ako je hitno, pozovite nas:</p>
          <Telefoni />
        </div>
        <button type="button" className="dugme dugme--okvir" onClick={() => setStatus("idle")}>
          Pošaljite još jedan upit
        </button>
      </div>
    );
  }

  return (
    <form className="forma" onSubmit={onSubmit}>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="forma__zamka" aria-hidden />
      <label>
        Ime ili naziv firme
        <input name="ime" required autoComplete="name" />
      </label>
      <label>
        Email ili telefon
        <input
          name="kontakt"
          required
          aria-invalid={!!kontaktErr}
          aria-describedby={kontaktErr ? "kontakt-err" : undefined}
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
          <span id="kontakt-err" className="forma__greska" role="alert">
            {kontaktErr}
          </span>
        )}
      </label>
      <label>
        Šta vam treba?
        <select name="usluga">
          {uslugeZaUpit.map((u) => (
            <option key={u}>{u}</option>
          ))}
        </select>
      </label>
      <label>
        Čime se bavite i šta sajt treba da radi?
        <textarea name="poruka" rows={5} required />
      </label>
      <button type="submit" className="dugme" disabled={status === "sending"}>
        {status === "sending" ? "Šaljemo…" : "Pošaljite upit"}
      </button>

      {status === "activate" && (
        <p className="forma__poruka" role="alert">
          Forma još nije aktivirana. Na {site.email} je stigao mejl od FormSubmit-a: kliknite „Activate Form” i pošaljite
          upit ponovo.
        </p>
      )}
      {status === "error" && (
        <div className="forma__poruka" role="alert">
          Upit nije poslat. Proverite internet vezu i pokušajte ponovo, ili nas pozovite:
          <Telefoni />
        </div>
      )}
      <p className="forma__napomena">
        Podatke koristimo samo da vam odgovorimo. Više u <Link href="/politika-privatnosti">politici privatnosti</Link>.
      </p>
    </form>
  );
}

function Telefoni() {
  return (
    <div className="forma__telefoni">
      {site.telefoni.map((t) => (
        <a key={t.tel} href={`tel:${t.tel}`} className="veza">
          {t.ime}: {t.broj}
        </a>
      ))}
    </div>
  );
}
