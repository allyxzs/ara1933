import { readFileSync, writeFileSync } from "node:fs";
import { demoRequest, planPickle, type PickleRequest, type PickleResult } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

function printPickle(res: PickleResult): void {
  console.log(res.vegetable + " · " + res.flavor + " · brine " + res.brine_ml +
    " ml · final acidity ~" + res.final_acidity_pct + "% · fridge " + res.fridge_days + " days");
  for (const row of res.rows) {
    console.log(row.label.padEnd(30) + row.value.padEnd(12) + row.note);
  }
  for (const w of res.warnings) console.log("! " + w);
}

const cmd = process.argv[2] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1933 1.0.0");
  else if (cmd === "demo") {
    console.log("ARA 1933 — Pickling Lab (demo, 2026-12-18)");
    printPickle(planPickle(demoRequest()));
  } else if (cmd === "pickle") {
    const file = process.argv[3];
    if (!file) { console.error("usage: ara1933 pickle exemplo/picles.json"); process.exit(2); }
    printPickle(planPickle(JSON.parse(readFileSync(file, "utf8")) as PickleRequest));
  } else if (cmd === "grafico") {
    const svg = graficoSvg(planPickle(demoRequest()));
    if (process.argv[3]) { writeFileSync(process.argv[3], svg); console.log("grafico written to " + process.argv[3]); }
    else process.stdout.write(svg);
  } else if (cmd === "serve") serve();
  else { console.error("usage: ara1933 [demo|pickle <file>|grafico [path]|serve|--version]"); process.exit(2); }
} catch (e) {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
}
