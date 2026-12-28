// Verkleinert das Foto direkt im Browser auf höchstens 900 px und speichert es neu als JPEG.
// Dadurch fallen auch versteckte Daten wie der Aufnahmeort weg.
export async function fotoVerkleinern(datei: File): Promise<string> {
  const url = URL.createObjectURL(datei);
  try {
    const bild = new Image();
    bild.src = url;
    await bild.decode();
    const f = Math.min(1, 900 / Math.max(bild.naturalWidth, bild.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(bild.naturalWidth * f));
    c.height = Math.max(1, Math.round(bild.naturalHeight * f));
    const x = c.getContext("2d");
    if (!x) throw new Error("canvas");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, c.width, c.height);
    x.drawImage(bild, 0, 0, c.width, c.height);
    const daten = c.toDataURL("image/jpeg", 0.82);
    if (!daten.startsWith("data:image/jpeg")) throw new Error("jpeg");
    return daten;
  } finally {
    URL.revokeObjectURL(url);
  }
}
