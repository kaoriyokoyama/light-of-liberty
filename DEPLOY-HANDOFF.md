# Handoff: deploy Light of Liberty to Prisma Compute

Status: the repo is build- and run-verified locally (see "Verified" below).
Two logins are still missing — both need a browser-capable agent, not this
subagent. Do them in this order.

## Verified locally (2026-12-02, this VM)

- `npm install` — 289 packages, OK (only deprecation warnings for yuku-*).
- `npm run build` — `bun build src/server.ts --target=bun` → `dist/server.mjs`
  1.43 MB, single self-contained bundle (HTML inlined as text; Bun escapes
  non-ASCII in the bundle file, but the served bytes are correct UTF-8).
- Standalone smoke test — `bun dist/server.mjs` listens on 0.0.0.0:3000:
  `GET /` → HTTP 200, 1,028,108 bytes (byte-identical to
  `public/index.html`), `text/html; charset=utf-8`, title
  "自由之光 · Light of Liberty — 民主与自由 | Democracy & Freedom";
  `/index.html` → 200; `/nope` → 404.
- `service.port()` returns 3000 outside the platform, so the server also
  runs standalone; on Compute the platform injects the real port.

## Step 1 — GitHub (repo does not exist yet)

`gh` on this VM is NOT logged in (`gh auth status`: "You are not logged
into any GitHub hosts"). No token is stored anywhere here.

1. Browser agent: `gh auth login` as **kaoriyokoyama**
   (email kaoriyokoyama@proton.me) — or have the user log in via the
   browser / secure flow. Never ask for a PAT in chat.
2. From `~/workspace/prisma-deploy/light-of-liberty`:
   ```bash
   gh repo create light-of-liberty --public --source=. --push
   ```
   (Repo name suggestion: `light-of-liberty`. Git identity is already set
   locally in this repo: Kaori Yokoyama <kaoriyokoyama@proton.me>.)
   Expected repo URL: https://github.com/kaoriyokoyama/light-of-liberty

## Step 2 — Prisma Compute

`npx prisma auth login` is the only interactive step — the Prisma docs
say it opens a browser. Headless alternative: set `PRISMA_SERVICE_TOKEN`
and `PRISMA_WORKSPACE_ID` (from Prisma Console). Neither value exists on
this VM; obtain via the browser.

```bash
cd ~/workspace/prisma-deploy/light-of-liberty
npm run build
npx prisma auth login   # browser step, or PRISMA_SERVICE_TOKEN + PRISMA_WORKSPACE_ID
npx prisma deploy       # first deploy creates project "light-of-liberty" in us-east-1
```

- Workspace seen in the Console URL: `rrw5bllq2fw59wbz9xrwzjru`
  (from https://console.prisma.io/rrw5bllq2fw59wbz9xrwzjru/dashboard) —
  treat as a hint for PRISMA_WORKSPACE_ID, verify in Console, do not assume.
- Account: kaoriyokoyama@proton.me, Free Plan, Personal workspace.
- No database is declared (`deps: {}`), so the deploy creates a
  database-less Compute project; Free Plan has no usage billing.
- After deploy, verify the printed live URL with curl and by opening it,
  and confirm the page title / torch counter render.

## Limitation to tell the user

Prisma Compute has no "upload a plain HTML file" path. A static site must
run as a service, so the page is wrapped in a tiny Bun server
(`src/server.ts`) declared with Prisma Composer. The deployed site is the
same single page — no database, no server-side features — it just runs
behind Compute's static-file-equivalent Bun server instead of a CDN.
