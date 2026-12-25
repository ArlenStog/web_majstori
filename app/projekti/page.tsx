import type { Metadata } from "next";
import { GrupaProjekata, Metar, NaslovStrane } from "@/components/ui";
import { demo, live } from "@/lib/projekti";

export const metadata: Metadata = {
  title: "Projekti",
  description: "Sajtovi, webshopovi i web aplikacije koje su napravili Web Majstori: live projekti i demo projekti.",
  alternates: { canonical: "/projekti" },
};

export default function Projekti() {
  return (
    <>
      <section className="vrh">
        <NaslovStrane naslov="Projekti" kota={`${live.length} live, ${demo.length} demo`} />
      </section>
      <GrupaProjekata id="live" naslov="Live" projekti={live} />
      <Metar />
      <GrupaProjekata id="demo" naslov="Demo" projekti={demo} />
    </>
  );
}
