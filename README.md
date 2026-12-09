# xjuandev-site

Personal site. Astro, static output, bilingual (EN at `/`, ES at `/es/`), watercolor look.

## Develop

```bash
pnpm install
pnpm dev         # http://localhost:4321
pnpm build       # output in dist/
```

## Deploy (GitHub Pages)

1. Create a **public** repo named `xjuandev.github.io` (so the site lives at the root, no `base` needed).
2. Push this project to `main`.
3. In the repo: Settings → Pages → Source: **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push.

If you use a different repo name, set `base: '/<repo-name>'` in `astro.config.mjs`.

## Workflows

- `deploy.yml`: on push to `main`, builds and publishes to GitHub Pages.
- `ci.yml`: on every pull request into `main`, runs `pnpm check` (types) and `pnpm build`. It never deploys.

Both live in `.github/workflows/`. Branch protection on `main` requires a pull request and the status check **check**, so a failing build blocks the merge.

## Content

All copy for both languages lives in `src/i18n/ui.ts`. Edit one place, both languages stay in sync.

## Contact form (optional)

The form is hidden until both variables exist at build time:

- `PUBLIC_CONTACT_ENDPOINT`: URL of the Worker that receives the form.
- `PUBLIC_TURNSTILE_SITE_KEY`: public Cloudflare Turnstile site key.

Set them as repository **Variables** (not secrets, they are public by design) and pass them to the build step as `env`.
The Worker must verify the Turnstile token server-side, check the `Origin`, rate-limit, and never expose your email.

## Official profiles (anti-impersonation)

The list of official profiles lives in `src/i18n/ui.ts` (`profile`). It feeds the visible "Official profiles" note, the `rel="me"` links and the JSON-LD `sameAs` data. When you create your X account, set `profile.x` there and make sure the X bio links back to this site, so the verification goes both ways.

## Privacy notes

- No analytics, no third-party requests (fonts are self-hosted via Fontsource: Instrument Serif and Inter). The only external script is Cloudflare Turnstile, and only when the form is enabled.
- `robots.txt` and the `noai` meta tag are courtesy signals; abusive crawlers ignore them.
