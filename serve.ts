// PundiRumah — peladen statis kecil untuk mencoba situs di peramban.
// Menayangkan app/ di http://localhost:8080 (atau --port lain).
// Tidak dipakai oleh grader; hanya alat bantu pengembangan.

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const port = Number(process.argv.find((a) => a.startsWith("--port="))?.split("=")[1] ?? 8080);

const JENIS = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

const server = createServer(async (req, res) => {
  try {
    const jalan = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const berkas = join(here, "app", jalan === "/" ? "index.html" : jalan);
    if (!berkas.startsWith(join(here, "app"))) {
      res.writeHead(403);
      res.end("Dilarang");
      return;
    }
    const isi = await readFile(berkas);
    res.writeHead(200, { "content-type": JENIS[extname(berkas)] ?? "application/octet-stream" });
    res.end(isi);
  } catch {
    res.writeHead(404);
    res.end("Tidak ditemukan");
  }
});

server.listen(port, () => {
  console.log(`PundiRumah berjalan di http://localhost:${port}`);
});
