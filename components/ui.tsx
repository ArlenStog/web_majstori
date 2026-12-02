import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo ${light ? "logo--light" : ""}`} aria-label="Web Majstori, početna">
      <Image src="/logo-znak.svg" alt="Web Majstori logo" width={36} height={36} priority />
      <span>
        Web <b>Majstori</b>
      </span>
    </Link>
  );
}

export function BrowserFrame({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 900px) 100vw, 50vw",
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser__bar">
        <i />
        <i />
        <i />
      </div>
      <div className="browser__screen">
        <Image src={src} alt={alt} width={1440} height={900} sizes={sizes} priority={priority} />
      </div>
    </div>
  );
}

export function PhoneFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone__screen">
        <Image src={src} alt={alt} width={780} height={1688} sizes="240px" />
      </div>
    </div>
  );
}

export function StatusBadge({ status }: { status: "klijent" | "demo" }) {
  return status === "klijent" ? (
    <span className="status status--client">Klijent</span>
  ) : (
    <span className="status status--demo">Demo projekat</span>
  );
}

export const Icon = {
  spark: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  ),
  ext: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  ),
};

export function CtaSection() {
  return (
    <section className="cta">
      <div className="cta__inner">
        <p className="eyebrow eyebrow--light">Besplatna ponuda</p>
        <h2>
          Spreman za sajt koji <span className="accent">radi za tebe?</span>
        </h2>
        <p className="cta__text">
          Pošalji nam par rečenica o svom poslu. Javljamo se sa idejom, rokom i tačnom cenom, bez obaveze.
        </p>
        <div className="btns btns--center">
          <Link href="/kontakt" className="btn btn--orange">
            Pošalji upit {Icon.arrow}
          </Link>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn--ghost-light">
            {Icon.instagram} Piši nam na Instagramu
          </a>
        </div>
        <p className="cta__phones">
          ili pozovi:{" "}
          {site.telefoni.map((t, i) => (
            <span key={t.tel}>
              {i > 0 && " · "}
              <a href={`tel:${t.tel}`}>
                {t.ime} {t.broj}
              </a>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
