# Next.js 16 + Tailwind v4 Pitfalls — Reference

**Document ID:** DOC-OWN-REF-002  
**Version:** 1.0  
**Status:** Draft  
**Owner:** Senior Full-stack Engineer

---

## 1. App Router Directory Location

Next.js App Router route files must live inside `app/app/` (the App Router directory under the Next.js project root), not `app/` root.

**Error:** `Couldn't find any pages or app directory.`
**Fix:** Move all `page.tsx`, `layout.tsx`, `globals.css`, `components/`, `lib/`, `api/`, and route folders into `app/app/`.

**Project structure:**
```
app/                          <- Next.js project root (package.json, tsconfig.json, .env)
  app/                        <- Next.js App Router
    layout.tsx
    page.tsx
    globals.css
    components/
    lib/
    api/enquiries/route.ts
    services/page.tsx
    services/[category]/page.tsx
    services/[category]/[id]/page.tsx
  public/                     <- static assets
  next.config.ts
  tsconfig.json
```

---

## 2. Path Alias `@/` Under Turbopack

The `@/` import alias does not resolve automatically under Turbopack unless `tsconfig.json` has `baseUrl` pointing to the App Router directory.

**tsconfig.json:**
```json
{
  "compilerOptions": {
    "baseUrl": "./app",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

**Fix:** Convert all `@/` imports to relative paths (`../components/ui`, `../lib/services`, etc.) — more reliable than relying on path alias resolution.

---

## 3. Tailwind v4 `@apply` Directive

Tailwind v4's `@apply` does not resolve custom classes defined in the same CSS file.

**Error:** `Cannot apply unknown utility class 'card'`
**Fix:** Replace `@apply` directives in `globals.css` with inline CSS values.

**Before:**
```css
.card {
  @apply rounded-2xl border border-border bg-surface/80;
}
```
**After:**
```css
.card {
  border-radius: 1rem;
  border-width: 1px;
  border-color: var(--color-border);
  background-color: rgba(5, 10, 23, 0.8);
}
```

---

## 4. Tailwind Class `max-w-8xl`

`max-w-8xl` is not a standard Tailwind class.

**Error:** `Cannot apply unknown utility class 'max-w-8xl'`
**Fix:** Use `max-w-7xl` (standard) or define `max-w-8xl` in `tailwind.config.js`.

---

## 5. Dynamic Routes and `generateStaticParams`

Dynamic routes (`/services/[category]`, `/services/[category]/[id]`) must export `generateStaticParams` to prerender.

**Fix:** Add `generateStaticParams` returning all category/service IDs so routes prerender at build time.

---

## 6. Nested `app/app/app/` Directory

A common mistake during file reorganization creates `app/app/app/` (triple-nested).

**Fix:** Move files up one level and remove the nested directory:
```bash
cd app/app/app && mv * ../ && rmdir app
```

---

## 7. Environment Variables

- Create `.env.example` with placeholder values (no real secrets).
- Never commit `.env.local`, `.env.development.local`, `.env.production.local`.
- Use `process.env.NEXT_PUBLIC_*` prefix for client-side variables.

---

## 8. Build Verification

```bash
cd app
npm run build          # must pass TypeScript + prerendering
# Then start dev server and curl every route — all must return 200
```

---

## 9. Assumptions Requiring Validation

- Tailwind v4 behavior may vary by version; test `@apply` removal thoroughly.
- Path alias resolution under Turbopack may differ from webpack; relative imports are the safe fallback.
