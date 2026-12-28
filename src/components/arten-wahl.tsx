"use client";
import { useEffect, useRef, useState } from "react";
import { IcWallet } from "@/components/icons";
import { SzBaum, SzSchutz, SzStrasse, SzTelefon, SzTermine, SzUebergabe } from "@/components/szenen";

const ARTEN = [
  { t: "An der Haustür beraten", p: "Du bist in deinem Gebiet unterwegs, sprichst mit Haushalten über Glasfaser, Strom oder Solar und schließt direkt ab.", geld: "Viele Provisionen, jede Woche Geld", S: SzStrasse },
  { t: "Termine wahrnehmen und abschließen", p: "Du bekommst feste Termine mit Interessenten und konzentrierst dich nur aufs Beraten und Abschließen.", geld: "Weniger Kunden, dafür große Provisionen", S: SzTermine },
  { t: "Interessenten finden, ohne zu verkaufen", p: "Du findest Leute mit Interesse und machst Termine für die Berater. Ideal zum Reinkommen.", geld: "Fester Betrag pro Termin", S: SzUebergabe },
  { t: "Am Telefon", p: "Du sprichst Interessenten am Telefon an, qualifizierst oder schließt direkt ab. Oft von zu Hause möglich.", geld: "Provision pro Abschluss oder Termin", S: SzTelefon },
  { t: "Kunden beraten: Versicherung & Finanzen", p: "Du hilfst Menschen bei Absicherung und Vorsorge. Manche Partner geben dir Bestandskunden zum Start.", geld: "Oft Fixum plus Provision", S: SzSchutz },
  { t: "Später: Dein eigenes Team", p: "Wer gut ist und andere mitzieht, baut ein Team auf und verdient an den Ergebnissen seiner Leute mit.", geld: "Du verdienst am Team mit", S: SzBaum },
];

// Vertriebsarten zum Durchklicken: links die Liste, rechts die Bühne. Wechselt von selbst, bis jemand klickt. Am Handy klappt die Szene unter dem Punkt auf.
export function ArtenWahl() {
  const ref = useRef<HTMLDivElement>(null);
  const [aktiv, setAktiv] = useState(0);
  const [auto, setAuto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce), (max-width: 900px)").matches) return;
    let fertig = false;
    const stop = () => { fertig = true; setAuto(false); };
    const io = new IntersectionObserver(([e]) => { if (!fertig) setAuto(e.isIntersecting); }, { threshold: 0.35 });
    io.observe(el);
    el.addEventListener("click", stop);
    el.addEventListener("focusin", stop);
    return () => { io.disconnect(); el.removeEventListener("click", stop); el.removeEventListener("focusin", stop); };
  }, []);
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setAktiv((a) => (a + 1) % ARTEN.length), 4600);
    return () => clearTimeout(t);
  }, [auto, aktiv]);
  return (
    <div data-reveal>
    <div ref={ref} className={`aw${auto ? " aw--auto" : ""}`}>
      {ARTEN.map(({ t, p, geld, S }, i) => (
        <div key={t} className={`aw__punkt${i === aktiv ? " an" : ""}`}>
          <h3><button type="button" aria-expanded={i === aktiv} aria-controls={`art-${i}`} onClick={() => setAktiv(i)}><span>{t}</span><i /></button></h3>
          <div className="aw__inhalt" id={`art-${i}`}><div><p>{p}</p><div className="aw__geld"><IcWallet />{geld}</div></div></div>
          <div className="aw__szene">{i === aktiv && <S />}</div>
        </div>
      ))}
    </div>
    </div>
  );
}
