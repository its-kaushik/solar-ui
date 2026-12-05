# Raytrix Energy — SEO & AI-Visibility Plan

**Created:** 5 December 2026 · **Status:** Planning (nothing built yet)
**Companion to:** `ACTION-PLAN.md` (conversion/trust backlog) · `AUDIT.md` (July 2026 audit)

---

## 1. Goals

1. **Rank on Google and get calls** for "solar installation / installer / subsidy" searches. Priority areas are South Delhi (GK, Chhatarpur farms), Gurgaon (DLF Phase 1) and Faridabad sectors. Secondary is the rest of Delhi and Haryana within reach of Sangam Vihar (Najafgarh, Palwal, etc.).
2. **Get recommended by ChatGPT, Gemini and Perplexity** as a good local installer.

### How each goal is actually won

| Channel | What decides it |
|---|---|
| "Solar installer near me / in GK" → calls | **Google Maps 3-pack**, driven by Google Business Profile (GBP): category, proximity, reviews and how recent they are, photos, posts. The website supports this by showing relevance. |
| "Solar installation in South Delhi", "5kW price Delhi" | **Organic results**: location and service pages with real local proof. |
| "PM Surya Ghar subsidy Delhi" | Dominated by government sites and big brands. We win the **long-tail questions**, and those pages also feed the LLMs. |
| ChatGPT | Uses **Bing's index** plus third-party mentions (directories, Reddit, Quora, YouTube, news). |
| Gemini | Uses **Google's index plus Maps/GBP data**. |

### Baseline (5 Dec 2026)

Sources: our own review plus the GPT review (`Raytrix_Local_SEO_Audit_and_Action_Plan.docx`).

- **Branded searches do return our site** (homepage, Contact, Our Work, Faridabad), per the GPT review. *Correction:* our earlier "no results" finding came from a US-only search tool and overstated the problem. What does hold: we have almost no **third-party** mentions, and none of the generic test searches surfaced a Raytrix page.
- **Both Google Business Profiles already exist** (Sangam Vihar and Faridabad), both rated 5.0. Raytrix **does appear in Maps for "hybrid solar installer in Faridabad"**.
- Competitors in Maps: Faridabad: Jetsor, Loom Solar, Dee Aar. South Delhi: Saweri Urja, GeoPower India, Sakshine Solar. Worth studying: Verde Solaire's Delhi 3 kW pricing page, Ricans Solar (Faridabad, names its projects), Vunshika Solar (hybrid page).
- Mobile Lighthouse (single run): Home 95, Faridabad 89, Contact 83 (380 ms blocking time). LCP about 1.2 s, no layout shift. Speed is not a problem.
- AI crawlers can reach the site: GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot and Googlebot all get 200 responses.
- Competitors already appearing for our targets: SolarSquare (Delhi/Gurugram city pages), Bridgeway Power (a dedicated DLF Phase 1 page and founder-reviewed blog posts), IndiaMART listings.

---

## 2. Source of truth: facts we state everywhere

LLMs and Google trust facts that are **consistent across the site and the web**. Every page, schema block, GBP listing and directory entry must match this list exactly.

**One-line entity statement** (reuse word for word on the About page, GBP description, directories and social bios):

> Raytrix Energy (OPC) Private Limited is a rooftop solar EPC company founded by Mayank Kaushik, based in Sangam Vihar, South Delhi, with a branch office in Sector 37, Faridabad. It is an empanelled PM Surya Ghar Muft Bijli Yojana vendor for Delhi and Haryana, installing on-grid, hybrid and pergola solar systems for homes, farmhouses and businesses, with full subsidy and net-metering paperwork and 5 years of free maintenance.

