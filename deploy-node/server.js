const http = require("http");
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "site");
const port = process.env.PORT || 3000;

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

function resolveFile(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split("?")[0]).replace(/^\/+/, "");
  const filePath = cleanPath ? path.join(publicDir, cleanPath) : path.join(publicDir, "index.html");
  const normalized = path.normalize(filePath);

  if (!normalized.startsWith(publicDir)) {
    return null;
  }

  return fs.existsSync(normalized) && fs.statSync(normalized).isFile()
    ? normalized
    : path.join(publicDir, "index.html");
}

http
  .createServer((req, res) => {
    const filePath = resolveFile(req.url || "/");

    if (!filePath) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }

    fs.readFile(filePath, (error, content) => {
      if (error) {
        res.writeHead(500);
        res.end("Server error");
        return;
      }

      res.writeHead(200, {
        "Content-Type": types[path.extname(filePath)] || "application/octet-stream",
        "Cache-Control": "public, max-age=300",
      });
      res.end(content);
    });
  })
  .listen(port);
