import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

createServer(async (req, res) => {
  if (req.method !== "GET" || req.url !== "/v1/home") return res.writeHead(404).end();
  try {
    const body = await readFile(new URL("../src/schemas/home.json", import.meta.url));
    res.writeHead(200, { "Content-Type": "application/json" }).end(body);
  } catch {
    res.writeHead(500).end();
  }
}).listen(8080, "127.0.0.1");
