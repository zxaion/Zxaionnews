# ZXAION NEWS

Official update journal for the ZXAION VERSE ecosystem.

## Stack

- Static HTML, CSS, and vanilla JavaScript
- Node.js built-in modules only (no runtime dependencies)
- GitHub Actions for validation and build verification
- Cloudflare Pages Git integration for hosting and automatic deployments

## Local build

Requires Node.js 20 or newer.

```bash
npm run check
npm run build
```

The generated website is written to `dist/`.

## Cloudflare Pages settings

- Connect repository: `zxaion/znews`
- Production branch: `main`
- Framework preset: None
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

Cloudflare Pages builds and deploys automatically when commits are pushed to the connected production branch. Pull requests and non-production branches can use preview deployments when enabled.

## Before publishing

1. Confirm the canonical site URL in HTML files, `robots.txt`, and `sitemap.xml`. The initial value is `https://znews.pages.dev`.
2. Replace or supplement placeholder editorial content with verified product announcements and release dates.
3. Add official contact and social links only after their URLs are confirmed.
4. Confirm that the Pages deployment is successful, then test mobile layout, navigation, 404 handling, metadata, and sitemap.

## Content accuracy

Product pages describe editorial coverage areas, not a guarantee that every named product or feature is currently available. Clearly label concepts, planned work, beta releases, and generally available features in future posts.
