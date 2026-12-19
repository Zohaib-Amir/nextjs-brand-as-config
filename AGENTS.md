# Notes for coding agents

- A brand is one file, `brands/<id>.ts`, default-exporting a `BrandConfig` (`lib/brand.ts`). Adding or editing a brand should not touch any other file.
- Shared code (`app/`, `components/`, `lib/`, `proxy.ts`) never imports from `brands/`. Brand data reaches components as props or as `--color-*` CSS variables. `lib/registry.ts` is the one exception.
- If you put text on a new colour combination in `app/globals.css`, add the pair to `TEXT_PAIRS` so it is contrast-checked.
- This is Next.js 16: request routing lives in `proxy.ts` (formerly `middleware.ts`), and `params` are promises.
- Before finishing: `npm test && npm run check:brands && npm run typecheck`.
