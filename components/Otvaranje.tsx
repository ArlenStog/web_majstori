"use client";

import { useLayoutEffect, useRef } from "react";

// Otvaranje početne strane: ključ okrene maticu i narandžasta boja pređe preko vrha.
// Pušta se samo pri prvoj poseti, a klik na ključ ga ponavlja.
// Sama animacija je u app/globals.css. Atribut data-vidjeno na <html> je zaustavlja;
// pri učitavanju strane postavlja ga skripta VIDJENO_SKRIPTA iz app/layout.tsx, pre prvog prikaza.
const KLJUC = "otvaranje";

const vidjeno = () => {
  try {
    return localStorage.getItem(KLJUC) !== null;
  } catch {
    return false;
  }
};
const zaustavi = () => document.documentElement.setAttribute("data-vidjeno", "");

export default function Otvaranje() {
  const dugme = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (vidjeno()) {
      zaustavi();
      return;
    }
    let pusteno = false;
    const t = setTimeout(() => {
      pusteno = true;
      try {
        localStorage.setItem(KLJUC, "1");
      } catch {}
    }, 500);
    return () => {
      clearTimeout(t);
      if (pusteno) zaustavi(); // povratak na početnu ne pušta otvaranje ponovo
    };
  }, []);

  function ponovi() {
    document.documentElement.removeAttribute("data-vidjeno");
    dugme.current
      ?.closest("section")
      ?.getAnimations({ subtree: true })
      .forEach((a) => {
        if (!(a instanceof CSSAnimation)) return;
        a.cancel();
        a.play();
      });
  }

  return (
    <button ref={dugme} type="button" onClick={ponovi} aria-label="Okrenite ključ">
      <svg className="scena__talas" aria-hidden viewBox="-100 -100 200 200">
        <path className="talas" fill="#ff6a00" d="M0 -10L8.66 -5V5L0 10L-8.66 5V-5Z" />
        <path className="svetlo" fill="#f3f3f1" d="M0 -10L8.66 -5V5L0 10L-8.66 5V-5Z" />
      </svg>
      <svg className="scena__kljuc" aria-hidden viewBox="-36 -46 272 92">
        <g className="kljuc">
          <path
            transform="rotate(-90) translate(0 105.5)"
            fill="#0a1630"
            fillRule="evenodd"
            d="M-15 -133.36V-93A5 5 0 0 0 -10 -88H10A5 5 0 0 0 15 -93V-133.36A44 44 0 0 1 19 -52.31V78.82A27 27 0 1 1 -19 78.82V-52.31A44 44 0 0 1 -15 -133.36ZM10 98A10 10 0 1 0 -10 98A10 10 0 1 0 10 98Z"
          />
        </g>
        <path
          className="matica"
          fill="#ff6a00"
          stroke="#0a1630"
          strokeWidth="2"
          strokeLinejoin="round"
          fillRule="evenodd"
          d="M-16.2 0L-8.1 -14H8.1L16.2 0L8.1 14H-8.1ZM6 0A6 6 0 1 0 -6 0A6 6 0 1 0 6 0Z"
        />
      </svg>
    </button>
  );
}
