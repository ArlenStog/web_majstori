import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container" style={{ textAlign: "center" }}>
        <p className="eyebrow">Greška 404</p>
        <h1>Ova stranica ne postoji</h1>
        <p className="lead" style={{ marginInline: "auto" }}>Možda je pomerena ili je adresa pogrešno ukucana.</p>
        <div className="btns btns--center">
          <Link href="/" className="btn btn--orange">Nazad na početnu</Link>
        </div>
      </div>
    </section>
  );
}
