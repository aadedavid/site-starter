# Site Starter

**English** · [Português](README.pt-BR.md)

An open source Next.js and TinaCMS starter for multilingual sites. It comes with visual editing, SEO and AI discoverability, and it runs locally without a database.

## What you get
- **Visual editing** with self-hosted TinaCMS. Content is saved to Git.
- **Two languages** out of the box, Portuguese and English, with locale routes from `next-intl`.
- **SEO:** metadata, canonical, hreflang, Open Graph, JSON-LD and a sitemap.
- **AI discoverability:** `llms.txt`, and a `robots.txt` that allows AI answers and blocks AI training.
- **Two database modes:** local files in development, MongoDB in production.
- **Deploy to Vercel** with security headers set.

Not there yet: blog pages, contact form, FAQ content from the CMS, analytics and CI. The full list is in the [Portuguese README](README.pt-BR.md#em-breve).

## Quick start
```bash
git clone https://github.com/aadedavid/site-starter.git my-site
cd my-site
npm install
cp .env.example .env.local
npm run dev
```

The site opens at `http://localhost:3010` and the CMS at `http://localhost:3010/admin`.

Then edit `src/config/site.ts` with your name, URL and description. To go live with MongoDB, GitHub and Vercel, follow [SETUP.md](SETUP.md) (in Portuguese).

## Stack
| Layer | Technology |
|---|---|
| Frontend | Next.js 15 App Router, TypeScript, Tailwind CSS 4 |
| CMS | TinaCMS, self-hosted and Git-backed |
| Languages | next-intl |
| CMS login | NextAuth v4 |
| Database | MongoDB Atlas, production only |
| Hosting | Vercel |

## Docs
| File | What it covers |
|---|---|
| [SETUP.md](SETUP.md) | Step-by-step setup of a new project (Portuguese) |
| [TINACMS-INTEGRATION.md](TINACMS-INTEGRATION.md) | TinaCMS patterns, common errors and fixes (Portuguese) |
| [AGENTS.md](AGENTS.md) | Working rules for AI coding agents (Portuguese) |

## Contributing
Bug reports and pull requests are welcome, in English or Portuguese. Before opening a pull request, run `npm run build` and say what you tested.

## License
[MIT](LICENSE)
