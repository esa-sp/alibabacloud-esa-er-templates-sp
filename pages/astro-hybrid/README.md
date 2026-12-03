# ESA Astro Hybrid Rendering Template

A hybrid rendering reference template built with Astro 7 for Alibaba Cloud ESA Pages.

## Routes Included

| Route | Strategy | Mechanism |
| --- | --- | --- |
| `/` | SSG | Default static prerendering with inline API probe |
| `/ssg` | SSG | Build-time static HTML output |
| `/isr` | ISR | On-demand route with `Cache-Control: public, s-maxage=10, stale-while-revalidate=60` |
| `/ssr` | SSR | `export const prerender = false`, live headers and query parameters |
| `/streaming` | Streaming | Inline HTML streaming chunks + Astro Server Island (`server:defer`) |
| `/api-demo` | API Routes | Interactive workbench for `GET /api/time` and `POST /api/echo` |
| `/session` | Astro Session | Built-in `Astro.session` API with visit tracking, profile, and note persistence |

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
