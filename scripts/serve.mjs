import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
const root = resolve("dist");
const types = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".xml": "application/xml",
  ".txt": "text/plain",
};
createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
    if (!extname(path)) path = path.replace(/\/$/, "") + "/index.html";
    const file = resolve(root, "." + path);
    if (!file.startsWith(root + "/") && !file.startsWith(root + "\\"))
      throw Error();
    const data = await readFile(file);
    res.setHeader(
      "Content-Type",
      types[extname(file)] || "application/octet-stream",
    );
    res.end(data);
  } catch {
    res.statusCode = 404;
    res.end(await readFile(root + "/404.html"));
  }
}).listen(4173, "127.0.0.1", () => console.log("http://127.0.0.1:4173"));
