# Dev indicators demo

Small [Next.js](https://nextjs.org) app that registers custom devtools plugins via [`dev-indicators.tsx`](./dev-indicators.tsx) (see `devtools-*.tsx`).

## Run locally

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Note for Next.js maintainers

**This repository is only the runnable companion** to my Next.js **feature request** for a devtools / dev-indicators extension API. The request is where I describe the design; this app is here so you can try it: custom plugins are wired up from [`dev-indicators.tsx`](./dev-indicators.tsx) (for example the RSC boundary devtools in `devtools-*.tsx`).

It **does not** target a published `next` release. `package.json` pins:

`next` → [`foxted/next.js`](https://github.com/foxted/next.js) branch [`feat/devtools-plugins`](https://github.com/foxted/next.js/tree/feat/devtools-plugins), package path `packages/next` (see the `github:…#…&path:…` dependency).

The git dependency ships **source only** (no committed `dist/`). If `next` fails to start after install, build `packages/next` from a clone of that branch (see the upstream monorepo’s build docs), or temporarily point `next` at a local built `packages/next` with `file:…`.
