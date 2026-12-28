import { LOGOS } from "@/lib/logos";

// Kundenlogos im weißen Bereich unter dem Hero: zwei gegenläufige Reihen, alle Logos laufen durch und sind immer voll sichtbar.
function Reihe({ logos, zurueck }: { logos: typeof LOGOS; zurueck?: boolean }) {
  return (
    <div className={`lb__reihe${zurueck ? " lb__reihe--zurueck" : ""}`}>
      {[0, 1].map((kopie) => (
        <ul key={kopie} className="lb__satz" aria-hidden={kopie === 1}>
          {logos.map((l) => (
            // eslint-disable-next-line @next/next/no-img-element
            <li key={l.k}><img src={`/logos/${l.k}.png`} alt={kopie ? "" : l.name} width={l.b} height={l.h} /></li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function LogoLeiste() {
  const mitte = Math.ceil(LOGOS.length / 2);
  return (
    <section className="lb" aria-label="Vertriebe, die mit Felix' System arbeiten">
      <p className="lb__titel">Über <b>100 Vertriebe</b> arbeiten mit Felix&apos; System</p>
      <Reihe logos={LOGOS.slice(0, mitte)} />
      <Reihe logos={LOGOS.slice(mitte)} zurueck />
    </section>
  );
}
