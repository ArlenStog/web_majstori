"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { glavniTelefon, stranice } from "@/lib/site";
import { Znak } from "./ui";

export default function Zaglavlje() {
  const pathname = usePathname();
  const meni = useRef<HTMLDialogElement>(null);
  const zatvori = () => meni.current?.close();

  // Meni postoji samo na telefonu: zatvara se kad se ekran proširi (npr. okretanje telefona).
  useEffect(() => {
    const siri = window.matchMedia("(min-width: 641px)");
    siri.addEventListener("change", zatvori);
    return () => siri.removeEventListener("change", zatvori);
  }, []);

  const linkovi = stranice.map((s) => (
    <Link
      key={s.href}
      href={s.href}
      aria-current={pathname === s.href ? "page" : undefined}
      onClick={zatvori}
    >
      {s.naziv}
    </Link>
  ));

  return (
    <header className="zaglavlje">
      <Znak />
      <nav className="linkovi" aria-label="Glavni meni">
        {linkovi}
      </nav>
      <button type="button" className="meni-dugme" aria-label="Otvori meni" onClick={() => meni.current?.showModal()}>
        <svg aria-hidden width="28" height="20" viewBox="0 0 28 20" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M0 1.25H28M0 10H28M0 18.75H28" />
        </svg>
      </button>

      <dialog ref={meni} className="meni" aria-label="Meni">
        <div className="meni__vrh" onClick={(e) => (e.target as Element).closest("a") && zatvori()}>
          <Znak />
          <button type="button" className="meni-dugme" aria-label="Zatvori meni" onClick={zatvori}>
            <svg aria-hidden width="28" height="22" viewBox="0 0 28 22" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 1L24 21M24 1L4 21" />
            </svg>
          </button>
        </div>
        <nav className="meni__linkovi" aria-label="Meni na telefonu">
          {linkovi}
          <a href={`tel:${glavniTelefon.tel}`} className="dugme" aria-label={`Pozovite ${glavniTelefon.broj}`}>
            Pozovite
          </a>
        </nav>
      </dialog>
    </header>
  );
}
