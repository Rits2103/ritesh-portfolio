# Ritesh Shevare: Portfolio

Personal portfolio for Ritesh Shevare, AI Engineer (GenAI & Agentic AI) and Full Stack Developer.
Built with **Next.js (App Router) + TypeScript, Tailwind CSS v4 and Framer Motion**, and ready to deploy on Vercel.

Features: dark/light theme, Recruiter Mode (30-second summary), command palette (Ctrl/Cmd + K), interactive skill map,
SmartPrep AI case study with an architecture diagram, a "Try a sample" question generator, and **Ask Ritesh**, an AI chat
grounded only on the content in `data/profile.ts`.

---

## 1. Run it locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local      # then add your API key (see section 3)
npm run dev                     # http://localhost:3000
```

Other scripts:

| Command | What it does |
|---|---|
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

The site works without an API key: the chat shows a friendly "email me" message, and "Try a sample" uses built-in sample questions.

---

## 2. Edit content and links: `data/profile.ts`

**All text and links live in one file: [`data/profile.ts`](data/profile.ts).** You never need to edit a component to change copy.

- **Links:** `profile.links` (GitHub, LinkedIn, email, resume path).
- **Any URL can be `null`.** Its button disappears everywhere. The site never shows a dead or placeholder link.
- **Resume PDF:** replace `public/Ritesh_Shevare_Resume.pdf` (keep the name, or update `links.resume`).
- **Photo:** replace `public/images/ritesh.jpg` (square works best; `next/image` optimises it automatically).
- **Contact form:** create a free form at [formspree.io](https://formspree.io), then paste the form ID (the part after `/f/`)
  into `profile.contact.formspreeId`. While it's `null`, the form opens the visitor's email app with the message pre-filled.
- **The AI chat reads this same file**, so whatever you add or change here is what "Ask Ritesh" knows. Keep it factual.

Types for the file are in [`data/types.ts`](data/types.ts); TypeScript will tell you if a field is missing.

---

## 3. Environment variables (the API key)

The chat and the sample generator call the **Google Gemini API** (official `@google/genai` SDK) **from the server only** (`app/api/*`).
The key is never sent to the browser: `lib/ai/client.ts` is marked `server-only`, so the build fails if client code ever imports it.

Create `.env.local` (it is gitignored) from `.env.example`:

```bash
GEMINI_API_KEY=your_key_here        # required for live AI answers
GEMINI_MODEL=                       # optional, default: gemini-3.5-flash-lite
GEMINI_FALLBACK_MODEL=              # optional, used if the main model is overloaded (default: gemini-3.1-flash-lite)
NEXT_PUBLIC_SITE_URL=               # optional, your custom domain once you have one
```

Get a free key at [Google AI Studio](https://aistudio.google.com/apikey) → **Create API key**.

**Model:** the default `gemini-3.5-flash-lite` is a stable model on the Gemini API **free tier** and Google's fastest,
lowest-cost 3.5 model, a good fit for short answers. To try another model, set `GEMINI_MODEL` (for example `gemini-3.8-flash`);
check the current list at [aistudio.google.com/docs/models](https://aistudio.google.com/docs/models).
Free-tier limits per project are shown in AI Studio. On the free tier, Google may use prompts and responses to improve its products.

### Abuse protection
- Rate limits per IP: chat 8/min and 60/day; sample generator 5/min and 30/day (`lib/rateLimit.ts`).
- Input caps: 1,000 characters per message, the last 12 messages kept; role names capped at 60 characters.
- The limiter is in memory, so on Vercel it is per server instance. For strict global limits, swap it for
  [Upstash Ratelimit](https://github.com/upstash/ratelimit-js) (free tier) inside `createRateLimiter`.
- If you move to a paid Gemini tier, set a budget alert in Google Cloud / AI Studio.

---

## 4. Deploy to Vercel

1. Push this folder to a GitHub repository (`.env.local` is ignored, so it won't be committed).
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo. The framework is detected as Next.js; keep the defaults.
3. Under **Settings → Environment Variables**, add `GEMINI_API_KEY` (and optionally `GEMINI_MODEL`).
4. Deploy. The sitemap, robots.txt, canonical URL and Open Graph tags automatically use your `*.vercel.app` production URL.
   If you add a custom domain later, set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` and redeploy.

---

## 5. Adding the real SmartPrep AI project later

1. In `data/profile.ts` → `flagship`, set `liveUrl` and/or `repoUrl`. The "Open the app" and "Source code" buttons appear automatically.
2. **Replace the sample demo with the real app**, choosing one option:
   - **Link** (simplest): setting `liveUrl` is enough; remove `<SampleDemo />` from `components/projects/Projects.tsx` if you no longer want it.
   - **Embed:** replace `<SampleDemo />` with an `<iframe src={profile.flagship.liveUrl} title="SmartPrep AI" loading="lazy" />`
     (the app must allow being framed, i.e. no `X-Frame-Options: DENY`).
3. **Update the chat's knowledge:** it's generated from `profile.ts`, so updating `flagship` (links, approach, pipeline) is all it needs.
   Only add facts that are true. The chat is instructed to never claim more than the file says.
4. Update the `sampleDemo` copy in `profile.ts` if you keep the demo.

---

## Project structure

```
app/
  layout.tsx            fonts, metadata/SEO, theme script, JSON-LD
  page.tsx              assembles the sections
  api/chat/route.ts     Ask Ritesh (streaming, rate limited, grounded)
  api/sample/route.ts   Try a sample (structured JSON output + fallback)
  opengraph-image.tsx   generated social preview image
  sitemap.ts, robots.ts, icon.svg
components/
  layout/   Navbar, Footer, ThemeToggle, CommandPalette, MotionProvider
  hero/ about/ skills/ projects/ experience/ chat/ education/ contact/ recruiter/
  ui/       SmartLink (null-safe links), Modal, Reveal, Section, Icons, styles
data/
  profile.ts            ← ALL content and links
  types.ts
lib/
  ai/client.ts          server-only Gemini client (@google/genai)
  ai/systemPrompt.ts    grounded system prompt built from profile.ts
  ai/sampleFallback.ts  built-in sample questions
  rateLimit.ts, site.ts, events.ts
.claude/agents/         the subagent definitions used to build this site
```

## Accessibility and performance notes
- Semantic landmarks, a skip link, visible focus rings, and AA contrast in both themes.
- Dialogs (Recruiter Mode, command palette, chat) use native `<dialog>`, which gives a focus trap and Escape to close.
- All animation respects `prefers-reduced-motion` (Framer Motion `MotionConfig reducedMotion="user"` plus a CSS fallback).
- Fonts are self-hosted via `next/font`; the photo is served as AVIF/WebP via `next/image`; the page is statically prerendered.
