# ESA Nuxt Hybrid Rendering Template

A hybrid rendering reference template built with Nuxt 4 and Nitro `routeRules` for Alibaba Cloud ESA Pages.

## Routes Included

| Route | Strategy | Mechanism |
| --- | --- | --- |
| `/` | SSG | `routeRules: { '/': { prerender: true } }` |
| `/ssg` | SSG | `routeRules: { '/ssg': { prerender: true } }` |
| `/isr` | ISR | `routeRules: { '/isr': { isr: 10 } }` (time-based revalidation) |
| `/ssr` | SSR | `routeRules: { '/ssr': { ssr: true } }` with `useRequestHeaders()` |
| `/streaming` | Streaming | Immediate SSR shell paired with Nitro `sendStream` NDJSON endpoint (`/api/stream`) |
| `/api-demo` | API Routes | Interactive workbench for `GET /api/time` and `POST /api/echo` |
| `/csr` | CSR + Cookie | `routeRules: { '/csr': { ssr: false } }` with reactive `useCookie` persistence |

## Development

Use Node.js 22 or newer.

```bash
npm ci
npm run dev
```

## Production Build & Local Preview

```bash
npm run build
npm run preview
```
