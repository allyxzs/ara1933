import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pageHTML } from "../src/pagina.ts";

test("page has EN/PT/ES selector and saved preference", () => {
  for (const frag of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "ara1933-lang", '"en": {', '"pt": {', '"es": {']) {
    assert.ok(pageHTML.includes(frag), frag);
  }
});

test("every i18n key exists in all 3 languages", () => {
  const seg = pageHTML.split("const I18N=")[1].split(";\nlet lang")[0];
  const i18n = JSON.parse(seg);
  assert.deepEqual(Object.keys(i18n).sort(), ["en", "es", "pt"]);
  assert.deepEqual(Object.keys(i18n.pt).sort(), Object.keys(i18n.en).sort());
  assert.deepEqual(Object.keys(i18n.es).sort(), Object.keys(i18n.en).sort());
  assert.ok(Object.keys(i18n.en).length > 15);
});

test("readmes exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(f, "utf8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png", "assets/grafico.svg"]) {
      assert.ok(txt.includes(link), f + " missing " + link);
    }
  }
});
