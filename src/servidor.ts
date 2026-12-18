import { createServer } from "node:http";
import { demoRequest, planPickle, type PickleRequest } from "./core.ts";
import { pageHTML } from "./pagina.ts";

export const PORT = 19330;

export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string) => {
      res.writeHead(code, { "Content-Type": type });
      res.end(body);
    };
    if (req.url === "/" && req.method === "GET") return send(200, "text/html; charset=utf-8", pageHTML);
    if (req.url === "/api/health") return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1933", porta: PORT }));
    if (req.url === "/api/demo") return send(200, "application/json", JSON.stringify(planPickle(demoRequest())));
    if (req.url === "/api/pickle") {
      if (req.method !== "POST") return send(405, "application/json", JSON.stringify({ error: "POST only" }));
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try {
          const parsed = JSON.parse(body) as PickleRequest;
          send(200, "application/json", JSON.stringify(planPickle(parsed)));
        } catch (e) {
          send(400, "application/json", JSON.stringify({ error: String(e instanceof Error ? e.message : e) }));
        }
      });
      return;
    }
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
}

export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => {
    console.log("ARA 1933 Pickling Lab at http://127.0.0.1:" + PORT);
  });
}
