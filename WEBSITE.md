# Wayan Phantom — Website Source of Truth

Compiled for the AI Automation landing / company profile (PWA). Do not invent metrics.

## Positioning

- **Role:** AI Automation Specialist for founders
- **Headline:** AI Automation Specialist for founders.
- **Subhead:** I cut manual work with n8n, Make, Zapier and AI agents — lead intake, meeting follow-up, and reporting that runs on its own.
- **Proof:** n8n Verified Creator · 8 official templates · Bali (GMT+8)
- **CTA:** Book a call → https://calendly.com/wayanphantomme

## Brand / logo

- Navbar: text-only wordmark, **Wayan Phantom** (Plus Jakarta Sans 700, tracking `-0.025em`, `#111111`). No icon beside the name.
- Badge: `#111111` rounded square (25% corner radius) with a bold white **WP**. Used in the footer, the Open Graph / Twitter image, the favicon, and the PWA icons.
- Favicon: `/icon.svg`, `/favicon.ico` (16×16 and 32×32)
- PWA icons: `/icon-192.png` and `/icon-512.png` (`purpose: any`), `/icon-192-maskable.png` and `/icon-512-maskable.png` (`purpose: maskable`, full-bleed `#111111`, **WP** inside the safe zone), `/apple-touch-icon.png` (180×180, solid `#111111`)
- Legacy files still on disk: `/logo-icon.jpg`, `/logo-wordmark.jpg`, `/auto-wayphantomme-logo.png`
- Cloudinary: `ai-automation/logo` → `auto-wayphantomme-logo_ualae9`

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

8 official n8n templates, plus Make scenarios and Zapier case studies on the site.

1. Score and route GoHighLevel leads with Gemini, Slack, and Monday.com — https://n8n.io/workflows/20866-score-and-route-gohighlevel-leads-with-gemini-slack-and-mondaycom/
2. Create Monday.com tasks from Fireflies transcripts with Gemini and Slack — https://n8n.io/workflows/20797-create-mondaycom-tasks-from-fireflies-transcripts-with-gemini-and-slack/
3. Send daily executive briefings from Monday.com, GoHighLevel, PandaDoc with Gemini — https://n8n.io/workflows/21040-send-daily-executive-briefings-from-mondaycom-gohighlevel-pandadoc-with-gemini/
4. Monitor WhatsApp sales SLAs and escalate chats with Gemini and Postgres — https://n8n.io/workflows/24534-monitor-whatsapp-sales-slas-and-escalate-chats-with-gemini-and-postgres/
5. Verify WhatsApp payment receipts with Gemini and Google Sheets — https://n8n.io/workflows/24752-verify-whatsapp-payment-receipts-with-gemini-and-google-sheets/
6. Audit freight carrier invoices against rate cards with Gemini and Google Sheets — https://n8n.io/workflows/24772-audit-freight-carrier-invoices-against-rate-cards-with-gemini-and-google-sheets/
7. Flag junk Meta lead ad submissions with Gemini, Google Sheets and WhatsApp — https://n8n.io/workflows/24773-flag-junk-meta-lead-ad-submissions-with-gemini-google-sheets-and-whatsapp/
8. Grade device trade-ins and approve buyback offers with Gemini, Postgres and Slack — https://n8n.io/workflows/24952-grade-device-trade-ins-and-approve-buyback-offers-with-gemini-postgres-and-slack/
9. Make lead capture (Airtable/Slack + Data Store)
10. Creator page — https://n8n.io/creators/wayphantomme/

## Contact

- Email: wayanphantomme@gmail.com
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
- Keyword landing pages: `/ai-automation-bali`, `/ai-developer-bali`, `/n8n-consultant`. Copy lives in `app/data/seo-landings.ts`, layout in `app/components/SeoLandingPage.tsx`. Linked from the footer only. Keep Meta, WhatsApp, em dashes, and en dashes off these pages.
- Set `NEXT_PUBLIC_SITE_URL` to the production domain

## Content hubs

Home is a short overview, in this order: hero, services, three featured public workflows, the latest note, a short speaking/community strip, contact. The work section links to all 8 official n8n templates. Each of those sections links to its page.

- `/` — overview
- `/services` — full service list, how he works, out of scope, tools
- `/work` — portfolio list, 12 items per page, filterable by category, platform, and tag
- `/work/[slug]` — one workflow: problem, explanation, screenshot, and a public link only when the URL is a safe n8n or Make address. Zapier templates are case studies on this site, with no outbound share link.
- `/about` — bio, proof, experience, stack, certificate summary, education, full community gallery, FAQ
- `/certificates` — credentials
- `/blog` + `/blog/[slug]` — posts in `app/data/posts.ts`
- Speaking post: Build Next AI Workflows with MCP, Saturday 19 December 2026, 11:00–13:00 WITA, Sembari Coworking & Coliving, Ubud. Presented by Learnly Society with the Miro Community and n8n. RSVP: https://luma.com/0q10civ3
- Speaking recap: INFINITY 2026, 25 October 2026, Aula ITB STIKOM Bali, Renon, Denpasar. Source: https://www.stikom-bali.ac.id/id/future-in-harmony-infinity-2026-hubungkan-inovasi-digital-kemanusiaan-dan-keberlanjutan/

## Design tokens

Match `app/globals.css`. Do not reintroduce the beige border `#DDDCD6`, the gray card fill `#F7F7F5`, or a second typeface. New categories are added only in `app/data/taxonomy.ts`.

| Token | Value |
|-------|-------|
| Page | `#FFFFFF` |
| Text | `#1D1D1F` |
| Muted | `#515154` |
| Subtle | `#6E6E73` |
| Border | `#E5E5E5` |
| Link accent | `#0F766E` on a light background only |
| Type | Plus Jakarta Sans only |
| Content width | 1120px inside a centered container |
| Gutter | 24px, 32px from 768px, 40px from 1100px |
| Card radius | 16px |

Blog categories: Speaking, Guides. Work categories: Leads & CRM, Meetings & tasks, Reporting & logs, Forms & follow-up. Filters are links (`?category=`, `?tag=`, and on work `?platform=`). Do not add a category in a post or workflow without adding it in `taxonomy.ts`.

## Mobile layout

Below 768px the home page is a shorter column: hero, services, work, the recent talk with community photos, blog, tools, FAQ, then contact. A compact Book a call pill floats above the bottom safe area. It hides when the hero Book a call button, the contact block, or the footer call-to-action is on screen, when the menu is open, and when the chat window is open. At 768px and wider the page is unchanged, and that pill is not shown.

## Blog covers

Until a real event photo exists, blog cards, the post hero, and the Open Graph / Twitter image are a plain title cover: a light background (`#f5f5f7`, or `#f3f0ea` for Speaking), the post title in `#1d1d1f`, and for events a small line with the date and venue already stored on the post. There is no portrait photo on these covers.

To swap in a real photo later, set `cover` on that post in `app/data/posts.ts` to a Cloudinary URL with a width limit and `f_auto,q_auto`. That photo replaces the title cover on the card, the hero, and the social image. Leave `cover` unset to keep the text cover. Do not invent a venue, date, or caption that is not already on the post.
