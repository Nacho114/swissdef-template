# TODO

## SEO / AI-search visibility

Background: in Aug 2026 Google Search Console flagged pages as "Duplicate
without user-selected canonical" (the `.com` domain mirrored the site).
Fixed by redirecting all `.com` variants to `https://www.swissdefibrillator.ch`
and adding canonical tags to every page. The items below are the remaining
follow-ups from that work plus the AI-search (GEO) audit.

### Needs a human (5–10 min each)

- [ ] **Google Search Console: validate the duplicate-content fix.**
      Open the indexing report (Pages → "Duplicate without user-selected
      canonical") and click **Validate fix**. Google emails the result in
      1–3 weeks. Requires Monica's GSC access.
- [ ] **Submit the sitemap in Search Console.**
      GSC → Sitemaps → add `https://www.swissdefibrillator.ch/sitemap.xml`.
- [ ] **Register with Bing Webmaster Tools** (https://www.bing.com/webmasters).
      ChatGPT's web search is largely powered by Bing's index, so this matters
      for AI visibility. It can import the site + sitemap directly from GSC.

### Bigger projects (worth discussing first)

- [x] **Language routes (`/fr`, `/de`, `/it`).** Done on branch `lang-routes`:
      each language is server-rendered at its own URL with per-language
      canonical + hreflang, `<html lang>`, localized internal links, and a
      sitemap covering all variants. English stays at the unprefixed URLs,
      and browser-language auto-detect on those URLs is unchanged.
      Follow-up once merged: resubmit the sitemap in GSC/Bing so the new
      language URLs get crawled.
- [x] **FAQ page with FAQPage schema.** Live at `/faq` in all four languages
      (footer-linked, in the sitemap). Questions chosen from researched Swiss
      search/AI demand; answers fact-checked against SUVA, Swiss Heart
      Foundation, SRC, Philips specs and the Ticino 821.355 directives.
      Worth having Monica review the wording — especially the legal answer.
- [x] **Schema for training and maintenance pages** (`Course`/`Service`
      JSON-LD plus title/meta description on detail pages).

### Housekeeping

- [x] **Dependabot vulnerabilities: 62 → ~12 remaining.** Applied all
      non-breaking audit fixes, cleaned `aws-stripe` to zero, and migrated
      SvelteKit 1 → 2 (with adapter-netlify 4 + vite 5; removed unused
      adapter-auto). What remains is dev-tooling-only (vite/esbuild dev
      server, Windows-centric) or requires the Svelte 4 → 5 migration
      (theoretical SSR XSS that needs user-generated content the site
      doesn't have). Revisit when doing the Svelte 5 migration.
- [ ] **Svelte 4 → 5 migration** (larger project; would clear the remaining
      svelte/vite/esbuild advisories and unlock current tooling).
- [ ] Keep the root `_redirects` file (deployed by adapter-netlify) as the
      single place for domain redirects.

### Done (Aug 2026)

- [x] Redirect all `swissdefibrillator.com` variants (incl. bare apex) → `.ch`
- [x] Canonical tag on every page via root layout
- [x] `robots.txt` (was 404) with sitemap reference
- [x] `sitemap.xml` endpoint generated from product/training/maintenance data
- [x] Homepage JSON-LD: fixed stale `.com` URLs/email, wrong product links and
      prices; upgraded `Organization` → `LocalBusiness`
- [x] Product pages: `<title>`, meta description, `Product` JSON-LD
- [x] `noindex` on cart/checkout/confirmation pages

## Website improvements

### Website and search pull request

- [x] Show training, maintenance and shop actions near the top of the mobile homepage.
- [x] Improve mobile menu accessibility and remove unused image preloads.
- [x] Render product details and policies in the initial HTML.
- [x] Link the training pages to the Swiss Resuscitation Council directory.
- [x] Compare maintenance plans with annual prices and pass the choice to the enquiry.
- [x] Show AED prices and compatible parts in the shop, and remove unverified availability from product markup.
- [x] Put essential contact fields first and keep quote details optional.

### Checkout and measurement

- [x] Show a visible, retryable checkout error and keep the selected language on return.
- [x] Implement server-owned Stripe pricing and shipping using the storefront catalog.
- [x] Configure the Netlify checkout secret and verify a sandbox payment. Confirm the cutover (live since Dec 1, 2026).
- [ ] Retire the legacy checkout. See "Security and cleanup review (Dec 2026)" below.
- [ ] Review the current analytics setup and measure successful enquiries by service, paid maintenance orders and paid product purchases.

### Business follow-ups

- [ ] Confirm maintenance inclusions, cabinet supplements and VAT treatment against the live payment links.
- [ ] Ask SRC to update the company directory entry to the .ch domain.
- [ ] Collect one customer-approved training case study.
- [ ] Have the appropriate reviewer approve and date FAQ claims, with links to official Swiss guidance and model-specific manuals.
- [ ] Verify Search Console, Bing Webmaster Tools and Google Business Profile using the owner's access. Check AI search referrals and citations against actual enquiries.

## Security and cleanup review (Dec 2026)

Done on Dec 1, 2026: checkout prices are now calculated on the server
(Netlify Function), the old AWS checkout is throttled, the security headers
are live, `npm run dev` works again, and Stripe shows readable product names.

### Needs a human

- [ ] **Delete the legacy checkout (after Dec 3, 2026, if nothing broke).**
      - Stripe → Developers → API keys: if the full-access "Secret key"
        (`sk_live_…JDx5`) still shows "Last used: Dec 1", delete it. If the
        date moved, something else uses it, so find that first.
      - AWS ("onsen" account, region Europe (Stockholm)) → Lambda: delete
        `swissdef-stripe-checkout` and `swissdef-stripe-checkout-test`, then
        check Billing and close the account if nothing else runs there.
      - Then remove `aws-stripe/` from the repo (including the committed
        1.8 MB `function.zip`) and the AWS lines from README.md.
- [ ] **EmailJS: restrict the public key** to `https://www.swissdefibrillator.ch`
      and `https://swissdefibrillator.ch` (EmailJS dashboard → Account →
      Security). Add reCAPTCHA only if spam starts.
- [ ] **Turn on two-factor sign-in and review who has access** on GitHub,
      Netlify, Stripe, Google Tag Manager/Analytics and EmailJS. Remove
      anyone who no longer needs access.

### Important

- [ ] **Make the cookie banner actually control analytics.** Google Tag
      Manager (GA4 and Google Ads) loads in `src/app.html` before the visitor
      chooses, and the banner (`static/cookieconsent-config.js`) only has
      "necessary" and "functionality" categories, so "Reject All" changes
      nothing. Fix: add an "analytics" category, set Google Consent Mode
      defaults to "denied" before GTM loads, and update consent from the
      banner's callbacks. Needed for EU visitors (GDPR); also expected under
      the Swiss revised FADP when the banner offers a choice.
      Also: the banner follows the browser language, not the page language
      (English banner on `/fr` for an English browser).
- [x] **Upgrade the Netlify Node.js version from 18 to 22.** Done in #36. The site's
      server function runs on `nodejs18.x`, which no longer gets security
      updates. Set `NODE_VERSION = "22"` under `[build.environment]` in
      `netlify.toml` and check the deploy preview.
- [x] **Apply the non-breaking dependency fixes (`npm audit fix`).** Done in #36 (18 → 12 advisories, none critical). As of
      Dec 1, 2026 these include `@sveltejs/kit`, `devalue` and `cookie`,
      which are used at runtime. Run check and build, then compare a deploy
      preview with the live site.
- [x] **Self-host the cookie consent library.** Done in #36 (`static/vendor/cookieconsent-3.0.0/`). It loads from
      `cdn.jsdelivr.net/gh/orestbida/cookieconsent@3.0.0` with no integrity
      check, so a compromised CDN copy would run on every page. Copy the two
      files into `static/` or install the npm package.

### Cleanup

- [ ] **Escape JSON-LD output.** The five `{@html}` `<script type="application/ld+json">`
      blocks use `JSON.stringify` without escaping `<`. All data is our own
      today, but a shared helper that replaces `<` with `<` removes the
      risk and the lint warning.
- [ ] **Delete merged remote branches** (`codex/*`, `dev`, `feat/static-build`,
      `lang-routes`, `style-consolidation`, `template`) after checking that
      none holds unmerged work, and remove the old local worktrees.
- [ ] **Ignore local tool folders:** add `.claude/` to `.gitignore`.
- [ ] **Fix the npm warning** "Unknown project config resolution-mode" by
      removing `resolution-mode=highest` from `.npmrc` (npm ignores it).
- [ ] **Translate the "VAT" label in the cart** (it shows in English on
      FR/DE/IT pages).
- [ ] **Optional: limit how often checkout can be started** (per IP) to make
      stolen-card testing harder. Stripe Radar already screens payments.
- [ ] **Optional: stricter HTTPS (HSTS `includeSubDomains`/`preload`)**,
      once every subdomain is confirmed to be HTTPS-only.
- [ ] **Later: Svelte 4 → 5 migration** (see Housekeeping). It would clear
      the remaining build-tool advisories (vite, esbuild, svelte-markdown).
