// Videos von Beratern aus den Teams unserer Partner. Freigabe zur Nutzung: Felix, 28.12.2026.
// Vorher, Nachher und Zitat stammen aus dem jeweiligen Video, Zahlen gegen die Untertitel geprüft.
// Umsatz ist nicht Verdienst: genau so übernehmen, wie es im Video gesagt wird.
// Dateien: public/video/stimmen/<id>.mp4, Vorschaubild public/img/stimmen/<id>.webp, Kopf <id>-kopf.webp
export type Stimme = { id: string; name: string; firma: string; sekunden: number; vorher: string; nachher: string; zitat: string };

const ELITE = "Elite Direktvertrieb";
const BC = "B&C Direct Sales";

export const STIMMEN: Stimme[] = [
  { id: "ivan", name: "Ivan", firma: ELITE, sekunden: 87, vorher: "Wäscherei, 2.000 € brutto im Monat", nachher: "Knapp 13.000 € in seinem besten Monat, dem vierten im Vertrieb", zitat: "Die 2.000 Euro haben auf jeden Fall nicht zum Leben gereicht." },
  { id: "gueney", name: "Güney", firma: BC, sekunden: 179, vorher: "Zugfahrer, davor zehn Jahre Schlachter, rund 3.000 € im Monat", nachher: "Über 8.000 € in den ersten drei Wochen", zitat: "Ich möchte aus diesem Hamsterrad raus." },
  { id: "noah", name: "Noah", firma: ELITE, sekunden: 83, vorher: "Dachdecker, 2.500 € netto im Monat", nachher: "Im vierten Monat zum ersten Mal fünfstellig verdient", zitat: "Inzwischen mache ich Vertrieb und es läuft einfach viel besser." },
  { id: "juergen", name: "Jürgen", firma: BC, sekunden: 245, vorher: "Drei Monate Telefonakquise auf Provision, kein einziger Euro verdient", nachher: "14.000 € eigener Umsatz im besten Monat, eigene Wohnung, eigenes Auto", zitat: "Wenn ich mein Tagesziel drin habe, kann ich nach Hause gehen." },
  { id: "tim", name: "Tim", firma: ELITE, sekunden: 131, vorher: "Abi, danach auf Reisen", nachher: "Im ersten Monat dabei, erwartet eine Auszahlung Richtung fünfstellig", zitat: "Man merkt einfach, dass es hier wie eine Familie ist." },
  { id: "marvin", name: "Marvin", firma: BC, sekunden: 124, vorher: "Viele Minijobs, zum Beispiel bei Kaufland und als Pizzafahrer, dann Vertrieb bei anderen Firmen", nachher: "Rund 1.200 € an seinem besten Tag", zitat: "Die haben mir alles von A bis Z einmal erklärt." },
  { id: "bc-reinigung", name: "Berater im Außendienst", firma: BC, sekunden: 138, vorher: "Eigenes Reinigungsunternehmen, hat selbst geputzt", nachher: "Rund 8.000 € in seinem ersten Monat", zitat: "Mir wurde auch immer direkt geholfen." },
  { id: "malte", name: "Malte", firma: BC, sekunden: 118, vorher: "Selbstständig im Telekommunikations-Vertrieb", nachher: "700 € Umsatz an seinem besten Tag, nach zwei Wochen im neuen Team", zitat: "Ich habe immer Unterstützung gehabt, konnte jeden anrufen." },
  { id: "bc-agentur", name: "Agenturpartner", firma: BC, sekunden: 191, vorher: "Strom und Gas in der Kaltakquise, mit Rückstornos", nachher: "14.000 € im ersten Monat, baut heute sein eigenes Team auf", zitat: "So wurde man einfach von Tag zu Tag besser." },
];
export const stimme = (id: string) => STIMMEN.find((s) => s.id === id)!;
