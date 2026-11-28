# FIKN Storefront Redesign — Management Presentation Narrative

Use this slide-by-slide structure when presenting the storefront recreation and growth strategy to FIKN's leadership team.

---

## Slide 1: Executive Summary
- **Audience:** Urban men (20–35) **+ Gift Buyers** (partners, friends, family buying without knowing his exact scent preference).
- **Build Sequence (Conversion-First):** Rebuild the **Product Detail Page (PDP)** and **Interactive Fragrance Finder** first so traffic converts efficiently before scaling dark cinematic video creatives.
- **Theme Architecture:** Shopify Online Store 2.0 (**Dawn**) with clean Metafields, zero page-builder bloat, and custom Vanilla JS discovery tools.

## Slide 2: What We Observed on FIKN Today (Verified Baseline)
- **Strong Product Foundation:** Four clear archetypes (*Fame, Thrill, Escape, Casanova* — current selling price `₹1,349`, M.R.P. `₹1,699`), patented 3 × 8 ml Collector's Edition (`₹1,049` + `₹500 FIKN Money` via Nector), small-batch 30%+ French oil positioning from Grasse with dedicated maceration & maturation, and free India shipping (Prepaid & COD).
- **Friction Points Identified:**
  1. **Blind-Buy Hesitation (~₹1,349–₹1,699):** Sealed personal care items cannot be returned for scent preference, making unguided first-time buying risky.
  2. **Choice Anxiety Across 4 Scents:** Visitors must guess which bottle fits Indian climate, office vs. night, and personal mood.
  3. **Collector's Edition Framing Gap:** At `₹1,049` vs `₹1,349` for 50 ml, the discovery box needs explicit framing around the **₹500 FIKN Money upgrade loop** (net ₹549 trial).
  4. **Inconsistent Longevity Copy:** Site copy alternates between *up to 12 hours on skin* (Casanova) and *up to 24 hours* (Four Play). Standardizing claims strengthens luxury trust.
  5. **Gifting Friction:** Gift buyers hesitate to pick one 50 ml scent blind without a *"Who Is It For?"* flow leading to *Four Play* or *Collector's Edition*.

## Slide 3: Provisional Design System (Tuned to Scent Moods)
- **Canvas:** **Ink (`#0B0B0C`)**, **Charcoal (`#17171A`)**, **Bone (`#F3EFE8`)** for contrast breaks, and **Brass (`#B08D57`)** reserved for hairlines, badges, and **one key CTA per screen**.
- **Scent Wayfinding Accents:** Fame Amber (`#A8641F`), Thrill Oxblood (`#7A2E22`), Escape Muted Green (`#5E7F63`), Casanova Warm Neutral (`#C9B8A6`)—letting color act purely as functional wayfinding across collection filters, finder results, and PDPs.
- **Typography & Controls:** *Cormorant Garamond* headlines + *Inter* UI/body; square (`0px`) tracked uppercase buttons (`Bone on Ink` / `Ink on Bone`, underlined text links for secondary actions); dark low-key rim-lit imagery; subtle fades + parallax respecting `prefers-reduced-motion`. *(To be tuned against physical bottle & box reference photos once provided.)*

## Slide 4: Feature Priority & Measurement Plan (No Fabricated Uplift %)

| Priority | Feature | Problem Solved | Metric to Watch | How We Measure |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Product Page Rebuild** *(notes pyramid, mood, occasions, FAQ)* | Hesitation on a `₹1,349` (`₹1,699` MRP) blind buy | **PDP Conversion Rate** & Add-to-Cart Rate | Split-test rebuilt PDP vs. baseline template in Shopify/GA4; track `view_item → add_to_cart → purchase`. |
| **2** | **Fragrance Finder** *(linked in header, hero & every PDP)* | Choice anxiety across four scents | **Finder Completion Rate** & **Finder-to-Cart Rate** | Fire GA4 events `finder_start`, `finder_complete`, `finder_atc`; compare CVR of finder-assisted sessions vs. non-finder sessions. |
| **3** | **Collector's Edition as Discovery** | Risk of a first purchase | **Share of new customers entering via the set**, and **later full-size repurchase rate** | Cohort analysis in Shopify + Nector: track % of first-time orders containing `collectors-edition` and 30/60/90-day `₹500 FIKN Money` redemption on 50 ml SKUs. |
| **4** | **Cart Bundle / Upsell** | Single-bottle orders | **Average Order Value (AOV)** & Contribution Margin | Track cart-drawer upsell attach rate (`Collector's Edition` / `Four Play`) and net AOV after shipping/COD costs. |
| **5** | **Gifting Hub** *(Four Play + "Who is it for?" picker)* | Seasonal & non-expert gift buyers | **Gift-set share of revenue** | Track revenue share of `four-play` and `collectors-plus-full` plus gift-picker conversion during festive/gifting windows. |

## Slide 5: Sitemap & Full Funnel
1. **Home** → Immediate Elixir authority + single Brass CTA into Discovery.
2. **Shop Elixirs** → Filters by **Mood**, **Note Family**, and **Occasion**.
3. **Product Pages** *(Fame / Casanova / Thrill / Escape)* → Scent pyramid, mood, occasions, FIKN claims, shipping/returns FAQ, Finder link.
4. **Find Your Fragrance** → 7-step consultation + Layering ("Overlaying") blend recommendation + Collector's fallback.
5. **Collector's Edition** → Risk-free discovery & `₹500 FIKN Money` upgrade funnel.
6. **Gifting** → *Four Play* + interactive *"Who is it for?"* picker.
7. **The Elixir Difference** → *30%+ oil*, *Grasse sourcing*, and *dedicated maceration* clearly attributed as FIKN's own claims.
8. **Reviews / FAQ / Shipping & Returns** + **Cart Drawer, Account & Referral Hub, and Native Shopify Checkout**.

## Slide 6: Proposed First-Time Offers, Referral Loop & Concierge Bot
- **First-Time Member Offers (Proposed vs. Existing):**
  - *Existing FIKN Offer:* `₹500 FIKN Money` via Nector on Collector's Edition.
  - *Proposed Demo Offers:* Welcome code `FIRSTELIXIR` (`₹150` off first 50 ml bottle) + `₹50` Prepaid UPI instant incentive (to shift COD orders toward lower-RTO Prepaid UPI).
- **Two-Sided Referral Loop (Proposed):** *Give ₹200 / Get ₹200 FIKN Money* inside `Account → Referral Hub` (`sections/fikn-referral-hub.liquid`).
- **Liquid + Optional Gemini Concierge Bot:** Floating concierge widget (`sections/fikn-concierge-bot.liquid`) teaching visitors how to earn/redeem FIKN Money, claim welcome perks, and layer scents—running deterministically in Liquid/JS or via a secure server-side proxy (`POST /api/concierge`, never exposing API keys in client templates).
