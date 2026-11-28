# FIKN — Shopify Storefront Recreation & Growth Experiment

A conversion-focused Shopify Online Store 2.0 (**Dawn**) storefront concept and interactive local prototype built for **FIKN** (Honasa Consumer Limited), spotlighting its **30%+ French oil Elixir** lineup (*FAME, THRILL, ESCAPE, CASANOVA*) and the **Collector's Edition** discovery funnel.

## Repository Structure

- `shopify-theme/` — Drop-in Shopify Online Store 2.0 (Dawn-compatible) Liquid sections, cart snippets, design tokens (`fikn-tokens.css`), client-side engine (`fikn-store.js`), and JSON templates.
- `preview/` — Interactive zero-dependency Node.js storefront demo (`node preview/server.mjs`) featuring:
  - Full-bleed **Reveal Video Opening** (`Reveal_Video.mp4`) with `2.4s` delayed hero copy reveal
  - **Shop Elixirs** collection with Mood, Note Family & Occasion filters
  - Rebuilt **Product Detail Pages** with Scent Pyramid, intensity/projection meters, multi-image + `Reel_VIdeo.mp4` gallery, interactive **Preview Mist Spray**, and shipping/returns FAQ
  - **7-Step Interactive Fragrance Finder** with bespoke 2-Elixir **Layering ("Overlaying") Blend** recommendations
  - **Collector's Edition** discovery landing page (`₹1,049` + `₹500 FIKN Money` via Nector)
  - **Gifting Hub** with *"Who Is It For?"* gift picker
  - **Slide-Out Cart Drawer**, simulated **Razorpay/UPI/COD Demo Payment Gateway**, **Account & Referral Hub**, and **Liquid + Optional Gemini Concierge Bot**
- `docs/` — Executive presentation narrative, Shopify Admin & code implementation guide, and Gemini image/video creative prompt playbooks.
- `Images/` — Brand logo, campaign photography, and MP4 reveal/reel creatives.

## Run Local Storefront Preview

```bash
node preview/server.mjs
```

Open `http://127.0.0.1:4173/` in your browser.
