import service from "./service.ts";
// The whole site is one self-contained HTML file; Bun inlines it as text
// at build time, so dist/server.mjs is a single self-contained bundle.
import html from "../public/index.html" with { type: "text" };

// On Prisma Compute (and under `prisma dev`) the port comes from the
// Composer service. Standalone runs fall back to PORT / 3000 so the
// built server can also be smoke-tested without the platform.
let port = 3000;
try {
  port = service.port();
} catch {
  port = Number(process.env.PORT ?? 3000);
}

Bun.serve({
  port,
  hostname: "0.0.0.0",
  fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(html, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
    return new Response("Not found", { status: 404 });
  },
});

console.log(`Light of Liberty listening on http://0.0.0.0:${port}`);
