import type { Metadata } from "next";
import { Kota, Metar, NaslovStrane, Stavke } from "@/components/ui";

export const metadata: Metadata = {
  title: "O nama",
  description: "Aleksandar i Vojin, strukovni inženjeri elektrotehnike i računarstva i prijatelji iz srednje škole.",
  alternates: { canonical: "/o-nama" },
};

const majstori = [
  { ime: "Aleksandar", strana: "tim__levo" },
  { ime: "Vojin", strana: "tim__desno" },
];

const merenja = [
  { kota: "prvo merenje", naslov: "Razgovor", opis: "Upoznajemo vaš posao i ljude kojima je sajt namenjen." },
  { kota: "drugo merenje", naslov: "Predlog izgleda", opis: "Vidite kako će sajt izgledati i zajedno ga dorađujemo pre izrade." },
  { kota: "treće merenje", naslov: "Provera", opis: "Testiramo svaku stranu na telefonu, tabletu i računaru." },
  { kota: "rez", naslov: "Objava", opis: "Povezujemo domen i objavljujemo sajt. Domen, kod i sadržaj pripadaju vama." },
];

const razlozi = [
  { naslov: "Direktna komunikacija", opis: "Od prve ideje do završetka projekta razgovarate direktno sa ljudima koji rade na vašem sajtu." },
  { naslov: "Zajednički rad", opis: "Dva različita pogleda i znanja, usmerena ka istom cilju." },
  { naslov: "Posvećenost detaljima", opis: "Vodimo računa o dizajnu, funkcionalnosti, brzini i prilagođenosti svim uređajima." },
  { naslov: "Dugoročna saradnja", opis: "Ne završavamo saradnju objavljivanjem sajta. Tu smo i za dalju podršku i unapređenja." },
];

const MATICA = "M-16.2 0L-8.1 -14H8.1L16.2 0L8.1 14H-8.1ZM6 0A6 6 0 1 0 -6 0A6 6 0 1 0 6 0Z";

export default function ONama() {
  return (
    <>
      <section className="vrh vrh--tim">
        <NaslovStrane naslov="Dva majstora" kota="jedan ključ" />
        <div className="tim">
          <svg aria-hidden viewBox="-252 -46 504 92">
            <g className="duplo">
              <path
                transform="rotate(-90)"
                fill="#0a1630"
                d="M-15 -247.36V-207A5 5 0 0 0 -10 -202H10A5 5 0 0 0 15 -207V-247.36A44 44 0 0 1 19 -166.31V166.31A44 44 0 0 1 15 247.36V207A5 5 0 0 0 10 202H-10A5 5 0 0 0 -15 207V247.36A44 44 0 0 1 -19 166.31V-166.31A44 44 0 0 1 -15 -247.36Z"
              />
              <text x="0" y="6" textAnchor="middle" fill="#f3f3f1" fontSize="18" fontWeight="600" letterSpacing="-0.5">
                Web Majstori
              </text>
              {[-219.5, 219.5].map((x) => (
                <path
                  key={x}
                  transform={`translate(${x} 0)`}
                  fill="#ff6a00"
                  stroke="#0a1630"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  fillRule="evenodd"
                  d={MATICA}
                />
              ))}
            </g>
          </svg>
          <div className="tim__imena">
            {majstori.map((m) => (
              <div key={m.ime} className={m.strana}>
                <h2>{m.ime}</h2>
                <p>
                  strukovni inženjer
                  <br />
                  elektrotehnike i računarstva
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="celina upoznajte">
        <h2 className="naslov naslov--veliki">Upoznajte Web Majstore</h2>
        <p className="upoznajte__uvod">
          Dvojica prijatelja, jedna zajednička ideja – da dobre ideje pretvaramo u kvalitetne web sajtove.
        </p>
        <div className="prica">
          <p>
            Naša priča počela je još u srednjoj školi, gde smo se upoznali i postali prijatelji. Vremenom nas je povezalo
            još nešto – zajedničko interesovanje za tehnologiju i programiranje.
          </p>
          <p>
            Zajedno smo završili Visoku školu elektrotehnike i računarstva u Beogradu, a nakon toga nastavili da gradimo
            svoje iskustvo radeći u istoj kompaniji. Kroz zajedničke projekte, izazove i rad sa različitim klijentima
            stekli smo iskustvo koje danas koristimo u sopstvenom poslu.
          </p>
          <p>
            Tako su nastali Web Majstori – zajednička priča u kojoj spajamo znanje, iskustvo, kreativnost i želju da
            svakom projektu pristupimo ozbiljno i posvećeno.
          </p>
        </div>
      </section>

      <Metar />

      <section className="celina">
        <h2 className="naslov">Kako radimo?</h2>
        <div className="uvod uvod--sredina kako">
          <p>
            Verujemo da dobar web sajt nije samo lep dizajn. On treba da predstavi vaš posao na pravi način, pruži
            posetiocima dobro korisničko iskustvo i pomogne vam da ostvarite svoje poslovne ciljeve.
          </p>
          <p>
            Zato svakom projektu pristupamo individualno – od prve ideje i planiranja, preko dizajna i razvoja, pa sve do
            objavljivanja sajta.
          </p>
        </div>
      </section>

      <section className="celina celina--bez-vrha merenje">
        <h2 className="naslov naslov--veliki">
          Tri puta meri,
          <br />
          jednom seci
        </h2>
        <p className="uvod uvod--sredina">
          Staro majstorsko pravilo važi i za sajtove. Sve proverimo pre objave, da sajt od prvog dana radi kako treba.
        </p>
        <div className="daska" aria-hidden>
          <i />
          <i />
        </div>
        <div className="merenja">
          {merenja.map((m) => (
            <div key={m.kota}>
              <Kota>{m.kota}</Kota>
              <h3>{m.naslov}</h3>
              <p>{m.opis}</p>
            </div>
          ))}
        </div>
      </section>

      <Metar />

      <section className="celina zasto">
        <h2 className="naslov">Zašto baš mi?</h2>
        <div className="stavke--mreza stavke--dve">
          <Stavke stavke={razlozi} />
        </div>
      </section>

      <section className="celina celina--bez-vrha">
        <div className="poziv">
          <span>Vi</span>
          <Kota>jedan poziv</Kota>
          <span>Mi</span>
        </div>
      </section>

      <section className="celina celina--bez-vrha zavrsetak">
        <p className="uvod uvod--sredina">Vi donosite ideju, a mi se bavimo njenom realizacijom.</p>
        <p className="naslov naslov--veliki">Hajde da zajedno napravimo nešto dobro.</p>
      </section>
    </>
  );
}
