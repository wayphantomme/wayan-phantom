# Wayan Phantom — Website Source of Truth

Compiled for the AI Automation landing / company profile (PWA). Do not invent metrics.

## Positioning

- **Role:** AI Automation Specialist for founders
- **Headline:** AI Automation Specialist for founders.
- **Subhead:** I cut manual work with n8n, Make, Zapier and AI agents — lead intake, meeting follow-up, and reporting that runs on its own.
- **Proof:** n8n Verified Creator · 3 official templates · Bali (GMT+8)
- **CTA:** Book a call → https://calendly.com/wayanphantomme

## Brand / logo

- Local: `/logo-icon.jpg`, `/logo-wordmark.jpg`, `/auto-wayphantomme-logo.png`
- Cloudinary: `ai-automation/logo` → `auto-wayphantomme-logo_ualae9`
- PWA icons: `/icon-192.png`, `/icon-512.png`, `/apple-touch-icon.png`

## Cloudinary folder `ai-automation`

| Subfolder | Use |
|-----------|-----|
| logo | Brand |
| workflows-scenario-zap | Work screenshots |
| certificate | Cert images (PNG preferred; PDFs not featured as thumbnails) |
| Digifest Agentic Orca | Community |
| Digifest Fundamental Vibe Coding | Community |
| stikom-dps | Education (HEIC → `f_jpg` delivery) |
| phantom | Empty at build time |

Mapped in `app/data/assets.ts`.

## Services (no public prices)

Automation Audit · Lead-to-CRM Autopilot · Founder Daily Briefing · Content Engine · AI Assistant on Your Docs · Automation Care

**Out of scope:** Meta Ads management · Power Automate · Shopify from scratch (Lead Ads → CRM OK)

## Featured work (public templates)

1. AI Lead Scoring — https://n8n.io/workflows/20866-score-and-route-gohighlevel-leads-with-gemini-slack-and-mondaycom/
2. Meeting → Monday — https://n8n.io/workflows/20797-create-mondaycom-tasks-from-fireflies-transcripts-with-gemini-and-slack/
3. Daily Founder Briefing — https://n8n.io/workflows/21040-send-daily-executive-briefings-from-mondaycom-gohighlevel-pandadoc-with-gemini/
4. Make lead capture (Airtable/Slack + Data Store)
5. Creator page — https://n8n.io/creators/wayphantomme/

## Contact

- Email: wayanphantomme@gmail.com
- WhatsApp: https://wa.me/6289688072039
- LinkedIn / Upwork / n8n / Instagram / TikTok / YouTube — see `app/data/site.ts`

## Explicit removals

No blockchain, Solana, Ethereum, Web3, Bulldex, Neko Singa, hackathon grants, Superteam crypto sell, Turbin3/Mandala.

## Perlu dicek

- Package prices before publishing dollar ranges
- Make Airtable share URL slug
- Stable Zapier URLs without secret params
- Fresh Zapier certificate share URL
- HubSpot delivery proof before claiming HubSpot builds

## SEO & GEO

- `app/sitemap.ts`, `app/robots.ts`
- JSON-LD: Person, ProfessionalService, FAQPage, Blog, BlogPosting
- `public/llms.txt` for AI crawlers / GEO
- Set `NEXT_PUBLIC_SITE_URL` to the production domain

## Content hubs

- `/work` — portfolio
- `/certificates` — credentials
- `/blog` + `/blog/[slug]` — posts in `app/data/posts.ts`
