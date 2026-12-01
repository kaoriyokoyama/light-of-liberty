# 自由之光 · Light of Liberty

Bilingual (Chinese / English) website promoting democracy, freedom, the
rule of law and human rights. One self-contained page (`public/index.html`,
~1 MB, inlined assets + Google Fonts via CDN).

## How it is deployed

Prisma Compute has no "upload a plain HTML file" button. A static site
must run as a service, so this repo wraps the page in a tiny Bun server
(`src/server.ts`, serves the embedded HTML on `/`) and declares it with
Prisma Composer (`src/service.ts`, `module.ts`, `prisma.config.ts`).
No database is provisioned — `deps: {}` — so the project is a
database-less Compute project on the Free Plan.

## Deploy

```bash
npm install
npm run build        # bun build src/server.ts --target=bun --outfile dist/server.mjs
npx prisma auth login   # opens a browser; one-time, or set PRISMA_SERVICE_TOKEN + PRISMA_WORKSPACE_ID for headless use
npx prisma deploy    # first deploy creates project "light-of-liberty" in us-east-1 and prints the live URL
```

Local check (no account needed):

```bash
npm run build
npx prisma dev       # then curl "$(npx prisma dev url light-of-liberty.web)"
```
