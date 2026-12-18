import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer, PORT } from "../src/servidor.ts";
import { demoRequest } from "../src/core.ts";

test("health, demo and POST over local server", async () => {
  assert.equal(PORT, 19330);
  const srv = makeServer();
  await new Promise<void>((resolve) => srv.listen(0, "127.0.0.1", resolve));
  const addr = srv.address();
  const base = "http://127.0.0.1:" + (typeof addr === "object" && addr ? addr.port : 0);
  try {
    const health = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1933", porta: 19330 });
    const demo = await (await fetch(base + "/api/demo")).json();
    assert.equal(demo.salt_g, 20);
    const posted = await (await fetch(base + "/api/pickle", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...demoRequest(), flavor: "spicy" }),
    })).json();
    assert.equal(posted.flavor, "spicy");
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes("ARA 1933"));
  } finally {
    srv.close();
  }
});
