# Portfolio Audit

**Who this site is for:** Pouya Bakhshi, Front-End Developer (~4 yrs), targeting recruiters/hiring managers and potentially freelance clients. Specialty: React/Next.js/TypeScript enterprise apps (blockchain custody, GIS, GRC/compliance dashboards).

**Stack:** React 19 + TypeScript + Vite 8 + Tailwind CSS 4 + Framer Motion + React Router 7 + React Hook Form/Zod. Clean, modern, well-typed codebase. Build succeeds with no errors (`npm run build`, 544ms, reasonable chunk sizes).

---

## 🔴 High Impact

1. **Contact form silently drops every message.** `ContactForm.tsx` `onSubmit` just does `await new Promise(resolve => setTimeout(resolve, 1000))` and shows a success screen — it never calls `sendTelegramMessage` from `lib/telegram.ts`, which exists but is imported nowhere. Anyone who "contacts" you gets a cheerful success message and you never see it.
   *Fix:* wire `onSubmit` to call `sendTelegramMessage(data)`, handle the failure case in the UI, and verify `VITE_TELEGRAM_BOT_TOKEN`/`VITE_TELEGRAM_CHAT_ID` are set in your deployed environment (GitHub Pages env vars at build time).

2. **"Download Resume" button links to a file that doesn't exist.** `RESUME_URL = '/resume.pdf'` in `constants/index.ts`, but there is no `resume.pdf` in `public/`. This is the single most important CTA on the hero and it 404s.
   *Fix:* add an actual `public/resume.pdf`, or hide the button until one exists.

3. **Projects have no links and no visuals** — the most important section for hiring has zero evidence. `Project` type has no `liveUrl`/`repoUrl`/`image` field, so every card is text-only with no proof of work. Recruiters skim projects fastest when they can click through or see a screenshot.
   *Fix:* for proprietary/enterprise work, add a "Confidential / NDA" badge instead of a link, but still add: a representative screenshot/mockup (redacted if needed), and ideally 1 concrete outcome metric per project. Where possible (e.g. `KandaIdea Corporate Website`), add a live link. Consider adding 1–2 personal/open-source projects with real public repo links — right now there isn't a single clickable proof-of-work link anywhere on the site except social profiles.

4. **Domain/canonical URL is inconsistent across the codebase**, which breaks SEO and social previews:
   - `package.json` → `homepage: "https://pouyabakhshi.ir"`
   - `src/constants/index.ts` → `SITE_URL = 'https://pouyabakhshi.dev'`
   - `index.html` → `<link rel="canonical" href="https://pouyabakhshi.dev">`
   *Fix:* pick one real domain and make it consistent everywhere (constants, index.html, JSON-LD, package.json `homepage`).

5. **Default OG/Twitter share image doesn't exist.** `SEO.tsx` defaults `image` to `/og-image.png`, but `public/` has no such file. Every shared link (LinkedIn, Twitter, Slack) will render a broken image or none at all.
   *Fix:* generate a 1200×630 OG image (name, title, maybe the gradient brand look) and add it to `public/`.

6. **No per-project results/metrics.** Descriptions explain *what* each project is but not the measurable impact (users served, performance gains, scale). The two strongest numbers that exist (`GIS dashboard processing 100K+ data points`, `Reduced development time by 30%`) are buried in the Experience timeline instead of attached to their actual projects.
   *Fix:* pull concrete metrics into the relevant `Project` entries (add a `results` field) — this is what makes a portfolio persuasive versus generic.

---

## 🟡 Medium

7. **Visual identity is a very common "purple gradient + glass blob + floating avatar" AI-portfolio template look.** It's well executed (consistent purple accent, good spacing, clean dark theme) but doesn't visually differentiate you from thousands of similar sites built the same way. Consider a more distinct signature: a unique typographic treatment, a less generic hero layout, or a secondary accent that reflects your actual domain experience (GIS/blockchain/enterprise).

