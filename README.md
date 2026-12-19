# nextjs-brand-as-config

A multi-brand Next.js 16 App Router app where each brand is one typed file in `brands/`. `proxy.ts` maps the request host to a brand and rewrites to `/[brand]/...`; tokens are rendered on the server as CSS variables; slugs and copy come from the same file. All three brands are fictional sample data.

```sh
npm i && npm test
```

## Try it

```sh
grep -rlw brand-c app brands components lib proxy.ts scripts tests # brand C is one file
npm run check:brands -- fixtures/bad-brands      # exits 1, one error per broken brand
npm run dev                                      # open brand-a.localhost:3000, brand-b.localhost:3000
curl -H 'Host: brand-b.localhost' localhost:3000 # brand B's tokens are in the server HTML
```

```
brands/brand-c.ts

FAIL fixtures/bad-brands/brands/low-contrast.ts: onAccent on accent is 3.1:1 (#ffffff on #dc782c), below WCAG AA 4.5:1
FAIL fixtures/bad-brands/brands/missing-copy.ts: copy.help is missing, so the /faq route has no text
FAIL fixtures/bad-brands/components/promo-banner.tsx: imports brands/imported ('../brands/imported'). ...
```

Brand B serves `/promotions` where A serves `/offers`; `/offers` on B is a 404 in B's theme. On plain localhost, use `?brand=brand-b` (dev only).

## Layout

- `brands/<id>.ts`: hosts, tokens, logo, slugs, copy, offers.
- `lib/registry.ts`: the only shared file allowed to import `brands/`. It finds them with `import.meta.glob` (Turbopack and Vitest); a test checks no registration step is needed.
- `check:brands` (also runs before `npm run build`): validates configs, checks six text/background pairs against 4.5:1, and flags shared code importing `brands/`.

No Node? `docker compose run --rm app sh -c "npm i && npm test"`, then `docker compose down -v`.

## Still rough

- The import scan is a regex; a lint rule would also catch re-exports.
- The themed 404 uses Next's experimental `globalNotFound` flag.
- Real brands also differ in CMS content, locales and legal text; none of that is modelled.
