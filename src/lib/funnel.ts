// Inhalte und Rechenlogik für den Bewerbungs-Funnel (/bewerben).
// Aufbau nach unserem stärksten Perspective-Funnel: erste Frage = Motiv, danach passt sich alles daran an.

export type Motiv = "geld" | "team" | "frei" | "weiter";
export type BrancheId = "pv" | "glasfaser" | "energie" | "versicherung" | "immobilien";

export const MOTIVE: { v: Motiv; label: string; bild: string }[] = [
  { v: "geld", label: "Gutes Geld verdienen", bild: "/img/funnel/geld.webp" },
  { v: "team", label: "Ein starkes Team", bild: "/img/funnel/team.webp" },
  { v: "frei", label: "Freies Arbeiten", bild: "/img/funnel/frei.webp" },
  { v: "weiter", label: "Schnell weiterkommen", bild: "/img/funnel/weiter.webp" },
];

export const BETRAEGE = [3000, 5000, 8000, 10000, 15000];

// BEISPIELWERTE: Provision je Abschluss und Gespräche je Abschluss. Hier zentral anpassen, die Rechnung zieht überall nach.
export const BRANCHEN: { id: BrancheId; label: string; speichern: string; provision: number; einzahl: string; mehrzahl: string; gespraeche: number; gespraech: string; satz: string }[] = [
  { id: "pv", label: "Photovoltaik", speichern: "Photovoltaik", provision: 2000, einzahl: "verkaufte Anlage", mehrzahl: "verkaufte Anlagen", gespraeche: 4, gespraech: "Beratungstermine", satz: "Wenige Kunden, dafür große Provisionen. Du berätst Hausbesitzer in Ruhe bei ihnen zu Hause." },
  { id: "glasfaser", label: "Glasfaser", speichern: "Glasfaser & Telekommunikation", provision: 180, einzahl: "Vertrag", mehrzahl: "Verträge", gespraeche: 6, gespraech: "Gespräche", satz: "Viele Kunden, viele Provisionen. Ideal, wenn du schnell Ergebnisse sehen willst." },
  { id: "energie", label: "Strom & Gas", speichern: "Energie", provision: 160, einzahl: "Vertrag", mehrzahl: "Verträge", gespraeche: 5, gespraech: "Gespräche", satz: "Jeder Haushalt braucht es. Überschaubare Provisionen, dafür viele Abschlüsse." },
  { id: "versicherung", label: "Versicherung", speichern: "Versicherung & Finanzen", provision: 1000, einzahl: "Abschluss", mehrzahl: "Abschlüsse", gespraeche: 3, gespraech: "Beratungen", satz: "Du baust dir einen Kundenstamm auf und berätst Menschen langfristig." },
  { id: "immobilien", label: "Immobilien", speichern: "Immobilien", provision: 5000, einzahl: "Vermittlung", mehrzahl: "Vermittlungen", gespraeche: 8, gespraech: "Beratungen", satz: "Sehr wenige Abschlüsse, dafür sehr große. Du brauchst Geduld und Vertrauen." },
];

export const eur = (n: number) => `${n.toLocaleString("de-DE")} €`;

export function rechne(ziel: number, id: BrancheId) {
  const b = BRANCHEN.find((x) => x.id === id)!;
  const anzahl = Math.ceil(ziel / b.provision);
  const proTag = anzahl / 21;
  const proWoche = anzahl / 4.33;
  const f = (n: number) => (n < 10 ? n.toLocaleString("de-DE", { maximumFractionDigits: 1 }) : String(Math.round(n)));
  const takt = proTag >= 1 ? `rund ${f(proTag)} pro Arbeitstag` : proWoche >= 1 ? `rund ${f(proWoche)} pro Woche` : `${anzahl} im ganzen Monat`;
  return { b, anzahl, summe: anzahl * b.provision, takt, gespraeche: anzahl * b.gespraeche, sportlich: proTag > 3.5 };
}

