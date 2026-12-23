# Inventech demos

All Inventech demo sites live in this repo and deploy together as one Cloudflare Worker, `inventech-demos`.

| Folder | URL path | Type |
|---|---|---|
| `labour-cess/` | `/labour-cess/` | Vite + React presenter deck |
| `kctu/` | `/kctu/` | Vite + React presenter deck (KCTU) |
| `global-connect/` | `/global-connect/` | Vite + React site |
| `KSIC/` | `/ksic/` | Static HTML designs |
| `bda/` | `/bda/` | Vite + React site (English and Kannada) |
| `fms/` | `/fms/` | Vite + React app (RGUHS Finance Management System) |
| `solar/` | `/solar/` | Vite + React app (Solar PMIS, TanStack Router) |
| `guest-house/` | `/guest-house/` | Vite + React app (Guest House Booking) |
| `ocss/` | `/ocss/` | Vite + React app (CSMS claim settlement, TanStack Router) |
| `pension/` | `/pension/` | Vite + React app (PensionFlow AI, TanStack Router) |
| `KBOCW/` | `/KBOCW/` | Vite + React app (Integrated Monitoring Portal) |
| `home/` | `/` | Landing page that lists every demo |

## Work on one demo

```bash
cd labour-cess && npm install && npm run dev
```

KSIC needs no build. Open `KSIC/index.html` in a browser.

## Build and deploy

```bash
npm run build     # builds enabled demos into dist/
npm run preview   # serves dist/ locally with Cloudflare's runtime
npm run deploy    # builds and deploys to Cloudflare
```

### Faster Cloudflare builds (enable / disable demos)

Every Vite app in the monorepo used to build on every deploy (~4–7+ minutes).  
Toggle demos in [`scripts/demos.config.mjs`](scripts/demos.config.mjs):

- set `enabled: false` on unused / temp projects → they are **not** built and are hidden from the home page
- set `enabled: true` when you need that demo live again

CI overrides (optional Cloudflare env var `DEMOS_ENABLED`):

```bash
DEMOS_ENABLED=all                    # force every demo
DEMOS_ENABLED=ewaste-kiadb,KBOCW     # only these ids
```

Default right now builds only: **KBOCW**, **labour-cess**, **ewaste-kiadb**, **kctu**, **dpir**.

## Access

The whole site is private (`worker/`):

- **Admin** signs in at `/login` and sees every demo. `/admin` lists each demo's share link and 6-digit PIN.
- **Clients** open a demo's link and enter its PIN. A PIN unlocks only that one demo.
- To change a demo's PIN, raise its `pinVersion` in `worker/demos.js` and deploy.
- `/admin` can also hide individual designs from clients: the BDA and KSIC designs and the Global Connect themes (Labour CESS has a single design). The choice is stored in the `SETTINGS` KV namespace, which `wrangler deploy` creates on first deploy. Admins still see hidden designs, marked "Hidden from clients". To check what a client sees while signed in as admin, open the demo link from the share table (or add `?view=client` to any demo URL); a "Client preview" bar appears with an Exit link (`?view=admin`). New designs must be added to the demo's `designs` list in `worker/demos.js` to appear there.

Set three secrets on the Worker (Cloudflare dashboard → Worker → Settings → Variables and Secrets, type **Secret**): `ADMIN_USER`, `ADMIN_PASSWORD`, `AUTH_SECRET` (a long random string, e.g. `openssl rand -hex 32`). Changing `AUTH_SECRET` signs everyone out and changes every PIN. For local preview, copy `.dev.vars.example` to `.dev.vars`.

## Add a new demo

1. Add the demo in its own folder.
2. Register it in [`scripts/demos.config.mjs`](scripts/demos.config.mjs) (`kind: "vite"` or `"static"`, plus home-card fields). Set `enabled: true` when it should ship.
3. Vite apps must set `base: process.env.DEMO_BASE ?? "/"` (or `"./"` for hash-routed apps) and load public files through `import.meta.env.BASE_URL`, not from `/`.
4. Add it to `DEMOS` in `worker/demos.js` (set `spa: true` if it uses browser routes instead of hash routes).
5. Add a preview image in `home/previews/`.
