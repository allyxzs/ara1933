import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { demoRequest, planPickle } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo brine math", () => {
  const res = planPickle(demoRequest());
  assert.equal(res.brine_ml, 800);
  assert.equal(res.vinegar_ml, 400);
  assert.equal(res.water_ml, 400);
  assert.equal(res.salt_g, 20);
  assert.equal(res.fridge_days, 60);
  assert.ok(res.rows.some((r) => r.label.includes("dill")));
  assert.ok(res.warnings.some((w) => w.includes("NOT shelf-stable")));
});

test("example file matches demo", () => {
  const req = JSON.parse(readFileSync("exemplo/picles.json", "utf8"));
  assert.equal(planPickle(req).salt_g, planPickle(demoRequest()).salt_g);
});

test("weaker brine shortens fridge life and warns", () => {
  const weak = planPickle({ ...demoRequest(), vinegar_parts: 1, water_parts: 3 });
  assert.ok(weak.final_acidity_pct < planPickle(demoRequest()).final_acidity_pct);
  assert.ok(weak.fridge_days < 60);
  assert.ok(weak.warnings.some((w) => w.includes("below half")));
});

test("flavor profiles change sugar and rows", () => {
  const sweet = planPickle({ ...demoRequest(), flavor: "sweet" });
  assert.ok(sweet.sugar_g > planPickle(demoRequest()).sugar_g);
  assert.ok(sweet.rows.some((r) => r.label.includes("celery")));
});

test("invalid inputs throw", () => {
  for (const bad of [
    { ...demoRequest(), vegetable: "nope" },
    { ...demoRequest(), flavor: "nope" },
    { ...demoRequest(), vegetable_g: 50 },
    { ...demoRequest(), vinegar_parts: 0 },
    { ...demoRequest(), salt_pct: 9 },
  ]) {
    assert.throws(() => planPickle(bad));
  }
});

test("grafico deterministic", () => {
  assert.equal(graficoSvg(planPickle(demoRequest())), graficoSvg(planPickle(demoRequest())));
});
