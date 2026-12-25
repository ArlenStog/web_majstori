import type { Metadata } from "next";
import Link from "next/link";
import { NaslovStrane } from "@/components/ui";

export const metadata: Metadata = { title: "Strana ne postoji" };

export default function NotFound() {
  return (
    <section className="vrh vrh--greska">
      <NaslovStrane naslov="Ove strane nema" kota="greška 404" />
      <p className="uvod uvod--sredina greska__tekst">Možda je pomerena ili je adresa pogrešno ukucana.</p>
      <div className="dugmad greska__dugmad">
        <Link href="/" className="dugme">
          Idite na početnu
        </Link>
        <Link href="/projekti" className="veza">
          Pogledajte projekte
        </Link>
      </div>
    </section>
  );
}
