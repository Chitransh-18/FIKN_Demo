# FIKN — Step-by-Step Shopify Implementation Guide

This guide walks you through deploying the FIKN Elixir House storefront inside **Shopify Admin** using the free official **Dawn** Online Store 2.0 theme. No third-party page builders are required.

---

## 1. Before You Touch Code: Always Duplicate Your Theme
1. Open **Shopify Admin → Online Store → Themes**.
2. Click the **`...`** button next to your active **Dawn** theme → **Duplicate**.
3. Rename the duplicate **`FIKN Elixir Demo (Working Copy)`**.
4. **How to Undo Anything:** If a Liquid edit breaks a layout, click `...` → **Edit code** → open the file → click **Recent changes** (top right of Shopify's code editor) to revert to any previous saved version, or simply switch back to your untouched original Dawn theme.

---

## 2. Configure Shopify Admin Foundations

### A. Products & Variants (`Shopify Admin → Products`)
Create the following products in INR (`₹`) with **Compare-at price** set to M.R.P.:
- **FIKN FAME** (`handle: fame`) — Price `1349`, Compare-at `1699`
- **FIKN THRILL** (`handle: thrill`) — Price `1349`, Compare-at `1699`
- **FIKN ESCAPE** (`handle: escape`) — Price `1349`, Compare-at `1699`
- **FIKN CASANOVA** (`handle: casanova`) — Price `1349`, Compare-at `1699`
- **Elixir Collector's Edition** (`handle: collectors-edition`) — Price `1049`, Compare-at `1299`
- **Four Play Elixir Gift Set** (`handle: four-play`) — Price `1499`, Compare-at `1699`
- **Collector's Edition + 1 Full Size** (`handle: collectors-plus-full`) — Price `1999`, Compare-at `2998` *(Add a Variant option named `Full Size Choice` with values: `Fame`, `Thrill`, `Escape`, `Casanova`)*

> **SKU & Inventory tip:** Uncheck *Continue selling when out of stock* unless restocking on backorder, and assign distinct SKUs (e.g., `FIKN-FAM-50`) for clean fulfillment & analytics.

### B. Collections (`Shopify Admin → Products → Collections`)
Create Automated Collections using Product Tags or Category:
- **All Elixirs** (`all`)
- **Full-Size 50 ml** (`full-size`)
- **Discovery & Travel** (`discovery`)
- **Gifting & Bundles** (`bundles`)

### C. Product Metafields (`Shopify Admin → Settings → Custom data → Products`)
Create these exact definitions so [`sections/fikn-pdp-scent-profile.liquid`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/sections/fikn-pdp-scent-profile.liquid) populates dynamically:

| Name | Namespace & Key | Type | Example (`FAME`) |
| :--- | :--- | :--- | :--- |
| Scent Wayfinding Hex | `custom.scent_accent` | Single line text | `#A8641F` |
| Elixir Subtitle | `custom.elixir_subtitle` | Single line text | `Oud Supreme Elixir` |
| Key Notes Summary | `custom.key_notes` | Single line text | `Cardamom • Cinnamon • Oud & Vanilla` |
| Top Notes | `custom.top_notes` | Single line text | `Cardamom, Juniper Berry, Lemon, Mandarin` |
| Heart Notes | `custom.heart_notes` | Single line text | `Aromatic Notes, Cinnamon, Sage` |
| Base Notes | `custom.base_notes` | Single line text | `Cedarwood, Guaiacwood, Incense, Vanilla` |
| Volume | `custom.volume` | Single line text | `50 ml` |
| Intensity Score | `custom.intensity_score` | Integer (0–100) | `92` |
| Projection Score | `custom.projection_score` | Integer (0–100) | `88` |
| Warmth Score | `custom.warmth_score` | Integer (0–100) | `90` |

### D. Navigation (`Shopify Admin → Content → Menus`)
Update **Main menu**:
- `Shop Elixirs` → `/collections/all`
- `Find Your Fragrance` → `/pages/fragrance-finder`
- `Collector's Edition` → `/pages/collectors-edition`
- `Gifting` → `/pages/gifting`
- `The Elixir Difference` → `/pages/elixir-difference`

---

## 3. Installing Custom Files Into Dawn (`Edit code`)

Open **`...` → Edit code** on your working copy theme and map each workspace file below:

1. **CSS Tokens:** Create `assets/fikn-tokens.css` and paste [`shopify-theme/assets/fikn-tokens.css`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/assets/fikn-tokens.css).
2. **JS Engine:** Create `assets/fikn-store.js` and paste [`shopify-theme/assets/fikn-store.js`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/assets/fikn-store.js).
3. **Wire CSS & JS into `layout/theme.liquid`:**
   - Inside `<head>`, just before `</head>`, add:
     ```liquid
     {{ 'fikn-tokens.css' | asset_url | stylesheet_tag }}
     <script src="{{ 'fikn-store.js' | asset_url }}" defer></script>
     ```
   - Just before `</body>`, initialize the Fragrance Finder & Accordions:
     ```liquid
     <script>
       document.addEventListener('DOMContentLoaded', function () {
         if (window.FIKN) {
           window.FIKN.initAccordions();
           window.FIKN.initFragranceFinder(function (handle) {
             fetch('/products/' + handle + '.js')
               .then((r) => r.json())
               .then((p) => FIKN.shopifyAddVariant(p.variants[0].id, 1))
               .then(() => { window.location.href = '/cart'; });
           });
         }
       });
     </script>
     ```
4. **Create Custom Sections (`sections/`):**
   - `sections/fikn-hero.liquid` ← [`fikn-hero.liquid`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/sections/fikn-hero.liquid)
   - `sections/fikn-elixir-standard.liquid` ← [`fikn-elixir-standard.liquid`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/sections/fikn-elixir-standard.liquid)
   - `sections/fikn-four-identities.liquid` ← [`fikn-four-identities.liquid`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/sections/fikn-four-identities.liquid)
   - `sections/fikn-fragrance-finder.liquid` ← [`fikn-fragrance-finder.liquid`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/sections/fikn-fragrance-finder.liquid)
   - `sections/fikn-collectors-spotlight.liquid` ← [`fikn-collectors-spotlight.liquid`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/sections/fikn-collectors-spotlight.liquid)
   - `sections/fikn-bundles-gifting.liquid` ← [`fikn-bundles-gifting.liquid`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/sections/fikn-bundles-gifting.liquid)
   - `sections/fikn-pdp-scent-profile.liquid` ← [`fikn-pdp-scent-profile.liquid`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/sections/fikn-pdp-scent-profile.liquid)
   - `sections/fikn-gifting-picker.liquid` ← [`fikn-gifting-picker.liquid`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/sections/fikn-gifting-picker.liquid)
   - `sections/fikn-concierge-bot.liquid` ← [`fikn-concierge-bot.liquid`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/sections/fikn-concierge-bot.liquid)
   - `sections/fikn-referral-hub.liquid` ← [`fikn-referral-hub.liquid`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/sections/fikn-referral-hub.liquid)
5. **Create Cart Snippet (`snippets/`):**
   - `snippets/fikn-cart-upsells.liquid` ← [`fikn-cart-upsells.liquid`](file:///c:/Users/chitr/Desktop/FIKN/shopify-theme/snippets/fikn-cart-upsells.liquid)
   - Open `snippets/cart-drawer.liquid` and add `{% render 'fikn-cart-upsells' %}` inside `<div class="drawer__inner">`.
6. **Theme Customizer (`Online Store → Themes → Customize`):**
   - Add the sections to **Home page** in the 8-section order.
   - Create two Pages (**Online Store → Pages**): `Collector's Edition` (assign template `collectors-edition`) and `Fragrance Finder` (assign template `fragrance-finder`).

---

## 4. Cart, Checkout, Payments, Shipping & Growth Stack

- **Checkout Reality (Important):** On standard Shopify plans, `checkout.liquid` is not editable. Use **Settings → Checkout → Customize** to set your dark/champagne brand colors, logo, and typography. Keep all dynamic upsells and trust badges in the **Cart Drawer** before `/checkout`.
- **Payments (India D2C):** Configure **Razorpay / PayU / Cashfree** for UPI, Cards, and Netbanking, plus **Cash on Delivery (COD)**. If using an India checkout partner (e.g., GoKwik / Shiprocket Checkout) for RTO reduction, keep Shopify's native cart triggers clean so checkout handoff stays intact.
- **Shipping (`Settings → Shipping and delivery`):** Set **India Domestic Zone** to **Free Shipping (`₹0`)** on Prepaid & COD, matching FIKN's shipping policy.
- **Customer Accounts & Store Policies (`Settings → Customer accounts` & `Settings → Policies`):** Enable Shopify Customer Accounts (`/account` for login, order tracking, and Nector FIKN Money balance) and populate Refund Policy, Shipping Policy, Privacy Policy, and Terms of Service.
- **Footer Payment Icons (`Online Store → Customize → Footer`):** Enable **Show payment icons** in Dawn's Footer settings so Shopify automatically renders `shop.enabled_payment_types` (VISA, Mastercard, Amex, RuPay, UPI/GPay/Paytm via your configured Indian gateway).
- **Reviews & Loyalty Apps:**
  - **Reviews:** Install **Judge.me** (or Loox) and embed its Product Reviews block on `templates/product.json` with scent-variant filtering.
  - **Loyalty (FIKN Money):** Connect **Nector** (currently used by FIKN) to award `500 FIKN Money` on Collector's Edition fulfillment.
- **Analytics, SEO & Marketing:**
  - Connect **Google & YouTube** app (GA4 `view_item`, `add_to_cart`, `begin_checkout`, `purchase`) + **Meta Pixel & Conversions API**.
  - Add a custom GA4 event inside `fikn-store.js` when a user completes the Fragrance Finder (`quiz_complete`) to compare CVR of quiz-takers vs. non-quiz visitors.
  - Set clean SEO Titles & Meta Descriptions on each product (e.g., `FIKN FAME Oud Supreme Elixir (50 ml) | 30%+ French Perfume Oil`).

---

## 5. Testing Checklist Before Publishing
1. Preview theme in **Desktop (1440px)** and **Mobile (390px)** inside Theme Editor.
2. Complete all 4 steps of the Fragrance Finder → confirm it recommends the matching Elixir and adds to `/cart`.
3. Test Cart Drawer quantity `+`/`-` updates and the Collector's Edition upsell button.
4. Confirm sticky ATC does not overlap footer links on mobile PDPs.
5. Only click **Publish** once all tests pass on your working copy.