| Fact | Value |
|---|---|
| Legal name | Raytrix Energy (OPC) Private Limited. Always write "Raytrix **Energy**", never "Raytrix" alone, because a German camera company shares the name. |
| Founder / Director | Mayank Kaushik, B.Tech in Computer Science, Manav Rachna International Institute of Research and Studies (MRIIRS), Faridabad. **Personally oversees every installation.** |
| Registered office (legal) | A-85/A, Sangam Vihar, Deoli, New Delhi – 110062. Keep this exact wording wherever the *registered* address is required (footer legal line, About credentials), labelled "Registered office". |
| Delhi visitor address | **Decided: use the GBP version, A-85, Block B, Devli, Sangam Vihar, New Delhi – 110080.** Copy it character for character from the live GBP listing, and use it identically on Contact, the footer, schema and every directory. The registered-office address (110062) stays only where it is labelled "Registered office". |
| Branch office | A-140, Ground Floor, Ashoka Enclave - 2, Sector 37, Faridabad, Haryana – 121003. GBP writes "Ashoka Enclave **Part II**"; align the wording so both say the same thing. |
| Empanelment | PM Surya Ghar vendor for **all of Delhi and Haryana**. No separate vendor ID is issued. |
| DISCOMs covered | **Delhi:** BSES Rajdhani (South & West), BSES Yamuna (East & Central), Tata Power-DDL / TPDDL (North & North-West), NDMC (Lutyens' Delhi) · **Haryana:** DHBVN (south: Gurugram, Faridabad, Palwal), UHBVN (north). **Always name the DISCOMs individually; never write just "all DISCOMs".** |
| CIN / GSTIN | U35105DL2026OPC465236 / 07AAPCR7379M1ZB |
| Subsidy credit time | **About 45 days from commissioning / net metering.** Use this everywhere. (Customer reviews saying "within a month" fit alongside it.) |
| Callback promise | **Within 30 minutes, 9 AM–10 PM, all 7 days.** Enquiries outside hours: "by 9:30 AM next morning". Only promise this while it is reliably met; it is the strongest conversion line we have. |
| GBP: Delhi (Sangam Vihar) | Share: `https://share.google/tZwSrmjG9nsw91h3G` · Maps: `https://maps.app.goo.gl/Nbu4abNBQ3mddBH78` · Google ID `/g/11z426hfr7` · stable link `https://maps.google.com/?cid=11913042485931898874` · pin 28.5056478, 77.2420308. This is the listing with the 25 reviews (the site's review link already points here). |
| GBP: Faridabad (Sector 37) | Share: `https://share.google/XMLBEYzGAjHFK9F46` · Maps: `https://maps.app.goo.gl/PKHJf44HyRTY6gNL7` · Google ID `/g/11p24ynzpp` · stable link `https://maps.google.com/?cid=5038650744609718044` · pin 28.4758237, 77.3139174 |
| Subsidy facts (confirmed by Mayank from real cases) | **Delhi:** central up to ₹78,000 + Delhi state up to ₹78,000 = **up to ₹1,56,000 for a 3 kW+ system**, including homes using **more than 400 units/month** (the 400-unit rule only applies to the separate zero-upfront scheme). No extra subsidy above 3 kW. **Haryana:** central up to ₹78,000; an extra **₹50,000 only for BPL households using under 2,400 units/year**, so in practice "central only" for our target customers. |
| Office hours | **9 AM – 10 PM, all 7 days, both offices.** Schema: `Mo-Su 09:00-22:00`. Use "Open 7 days, till 10 PM" in CTAs; most competitors close at 6–7 PM. |
| Install count | **Not published.** We show real projects instead of a number. |

---

## 3. Proof inventory: what backs our claims

### A. Photographed projects → full case studies

| # | Project | Location | DISCOM | Notes |
|---|---|---|---|---|
| 1 | **10 kW on-grid solar pergola** | DLF Phase 1, Gurugram | DHBVN | Flagship premium project. Anchors the Gurgaon/DLF page and the solar pergola service page. |
| 2 | **3 × 5 kW on-grid (15 kW total)** on one roof, 3 separate electricity connections, **each connection received its own subsidy** | Jharoda Kalan, near Najafgarh, Delhi | BSES Rajdhani | Joint-family / multi-meter story: one roof, three meters, three subsidies. Anchors the West Delhi / Najafgarh page. |
| 3 | **3 kW on-grid**, customer Navratan | Sangam Vihar, South Delhi | BSES Rajdhani | Home turf. **Not** the "Krishan K." review; that is a separate Sangam Vihar 3 kW install. If Navratan hasn't left a Google review, ask for one. |

The customers have agreed to be named by area.

**Photo intake:** raw photos go in a temporary folder in the repo, **added to `.gitignore`** so multi-MB originals are never committed. Use one subfolder per project, each with a `notes.txt` listing panel/inverter brand, install date, commissioning date, subsidy credited date, bill before/after if available, and a customer quote. At build time each photo is resized and converted to WebP (under 150 KB), **its EXIF/GPS data is stripped** (phone photos record the exact location of the customer's home), it's saved to `public/images/projects/<slug>/`, and it gets descriptive alt text that names the area (e.g. "10 kW solar pergola on a DLF Phase 1 rooftop, Gurugram").

**Each case study includes:**
- Photos (wide shot, panel close-up, structure, inverter, net meter)
- Specs: kW, panel and inverter brand, structure type
- Timeline: survey → install → net meter → subsidy
- Subsidy received
- Bill before and after, if the customer shares it
- A customer quote, linked to their Google review where one exists

### B. Review-backed projects → "Project list" entries (text only, linked to the Google review)

| Install | Location | Supports |
|---|---|---|
| 3 kW | Sangam Vihar | South Delhi |
| 4 kW | South Extension | South Delhi |
| 5 kW | Nirvana Country, Gurgaon | Gurgaon |
| **6 kW farmhouse** | **Dera Mandi** (Chhatarpur–Asola farmhouse belt) | **Chhatarpur / farmhouses** |
| Adani panels | Saket | South Delhi |

### C. Ongoing photo collection (process, not code)

Every free maintenance visit (3 per year per customer) includes: **with the customer's permission, take 4–5 photos** (wide, close-up, inverter, net meter). Each set turns into a project-list entry with a photo, a GBP photo post and evidence for the matching location page.

### D. To remove

The 4 generic projects in `src/data/projects.ts` (GK 3 kW, Saket 5 kW, Nehru Place 10 kW, Faridabad 2 kW) and their placeholder images. They are not real projects.

---

## 4. Founder as the public face

**Decision:** yes, Mayank is the face of the company. For a young company, a named and reachable founder is the strongest trust signal for both Google (who stands behind the business) and LLMs (is this a real business).

**Guidelines**
- **Don't mention age, and don't hide it.** Lead with the hands-on approach and the story.
- **No LinkedIn link** (founder's choice). Credibility comes from the About page, case studies, bylines and GBP instead.
- **"Personally oversees every installation" is confirmed true.** Keep it and make it prominent (About, case studies, GBP). It's the strongest trust point.
- **State the degree plainly:** "B.Tech in Computer Science, MRIIRS Faridabad". Don't imply an electrical background; hands-on supervision of every install is the technical-trust answer. Optional, if true: mention that he built the site's solar savings calculator himself.
- **Team:** no individual names. Describe it as "our in-house installation team, supervised by Mayank on every job".
- **Photo:** source is `iCloud Drive/pmsurya/mayank.jpeg` (1086×1448, conference stage). **Crop it to head and shoulders** so the backdrop logo and slides aren't visible (avoids linking to the day job). Use it on About and blog bylines. **To get:** a photo of Mayank on a rooftop next to installed panels, for GBP and case studies.

**Founder story** (founder's own words; use on the About page, lightly edited at most):

> I started Raytrix Energy because I wanted to put my education to practical use and help families make an informed decision about rooftop solar. It's a big investment, and I believe a homeowner deserves to understand what they're paying for, how much they can realistically expect to save, and who they can call if they need help later.
>
> For me, that starts with sitting down with the family, looking at their electricity bills, and walking the roof with them. If a water tank casts shade where we're planning to put the panels, I want to show them what that means. If a smaller system makes better financial sense for them, I want to explain the numbers and recommend it.
>
> That's the kind of company I wanted to build: one where customers understand the advice they're getting and know they can still call me after the installation.

This works well for both search and AI: it is specific (the water tank example), in the first person, and puts the customer first.

**Where the founder appears**
- About page: photo, story, education, role.
- Blog bylines: "Written by Mayank Kaushik, Founder". Use a Person `author` in the schema instead of the Organization.
- Case studies: "Surveyed by Mayank".
- Structured data: `founder` (Person) on the Organization.

---

## 5. Phased plan

Status: ⬜ to do · 🟡 partial · ✅ done. Owner: **Code** (we build it) · **You** (process or off-site work).

### Phase 0: cleanup and consistency ✅ done 5 Dec 2026 (uncommitted)

Also done in Phase 0: canonicals on every page, schema `hasMap` → real GBP links, `geo` + opening hours in schema, callback promise ("within 30 minutes, 9 AM–10 PM, 7 days") replacing "within 24 hours", panel brands Vikram → Adani/Waaree TOPCon, real projects only (3, no photos yet), `/project-photos/` gitignored. Calculator Haryana tariff set to ~₹6.5/unit (approximate — confirm against a real DHBVN bill).


| Item | Owner | Status |
|---|---|---|
| Remove the 4 generic projects and their placeholder images | Code | ✅ |
| Short badges (hero, footer, about, OG image): "BSES Registered" → "**PM Surya Ghar Empanelled · Delhi & Haryana**" | Code | ✅ |
| **Name every DISCOM explicitly** (keeps BSES keywords, adds the rest): a homepage line + schema `knowsAbout` listing "BSES Rajdhani, BSES Yamuna, Tata Power-DDL (TPDDL), NDMC, DHBVN & UHBVN"; layout/home meta descriptions mention BSES + TPDDL + DHBVN | Code | ✅ |
| Rewrite BSES-only copy (blogs, how-to-apply, subsidy pages, residential page) so Delhi = BSES R/Y + TPDDL + NDMC and Haryana = DHBVN + UHBVN | Code | ✅ |
| Subsidy credit timeline → "**about 45 days from commissioning / net metering**" everywhere (currently 30–45 / 60–90 / "a month") | Code | ✅ |
| **Bug: blog tables render as raw `\| pipe \|` text.** `remark-gfm` isn't configured for MDX, so every markdown table on the live blog shows as plain text (confirmed on the 3 kW price post). Add `remark-gfm` to `MDXRemote`. *(from GPT review)* | Code | ✅ |
| **Calculator uses BSES assumptions for Haryana.** The Faridabad/Gurgaon options still say "check your BSES bill" and use a flat ₹7/unit BSES rate. Use a per-DISCOM tariff (BSES / TPDDL / DHBVN), relabel "Delhi (BSES)", and show the working behind savings and payback. *(GPT)* | Code | ✅ |
| **Subsidy wording: "up to" plus eligibility.** Present ₹1,56,000 as the maximum for an eligible Delhi case, not a blanket promise (Contact page, FAQs, calculator). *(GPT)* Research so far (5 Dec 2026, mostly news/aggregator sources, not yet confirmed):<br>• **Delhi Solar Policy 2nd Amendment (Cabinet, 1 Sept 2026):** a separate zero-upfront 3 kW scheme for households using **up to 400 units/month**; net-metering approval cut from 75 to 25 days. The Delhi solar portal lists the state subsidy as ₹26,000 per slab up to 3 kW, with **no state subsidy above 3 kW**.<br>• ✅ **Confirmed:** homes using >400 units/month still get the ₹78,000 Delhi top-up, so the ₹1,56,000 headline holds for premium customers (3 kW+).<br>• ✅ **Haryana:** keep "central only" as the main message, and add one line: "BPL households using under 2,400 units a year may get an extra ₹50,000 from the Haryana government."<br>• Remaining wording fix: always "**up to**", tied to an eligible 3 kW+ residential system. | Code | ✅ |
| **Choose one visitor address** (see §2) and apply it everywhere; keep the registered address separately labelled | You decide → Code | ✅ |
| Blogs: add a visible "Updated on" date + `dateModified`. Posts dated Mar 2026 cite the Sept 2026 policy. | Code | ✅ |
| Rewrite the About "Our Story" paragraph that leads with "BSES registered vendor" | Code | ✅ |

### Phase 1: identity and technical foundations

| Item | Owner | Status |
|---|---|---|
| About page: cropped founder photo, story, B.Tech CSE (MRIIRS), "personally oversees every installation", in-house team (no names), entity statement | Code | ✅ |
| Blog bylines and Person author schema | Code | ✅ |
| `/our-work` rebuilt: 3 case-study pages (`/our-work/[slug]`) + the review-backed project list | Code (needs photos) | ⬜ |
| Sitewide schema, linked by `@id`: Organization + 2 LocalBusiness locations. Add `founder`, `geo`, `openingHoursSpecification`, `areaServed` (localities), `knowsAbout`, a `hasCredential`-style empanelment statement and `sameAs` (GBP, directories, socials). | Code | ⬜ |
| `alternates.canonical` on every page | Code | ✅ (Phase 0) |
| Apex → www redirect: **307 → 308** (Vercel → Domains) | You | ⬜ |
| Bing Webmaster Tools: verify the site and submit the sitemap. Turn on IndexNow. (Important for ChatGPT.) | You | ⬜ |
| Google Search Console: submit the sitemap and check coverage (already verified) | You | 🟡 |
| `llms.txt`, generated from site data (`src/app/llms.txt/route.ts`) | Code | ✅ |
| Schema `hasMap` → the **actual GBP listing URLs** for both offices | Code | ✅ (Phase 0) |

### Phase 1b: the enquiry path (from the GPT review: turn existing visitors into survey requests)

| Item | Owner | Status |
|---|---|---|
| **Survey button directly below the H1** on city pages | Code | ✅ |
| **Pass the city into `/contact`** (`/contact?city=faridabad&type=residential#form`) and prefill the form; new placeholder | Code | ✅ |
| **City-specific WhatsApp prefill** (city pages, floating button, mobile bar) | Code | ✅ |
| Callback promise next to every form: "within 30 minutes, 9 AM–10 PM, all 7 days" | Code | ✅ |
| Homepage: links to the city pages under the hero | Code | ✅ |
| **Analytics:** `click_to_call` + `whatsapp_click` on every link (one delegated listener, `ContactTracking`), `generate_lead` on contact + calculator-email success; page path, branch, link location; no personal data. Leads now carry branch, page, first landing page and UTM campaign to the email + Sheet. **You:** mark `generate_lead` as a key event in GA4; add `branch`, `page`, `landingPage`, `campaign` columns to the Sheet. | Code ✅ / You ⬜ | 🟡 |
| Separate manufacturer warranties (panels 30 y, inverter 10 y, battery 5/10 y) from our 5-year AMC | Code | ✅ |

### Phase 2: location and service pages

Rule: **every page must have real proof behind it** (an office, a photographed project or a Google review), plus unique local detail. No templated "doorway" pages.

| Page | Backed by | Main search terms |
|---|---|---|
| `/service-areas` hub ✅ built (Dec 2026) | Links to every area | solar installer Delhi NCR |
| `/service-areas/delhi` ✅ drafted (Dec 2026): DISCOM-by-area table, Delhi prices, both Delhi projects, 4 Delhi reviews | All Delhi DISCOMs, HQ, all Delhi projects | solar panel installation Delhi, PM Surya Ghar vendor Delhi |
| `/service-areas/south-delhi` ✅ built (Dec 2026) | HQ in Sangam Vihar; Sangam Vihar case study; South Ex and Saket reviews | solar installation South Delhi, GK, Saket, Vasant Vihar, Defence Colony |
| `/service-areas/chhatarpur-farmhouses` ✅ drafted (Dec 2026): domestic-connection subsidy rule, farmhouse planning (3-phase, battery, elevated structures), Delhi prices | **Dera Mandi 6 kW farmhouse review**; proximity to HQ | solar for farmhouse Delhi, Chhatarpur farms, Sainik Farms, Sultanpur, Westend Greens |
| `/service-areas/west-delhi` (Najafgarh) ✅ built (Dec 2026) | **Jharoda Kalan 15 kW case study** | solar installation Najafgarh, Dwarka, Jharoda Kalan |
| `/service-areas/gurgaon` (rebuild) ✅ DLF pergola, larger-home section (Dec 2026) | **DLF Phase 1 pergola case study**; Nirvana Country review | solar installation Gurgaon, DLF Phase 1, Golf Course Road |
| `/service-areas/faridabad` (strengthen) | Staffed Sector 37 office; MRIIRS connection | solar installation Faridabad, sector-cluster terms, Ballabgarh, **Palwal** |
| `/services/solar-pergola` ✅ built (Dec 2026); structure by fabrication partner, no price | DLF pergola | solar pergola Delhi/Gurgaon, elevated solar structure, terrace solar |

**Page-specific angles**
- **South Delhi / premium:** subsidy is capped at 3 kW, so for large homes sell on **bill savings**, keeping the terrace usable (pergola or elevated structure), premium panels, battery backup and monitoring.
- **Farmhouses:** 3-phase supply, large and hybrid systems, battery backup for outages, and **which connection categories qualify** for PM Surya Ghar (domestic vs others). Answer this honestly.
- **West Delhi:** one roof with multiple electricity connections, each connection applying separately. Good for joint families.
- **Gurgaon/Faridabad:** DHBVN process, central subsidy only (no Delhi top-up), 3-phase above 8 kW.

**Homepage title/H1** (the current H1, "Powering Delhi, One Rooftop at a Time", doesn't contain the word "solar"): **✅ Done (Dec 2026):** title "Rooftop Solar Installer in South Delhi & NCR | Raytrix Energy", H1 "Rooftop Solar for Homes in South Delhi, Gurgaon & Faridabad".
- GPT suggests "Rooftop Solar Installer in South Delhi & Faridabad | Raytrix Energy". **Our recommendation** also keeps Gurgaon (DLF is a priority market): title "**Rooftop Solar Installer in South Delhi & NCR | Raytrix Energy**" (about 60 characters). H1: "**Rooftop solar for homes in South Delhi, Gurgaon & Faridabad**". Keep "Har Chhat Pe Solar" as the eyebrow text above it.
- Add a short **"Based in Sangam Vihar, South Delhi"** section on the homepage linking to the Sangam Vihar case study.

**Faridabad page additions** (GPT): a **5 kW on-grid vs hybrid worked example** covering usable battery kWh, which appliances are backed up, runtime at a stated load, battery warranty and what drives the price. Label any nearby example with its real city. This competes directly with Vunshika's hybrid page, which has no worked example.

**Later (once there's a 2nd project in that area):** a dedicated `/service-areas/gurgaon/dlf-phase-1` page, plus pages for individual Faridabad sector clusters.

### Phase 3: off-site presence (biggest lever for LLMs)

| Item | Owner | Status |
|---|---|---|
| **GBP (Delhi):** primary category "Solar energy company"; services with descriptions; entity statement as the description; hours Mo–Su 9 AM–10 PM. **Hybrid listing: show the address AND add service areas.** Customers occasionally visit and the office is staffed during listed hours. If it ever stops being staffed during those hours, hide the address or Google may suspend the listing. Service areas (max 20, closest first): South Delhi localities (GK, Saket, Chhatarpur, Vasant Kunj, Malviya Nagar, South Extension…), Najafgarh, Dwarka, Gurugram. | You | ⬜ |
| **GBP (Faridabad):** the listing **already exists**, so optimise it rather than create it. **Fix the hours: it currently shows 24 hours → change to 9 AM–10 PM.** Hybrid listing (address shown + service areas): Faridabad sectors, NIT, Greater Faridabad, Ballabgarh, Palwal, Surajkund. Its own phone number if possible. Put its share link in `faridabadOffice.mapsUrl`. | You | 🟡 |
| **GBP website links → city pages, with UTM tags** (both currently open the homepage): Faridabad → `/service-areas/faridabad?utm_source=google&utm_medium=organic&utm_campaign=gbp_faridabad`; Delhi → homepage (or the South Delhi page once live) `?utm_source=google&utm_medium=organic&utm_campaign=gbp_sangam_vihar` | You | ⬜ |
| GBP: the Sangam Vihar listing's existing six-panel installation update can be featured on the homepage | You → Code | ⬜ |
| GBP photos: the 3 case-study projects now, then photos from each maintenance visit | You | ⬜ |
| GBP posts: 1 a week (project, subsidy tip, FAQ) | You | ⬜ |
| Review requests: send the review link on WhatsApp when the subsidy is credited. Ask customers (without scripting them) to mention their area and system size. | You | 🟡 |
| Bing Places (import from GBP), Apple Business Connect | You | ⬜ |
| Justdial, Sulekha, IndiaMART, a Facebook page. **Name, address and phone copied exactly from §2.** | You | ⬜ |
| Check whether "Raytrix Energy (OPC) Private Limited" appears in the **PM Surya Ghar portal's vendor list**. If it does, link to it from the site as public proof. | You | ⬜ |
| Reddit (r/delhi, r/gurgaon, r/faridabad) and Quora: genuinely helpful answers on subsidy and net metering, **always disclosing that you run Raytrix Energy** | You | ⬜ |
| YouTube: a 60-second walkthrough of the DLF pergola and of Jharoda Kalan | You | ⬜ |
| Local PR: a story pitched to a local outlet or RWA newsletter (e.g. "joint family puts 3 solar systems on one roof") | You | ⬜ |

### Phase 4: ongoing content

| Item | Owner |
|---|---|
| `/pricing` page with 3/5/10 kW cards (cost → subsidy → net cost → payback). Already in ACTION-PLAN; needs your prices. **Prices differ between Delhi and Haryana → separate price tables per state** (Delhi / Haryana tabs on `/pricing`; the Delhi table on the Delhi 3 kW article; the Haryana table on the Faridabad and Gurgaon pages). GPT adds: show **one dated, GST-inclusive gross price** with inclusions, possible site extras and the **amount payable before any subsidy**, and add the same to the 3 kW price article. Verde Solaire already does this. *(Decision: are you willing to publish a representative price?)* **✅ Done (Dec 2026):** `/pricing` with Delhi and Haryana sections, Offer schema, per-card WhatsApp quote buttons; prices in `src/data/pricing.ts`; Delhi 3 kW rows in the 3 kW article; Haryana prices in the Faridabad/Gurgaon cost FAQs; prices in `llms.txt`. | Code + You |
| **One net-metering guide per DISCOM** (a page whose title matches the search is what ranks for "X net metering"): keep and extend `bses-net-metering-process-delhi` (Rajdhani + Yamuna); add **TPDDL / Tata Power-DDL net metering** (use both names) and **DHBVN net metering (Gurgaon/Faridabad/Palwal)**; NDMC and UHBVN later | Code | ✅ built (branch `seo/discom-net-metering-guides`): `/blog/tpddl-net-metering-process-delhi` (DERC Second Amendment Guidelines 2026: two online stages, 10-day cap, no fees ≤10 kW) and `/blog/dhbvn-net-metering-gurgaon-faridabad` (two portals, HERC 2021 regs + 2024/2025 amendments, fees waived for PMSG, Oct–Sep settlement at 90% of FiT, SFA and SUPY). BSES guide updated to DERC 2026 and its bill example fixed. Delhi hub DISCOM table links each guide; Faridabad/Gurgaon related links. Haryana state top-up wording corrected sitewide (Family ID income ≤ ₹3 lakh, ≤ 2 kW sanctioned load, ≤ 200 units/month; up to ₹50,000). |
| Delhi page: one section per DISCOM with the areas it serves; each location page names its own DISCOM ✅ done (Delhi hub DISCOM table) | Code |
| **Delhi Solar Policy 2.0 explainer** ("Free 3 kW solar in Delhi: who qualifies, the 400-unit rule, how to apply"). A trending, high-intent search since Sept 2026, and an ideal LLM-citable page. **Plan (Dec 2026): Step B below.** | Code |
| ~~Hindi subsidy page~~ — dropped (decision 5 Dec 2026) | — |
| 2 blog posts a month, mixing price questions ("5kW solar price Delhi"), anxiety questions (roof leak, AC, cleaning) and local topics (TPDDL net metering, DHBVN process, farmhouse solar) | Code + You  🔄 Dec 2026: `/blog/5kw-solar-panel-price-delhi-2026` and `/blog/does-rooftop-solar-cause-roof-leaks` (branch `blog/5kw-price-and-roof-leaks`). Next ideas: cleaning, AC on solar, farmhouse solar. |
| Each new case study → a project-list entry, GBP post and location-page update | You → Code |

#### Policy content plan (agreed 5 Dec 2026) — order A → D → B → C

**Verified facts (official, read in full):** Delhi Solar Energy Policy 2023 (Second Amendment), Department of Power GNCTD, notification **F. No. DOP-EE/21/2026-EE and REM-POWER DEPARTMENT/6436, dated 17 September 2026** ([gazette PDF](https://solar.delhi.gov.in/public/assets/solar/delhi_solar_energy_policy_2023_second_amendment.pdf); [Power Dept summary](https://solar.delhi.gov.in/public/assets/solar/for-more-information.pdf)):
- Clause 4.4.1: **GBI discontinued for new domestic installations**, value "upfronted" into the state capital subsidy; existing beneficiaries keep GBI; C&I keep GBI for 5 years; new GHS/RWA installs also get it upfront.
- Clause 4.4.2: residential state subsidy **₹26,000/kW up to 3 kW (max ₹78,000)**, nothing extra above 3 kW; lower of that or (cost − PM Surya Ghar subsidy); total subsidy ≤ project cost. Until the IPGCL ULA/DISCOM-Trusteeship empanelment completes, consumers may use **any PM Surya Ghar empanelled vendor** at ₹26,000/kW. PMSG-portal applicants get the state subsidy by **DBT**.
- GHS/RWA common areas: central ₹18,000/kW + Delhi ₹11,000/kW (up to 500 kW @ 3 kW/house).
- ≤ 400 units/month (FY 2025-26 average): **free rooftop solar up to 3 kW** under the ULA model (tender pending; 1.10 lakh installs by 28 Feb 2027). > 400 units: ₹78,000 capital subsidy. Overall target 2,20,000 installs, first-come-first-served; policy valid to 31 Mar 2030.
- Clause 5.8: PM Surya Ghar CFA requires **DCR** (domestic modules with domestic cells); non-DCR makes the installation ineligible.
- ✅ Verified (PIB release 18 Jul 2026, PRID 2286144, saved in `docs/sources/2026-07-18_MNRE_ALMM-List-II-net-metering-exemption-to-31-Dec-2026_PIB-2286144.pdf`; MNRE O.M. No. 283/53/2026-GRID SOLAR dated 18.07.2026): net-metering and open-access projects may **commission without ALMM List-II (cells) until 31 Dec 2026** (earlier window ended 31 May 2026); no blanket extension, no policy change. Note for Step C: this exemption is about ALMM List-II only; PM Surya Ghar subsidy still needs DCR panels (Delhi gazette clause 5.8).
- Still unverified (do not publish): the PM Surya Ghar "Give It Up" exemption (reportedly to 31 Mar 2027). Confirmed baseline (MNRE): net-metered projects commissioned on/after 1 Jun 2026 must use ALMM List-I modules and List-II cells.

| Step | Scope | Status |
|---|---|---|
| **A. GBI correction** | Remove GBI promises for new homes everywhere (~20 files); calculator no longer adds GBI; homepage savings panel rebuilt from the price list (≈₹30,000/yr, ₹39,000 after subsidy, ~15-month payback); commercial GBI corrected to ₹1/unit (first 200 MW); flat-owners post: GHS rates ₹18,000 + ₹11,000/kW | ✅ built (branch `fix/delhi-gbi`) |
| **D. Faridabad 5 kW on-grid vs hybrid** | ₹2,60,000 vs ₹4,25,000 (GST incl., Dec 2026); Deye 5 kWh lithium (~90% DoD ≈ 4.6 kWh usable); backed-up loads, runtime at 500 W / 1 kW, battery warranty; Faridabad page only (no Delhi 5 kW hybrid price) | ✅ built (branch `seo/faridabad-hybrid`): `OnGridVsHybrid` component, price in `pricing.ts` (`faridabadHybrid5kW`, not in `/pricing`), Faridabad FAQ, `llms.txt` line; on-grid/off-grid/hybrid post fixed (payback, hybrid subsidy) and linked |
| **B. Delhi Solar Policy 2026 explainer** | Rewrite `/subsidy-guide/delhi-state-subsidy` in place: what changed and when (cite notification), the 0–200 / 201–400 / 400+ tiers, free-solar ULA scheme labelled "tender pending", "why install now with an empanelled vendor", audit the "other benefits" list and the 2–3 month disbursement line against the gazette; byline, citations, FAQ | ✅ built (branch `seo/delhi-policy-explainer`): same URL, Article schema with founder byline and citations; tiers from the Power Dept summary; three install routes (PMSG portal now / Trusteeship / ULA); honest install-now-or-wait section; 8 FAQs. Removed: the unverifiable "other Delhi benefits" list (meter, charge exemptions, fee waiver, inspection) and the "2–3 months" payout claim (the amendment gives no timeline; 2024 SOP is superseded). ULA tender status could not be confirmed on 5 Dec 2026 — page says so and links the Delhi Solar Portal. Re-check monthly. |
| **C. DCR explainer** | New `/subsidy-guide/dcr-solar-panels`: what DCR means, ALMM List-I vs List-II, the 1 Jun 2026 rule, DCR for subsidy (cite gazette 5.8), "from January 2027 every system we install for net metering uses DCR / List-II panels" (confirmed); 31 Dec 2026 window now verified (cite the PIB release / MNRE O.M.); add "Give It Up" only once its official text is in `docs/sources/`. Target: live before 31 Dec 2026 | ✅ built (branch `seo/dcr-explainer`): `/subsidy-guide/dcr-solar-panels` with Article schema, byline, terms table, List-II timeline, what it means (subsidy homes vs net metering without subsidy), how to check DCR, our commitment, 7 FAQs, sources; replaces the redundant "Combined" card on the subsidy hub; sitemap + `llms.txt`; shared `GuideByline` component |

---

## 6. Measuring progress

| Metric | Where | How often |
|---|---|---|
| Calls, direction requests, website clicks per listing | GBP Performance | Monthly |
| Queries, impressions, positions for target terms | Search Console | Monthly |
| Leads by source | Contact form / Sheet `source` tag | Monthly |
| **AI mentions:** ask the fixed prompts below in ChatGPT, Gemini and Perplexity; record whether Raytrix Energy is mentioned or cited | Manual log | Monthly |

**Lead log (one row per household)** *(GPT)*: date, sector/locality, first source (GBP Delhi / GBP Faridabad / organic / WhatsApp / referral), contact channel, system interest, qualified (yes/no), survey held, quote value, won/lost, order value. Monthly ratios: surveys ÷ qualified enquiries, and orders ÷ surveys, by city. The existing Google Sheet webhook can hold this; add the columns.

**First baseline to pull now:** Search Console → Performance → Web, India, last 3 months, Queries + Pages tabs. Separate brand queries from non-brand ones (Faridabad, South Delhi, 3 kW, 5 kW, hybrid). Pull GBP Performance for both listings too.

**Fixed AI prompts**
1. Best rooftop solar installer in South Delhi
2. Solar panel installation in Greater Kailash
3. Solar for farmhouse in Chhatarpur Delhi
4. PM Surya Ghar vendor near Sangam Vihar
5. Solar installer DLF Phase 1 Gurgaon
6. Solar pergola installer Gurgaon
7. Solar installation company in Faridabad sector 37
8. Solar installer near Najafgarh
9. Who can help me get PM Surya Ghar subsidy in Delhi
10. Solar installer in Palwal

**Realistic timing:** Maps rankings typically move in 1–3 months after GBP work. LLM mentions typically take 3–6 months and depend mostly on Phase 3.

---

## 7. Don'ts

- No mass-produced sector or locality pages that only swap the area name (Google treats these as doorway pages).
- No buying backlinks or reviews, no incentivised or scripted reviews, no review "gating".
- No GBP listing at an address that isn't staffed (e.g. a Gurgaon address).
- No install-count claims we can't back up.
- No undisclosed self-promotion on Reddit or Quora.

---

## 8. Open items (needed from you)

| # | Item | Blocks | Status |
|---|---|---|---|
| 1 | B.Tech branch | About page | ✅ Computer Science |
| 2 | Founder photo | About, GBP | ✅ `mayank.jpeg` (crop needed); rooftop photo still wanted |
| 3 | Installation team | About, trust | ✅ Described generically, no names |
| 4 | What the founder does on every job | About copy | ✅ Personally oversees every installation |
| 5 | Photos of the 3 projects + panel/inverter brands, dates, subsidy received, bill before/after | Case studies | ⬜ Mayank to supply |
| 6 | Is the Sangam Vihar 3 kW project the same customer as the "Krishan K." review? | Linking review ↔ case study | ✅ No, customer is Navratan (a separate install) |
| 7 | Jharoda Kalan: DISCOM, and did each of the 3 connections receive the subsidy? | West Delhi page | ✅ BSES Rajdhani; 3 connections, 3 subsidies |
| 8 | Subsidy-credit timeline | Phase 0 | ✅ About 45 days from commissioning / net metering |
| 9 | Business hours | Schema, GBP | ✅ 9 AM–10 PM, 7 days, both offices |
| 10 | Do customers visit the Sangam Vihar address? | GBP | ✅ Occasionally → hybrid listing (address shown + service areas) |

| 11 | One visitor address for Sangam Vihar | NAP, Phase 0 | ✅ GBP version, 110080 |
| 12 | Both GBP share links | Schema `hasMap` | ✅ Delhi `/g/11z426hfr7`, Faridabad `/g/11p24ynzpp` (see §2) |
| 13 | Subsidy facts | Subsidy wording | ✅ Delhi ₹1.56L incl. >400 units; Haryana BPL-only ₹50k extra |
| 14 | Callback promise | Enquiry path | ✅ 30 minutes, 9 AM–10 PM, 7 days |
| 15 | Publish a representative dated price | `/pricing`, 3 kW article | ✅ Yes, separate Delhi and Haryana prices; price sheet to be filled (§9) |

**Original planning questions are answered.** Items 11–15 come from the GPT review. Phase 0 and Phase 1 (except the case studies) can start; the case studies and Phase 2 location pages start once the photos arrive.

### Your end-of-work checklist (collected as we go — do these together at the end)

| # | Task | Added |
|---|---|---|
| 1 | Search Console: request indexing for `/`, `/pricing`, `/service-areas` and each area page, `/services/solar-pergola`, `/subsidy-guide`, `/subsidy-guide/delhi-state-subsidy`, `/subsidy-guide/dcr-solar-panels`, `/blog/tpddl-net-metering-process-delhi`, `/blog/dhbvn-net-metering-gurgaon-faridabad`, `/blog/bses-net-metering-process-delhi`, `/blog/5kw-solar-panel-price-delhi-2026`, `/blog/does-rooftop-solar-cause-roof-leaks`; resubmit the sitemap | Phases 1–2, Steps A–C |
| 2 | GA4: mark `generate_lead` as a key event | Phase 1b |
| 3 | Leads Sheet: add `branch`, `page`, `landingPage`, `campaign` columns | Phase 1b |
| 4 | Spot-check on a phone: homepage savings panel, calculator (no GBI card), Faridabad on-grid vs hybrid table | Steps A, D |
| 5 | Monthly: check solar.delhi.gov.in for the ULA tender / free-solar registration, and tell Claude to update the Delhi policy page | Step B |
| 6 | Optional: save the official PM Surya Ghar "Give It Up" notice to `docs/sources/` if you want it on the DCR page | Step C |
| 7 | Confirm the battery datasheet's usable capacity (page assumes ~90% of 5 kWh) | Step D |
| 8 | Phase 3: Faridabad GBP hours, UTM-tagged website links on both GBPs, Bing Webmaster Tools, directories | Phase 3 |
| 9 | January 2027: send the all-DCR Haryana prices so `src/data/pricing.ts` can be updated | Pricing |

---

## 9. Price sheet (confirmed 5 Dec 2026)

**All prices are GST-inclusive, dated December 2026, and shown as "starting price — exact quote after a free site survey".**

| System | Delhi | Haryana | Delhi after subsidy (up to ₹1,56,000) | Haryana after subsidy (up to ₹78,000) |
|---|---|---|---|---|
| 3 kW on-grid | ₹1,95,000 | ₹1,80,000 | ₹39,000 | ₹1,02,000 |
| 3 kW hybrid (3 kWh battery) | ₹2,70,000 | ₹2,50,000 | ₹1,14,000 | ₹1,72,000 |
| 5 kW on-grid | ₹2,95,000 | ₹2,60,000 | ₹1,39,000 | ₹1,82,000 |
| 5 kW hybrid (5 kWh battery) | ⬜ price needed | ⬜ price needed | | |
| **Haryana from Jan 2027 (all-DCR)** | | ⬜ new prices needed for every row | | |
| 10 kW on-grid | ₹5,10,000 | ₹3,80,000 | ₹3,54,000 | ₹3,02,000 |
| Solar pergola | Built with a partner; **no price published**. "Quoted after site survey." | | | |

Hybrid systems receive the subsidy too (confirmed).
"After subsidy" figures are the effective cost. **The customer pays the full price at installation; the subsidy is credited about 45 days after commissioning.** Every price table must say this.

**DCR rule (internal note; do NOT publish the Haryana mixing detail):** Delhi's subsidy requires every panel to be DCR (Domestic Content Requirement: Indian-made cells). The current Haryana prices are lower because they don't follow the same all-DCR build. **The site must not say that Haryana systems can mix DCR and non-DCR panels.**

**⚠️ From 31 Dec 2026, net metering will not be allowed with non-DCR panels** (per Mayank). Consequences:
- The Haryana prices above are **valid only until 31 Dec 2026**. Decision (5 Dec 2026): publish them now, since the site goes live before 31 Dec, and **replace them with all-DCR Haryana prices in the first week of January 2027** (edit `src/data/pricing.ts`; `priceValidUntil` in the schema is set to 2026-12-31). Most likely they move close to the Delhi prices, and the Delhi–Haryana gap largely disappears.
- No public explanation of the price difference is needed. If one is asked for: "prices vary slightly by state because of DISCOM requirements and logistics."
- **Content opportunity (replaces the earlier "DCR vs non-DCR" idea):** "DCR solar panels: why they're required for subsidy and net metering in Delhi & Haryana (2027 rules)". Cover what DCR means, why subsidy systems use it, and the 31 Dec 2026 net-metering change. Timely, factual and highly citable by LLMs. **Needs the official notification/circular to cite.**

**Equipment**
- Panels: Adani or Waaree **TOPCon bifacial**, 605 / 615 / 620 / 630 W
- Inverters: Deye, Havells, UTL, Microtek, Trontek, Involtics
- Hybrid batteries: Deye, UTL, Trontek, Involtics

**Included in every price:** mounting structure · Polycab wiring · 3 earthings (AC earthing, DC earthing, lightning arrester) · net metering (including the application fee) · complete subsidy paperwork · **5-year AMC** (= the existing "5 years free maintenance, 3 visits/year"; use one name for it everywhere).

**Warranties (show separately):** panels **30 years** · inverter **10 years** · battery **5 or 10 years** depending on model · service: 5-year AMC. *(Optional: a workmanship/installation warranty, if offered.)*

**Calculator decision:** keep the calculator **without** system cost (as since Oct 2026); it shows subsidy, savings and payback, and pushes users to call or WhatsApp for a price. Prices live on `/pricing` and the price articles, each with call/WhatsApp buttons next to it.

**Where prices appear:** `/pricing` (Delhi / Haryana tabs) · the Delhi 3 kW price article (Delhi rows) · the Faridabad and Gurgaon pages (Haryana rows) · the Faridabad 5 kW on-grid vs hybrid comparison (needs the 5 kW hybrid price).
