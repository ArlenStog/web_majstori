"use client";

import { useEffect, useState } from "react";

// Beskonačna traka: sadržaj se u HTML-u pojavljuje samo jednom (dobro za SEO),
// a kopija za neprekidnu animaciju dodaje se tek u pregledaču i nije dostupna
// čitačima ekrana ni tastaturi.
export default function Marquee({ className, children }: { className: string; children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div className={className} data-ready={ready ? "" : undefined}>
      {children}
      {ready && (
        <div className="marquee__copy" aria-hidden inert>
          {children}
        </div>
      )}
    </div>
  );
}