8. **Duplicated icon code.** GitHub/LinkedIn SVGs are hand-copied in both `SocialLinks.tsx` and `Contact.tsx` (identical paths, two separate inline components). `public/icons.svg` also exists but isn't used for either.
   *Fix:* extract one shared icon set (or use `public/icons.svg` via `<use>`) and import it in both places.

9. **`font-mono` (JetBrains Mono) is defined in the design system but never used anywhere** in the actual UI — dead design token. Either put it to use (e.g. tech-stack badges, a small "code" accent in Hero) or remove it to keep the loaded font weights lean.

10. **README documents `npm run lint`, but `package.json` has no `lint` script** even though `eslint.config.js` exists and ESLint is a dependency. Minor but makes the documented workflow break immediately for a contributor.
    *Fix:* add `"lint": "eslint ."` to scripts.

11. **`certifications` field is typed and present in data model but always empty (`certifications: []`)**, and no component renders it. Either add real certifications or remove the unused field/type to reduce dead surface area.

12. **Icons used as pure decoration (Lucide icons inside buttons/badges) aren't marked `aria-hidden`**, so screen readers may announce icon elements with no accessible name (e.g. the `Sparkles` and `SendHorizonal` icons in Hero/Contact, decorative emoji in Skills/Philosophy/CurrentlyExploring).
    *Fix:* add `aria-hidden="true"` to purely decorative icons/emoji.

13. **No `robots.txt` or `sitemap.xml`** in `public/`. Single-page sites don't strictly need a sitemap, but a `robots.txt` is a 2-minute win for crawlability/trust.

14. **JSON-LD only declares `Person`** — fine, but could also add a minimal `WebSite` node, and the `image` passed into it is the (currently missing) `/og-image.png` placeholder rather than the real `profile.jpg`.

---

## 🟢 Nice-to-have

15. Mouse-tracking parallax blob in Hero is a nice touch but is the kind of "wow" effect that's extremely common in template portfolios now — fine to keep, but not a differentiator. Consider something more personal in its place eventually (e.g. a subtle animated representation of your actual stack/skills).

16. `strengthIcons` / `techIcons` / `exploringIcons` are plain emoji keyed by array index (`strengthIcons[index]`) rather than by the item itself — fragile if the data array order ever changes (icon/label mismatch with no type safety). Low risk today since lists are short and static, but worth switching to a keyed map like `techIcons`.

17. The `Badge`/`Card`/`Button` UI primitives are clean and reusable — good foundation if you want to extend the design system later (e.g. a dedicated "case study" project layout).

18. Footer "Built with ♥" is a nice personal touch — could optionally add "and a lot of coffee" / tech-stack mention, purely a style choice.

---

## Summary & Proposed Plan

The engineering is solid — typed data model, lazy-loaded sections, dark mode, accessible focus states, respects `prefers-reduced-motion`, clean component structure, small bundle. The gaps are almost entirely about **proof and reachability**, not code quality:

- Contact form doesn't work (🔴 #1) — fix immediately, this is a plain bug.
- Resume link is broken (🔴 #2) — fix immediately, this is a plain bug.
- Projects section has no links, screenshots, or outcome metrics (🔴 #3, #6) — the biggest "will this get me hired" gap.
- SEO/sharing metadata has broken/inconsistent URLs (🔴 #4, #5).

I'll fix #1, #2, and the lint script (#10) right away since they're unambiguous bugs. For the domain (#4) I need to know your actual intended domain (.ir or .dev or something else) before touching canonical URLs. For projects (#3, #6) and the visual refresh (#7), I'll wait for your go-ahead since those involve either content only you can provide (screenshots, real metrics, confidentiality constraints) or a design decision on how far to push the visual differentiation.

**Questions for you before I proceed with Step 4:**
1. What's the real production domain — `.ir`, `.dev`, or something else?
2. For each enterprise project, can you share: a screenshot/mockup (redacted if needed), and one real outcome metric?
3. Do you have any public/open-source projects with repos I should feature for "proof of code" links?
4. Do you have a resume PDF ready to drop in, or should I leave a placeholder and note it as a TODO?
