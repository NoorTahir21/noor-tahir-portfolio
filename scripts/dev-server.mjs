import http from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";

const PORT = Number(process.env.PORT || 3000);
const ROOT = resolve(".");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

function resolveRoute(urlPath) {
  const cleanPath = urlPath.split("?")[0].replace(/\/+$/, "") || "/";

  if (cleanPath === "/") return join(ROOT, "index.html");
  if (cleanPath === "/projects") return join(ROOT, "pages/projects.html");
  if (cleanPath === "/about") return join(ROOT, "pages/about.html");
  if (cleanPath === "/contact") return join(ROOT, "pages/contact.html");
  if (cleanPath.startsWith("/projects/")) {
    const slug = cleanPath.replace("/projects/", "");
    return join(ROOT, `pages/project-details/${slug}.html`);
  }

  const directPath = join(ROOT, cleanPath);
  if (existsSync(directPath) && statSync(directPath).isFile()) {
    return directPath;
  }

  return null;
}

const server = http.createServer((req, res) => {
  const filePath = resolveRoute(req.url || "/");
  if (!filePath || !existsSync(filePath)) {
    const notFoundPath = join(ROOT, "404.html");
    if (existsSync(notFoundPath)) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(readFileSync(notFoundPath));
      return;
    }
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
    return;
  }

  const ext = extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  res.writeHead(200, { "Content-Type": contentType });
  res.end(readFileSync(filePath));
});

server.listen(PORT, () => {
  console.log(`Static dev server running at http://localhost:${PORT}`);
});
