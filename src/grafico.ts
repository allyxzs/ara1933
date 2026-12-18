import type { PickleResult } from "./core.ts";

export function graficoSvg(res: PickleResult): string {
  const rows = res.chart;
  const maxv = Math.max(...rows.map((r) => r[1]), 1);
  const h = 90 + rows.length * 54;
  const out = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" font-family="sans-serif">`,
    `<rect width="760" height="${h}" fill="#0b1220"/>`,
    `<text x="32" y="44" fill="#eef4fb" font-size="24" font-weight="bold">ARA 1933 · ml and grams per jar</text>`,
  ];
  rows.forEach(([label, val, color], i) => {
    const y = 72 + i * 54;
    const wdt = val / maxv * 380;
    out.push(`<text x="32" y="${y + 20}" fill="#c8d6e4" font-size="16">${label}</text>`);
    out.push(`<rect x="300" y="${y}" width="${wdt.toFixed(1)}" height="26" rx="13" fill="${color}"/>`);
    out.push(`<text x="${(312 + wdt).toFixed(1)}" y="${y + 20}" fill="#eef4fb" font-size="16" font-weight="bold">${val}</text>`);
  });
  out.push("</svg>");
  return out.join("\n") + "\n";
}