type Detail = { v: string; titel: string; text: string };
export const DETAILS: Record<Exclude<Motiv, "geld">, { frage: string; hilfe: string; optionen: Detail[]; punkte: string[] }> = {
  team: {
    frage: "Was macht für dich ein gutes Team aus?",
    hilfe: "Vertrieb steht und fällt mit den Leuten um dich herum.",
    optionen: [
      { v: "Leute, die gewinnen wollen", titel: "Du willst zu Leuten, die Gas geben.", text: "Im Vertrieb sieht jeder am selben Tag, was er geschafft hat. Das zieht mit: Gute Teams feiern Abschlüsse zusammen und pushen sich an schlechten Tagen." },
      { v: "Jemand, der mir alles zeigt", titel: "Du willst nicht ins kalte Wasser.", text: "Genau darauf achten wir. Du bekommst vorher unsere kostenlose Vorbereitung und läufst danach mit erfahrenen Leuten mit, bis du es selbst kannst." },
      { v: "Zusammenhalt", titel: "Du willst mehr als Kollegen.", text: "Wer zusammen im Gebiet unterwegs ist, wächst schnell zusammen. Beim Probetag merkst du sofort, ob die Chemie stimmt." },
      { v: "Eine faire Führung", titel: "Du willst fair behandelt werden.", text: "Wir schauen uns Provisionsmodell, Auszahlung und Einarbeitung an, bevor wir dich irgendwo vorstellen. Du weißt vor dem Start, woran du bist." },
    ],
    punkte: ["Probetag, bevor du dich entscheidest", "Einarbeitung mit festen Ansprechpartnern", "Mehrere Teams zur Auswahl statt nur eins"],
  },
  frei: {
    frage: "Was heißt Freiheit für dich?",
    hilfe: "Freies Arbeiten sieht für jeden anders aus. So finden wir das richtige Modell.",
    optionen: [
      { v: "Meine Zeit selbst einteilen", titel: "Du willst deine Woche selbst planen.", text: "Im Vertrieb zählt das Ergebnis. In vielen Modellen legst du deine Termine so, dass sie zu dir und deinen Kunden passen." },
      { v: "Draußen sein statt im Büro", titel: "Du willst raus aus dem Büro.", text: "Im Außendienst ist jeder Tag anders: neue Menschen, neue Gebiete, Bewegung statt Bürostuhl." },
      { v: "Von zu Hause arbeiten", titel: "Du willst von zu Hause arbeiten.", text: "Das geht vor allem im Telefonvertrieb. Du sprichst mit Interessenten, machst Termine oder schließt direkt ab." },
      { v: "Kein Deckel beim Verdienst", titel: "Du willst keinen Deckel.", text: "Provision heißt: Dein Einsatz entscheidet. Wer mehr abschließt, verdient mehr, und niemand legt dir eine Obergrenze fest." },
    ],
    punkte: ["Außendienst, Termine oder Telefon: du wählst", "Klare Modelle, die du vor dem Start kennst", "Kein starrer Schichtplan wie im alten Job"],
  },
  weiter: {
    frage: "Wo willst du in zwei Jahren stehen?",
    hilfe: "Dein Ziel entscheidet, welcher Vertrieb der richtige Startpunkt ist.",
    optionen: [
      { v: "Richtig gut verkaufen können", titel: "Du willst verkaufen lernen.", text: "Das ist eine Fähigkeit, die dir keiner mehr nimmt. Du lernst sie in der kostenlosen Vorbereitung und danach jeden Tag im echten Gespräch." },
      { v: "Ein eigenes Team führen", titel: "Du willst führen.", text: "Im Vertrieb zählt Leistung statt Dienstjahre. Wer liefert und andere mitzieht, kann Verantwortung übernehmen und am Team mitverdienen." },
      { v: "Mein eigenes Business", titel: "Du willst dein eigenes Ding.", text: "Verkaufen ist die Grundlage für jedes Unternehmen. Felix hat genau so angefangen: erst verkaufen gelernt, dann gegründet." },
      { v: "Raus aus meinem jetzigen Job", titel: "Du willst endlich raus.", text: "Dafür brauchst du keinen Lebenslauf und keine Vertriebserfahrung. Wichtig sind Ehrgeiz, Zuverlässigkeit und Lust auf Menschen." },
    ],
    punkte: ["Kostenlose Masterclass vor dem ersten Tag", "Aufstieg nach Leistung statt nach Jahren", "Auch für Quereinsteiger ohne Erfahrung"],
  },
};
