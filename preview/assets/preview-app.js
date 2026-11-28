/**
 * FIKN Preview Application Shell
 * Shared Header, Slide-Out Cart Drawer, Liquid-AI Concierge Bot, Footer & Catalog Helpers
 */
(function () {
  'use strict';

  const CART_KEY = 'fikn_demo_cart_v1';
  let catalogCache = null;

  async function loadCatalog() {
    if (catalogCache) return catalogCache;
    const res = await fetch('data/catalog.json');
    catalogCache = await res.json();
    return catalogCache;
  }

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }

  async function addToCart(handle, qty = 1) {
    const catalog = await loadCatalog();
    const product = catalog.products.find((p) => p.handle === handle);
    if (!product) return;
    const cart = getCart();
    const existing = cart.find((item) => item.handle === handle);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        handle: product.handle,
        title: product.title,
        subtitle: product.subtitle,
        volume: product.volume,
        price: product.price,
        image: product.image,
        qty
      });
    }
    saveCart(cart);
    await renderCart();
    openDrawer();
  }

  async function updateQty(handle, delta) {
    let cart = getCart();
    cart = cart
      .map((item) => (item.handle === handle ? { ...item, qty: item.qty + delta } : item))
      .filter((item) => item.qty > 0);
    saveCart(cart);
    await renderCart();
  }

  function injectChrome(activePage) {
    const fonts = `
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
    `;
    document.head.insertAdjacentHTML('beforeend', fonts);

    const headerHtml = `
      <div class="fikn-announcement">
        <strong>First Order Offer:</strong> Use code <strong>FIRSTELIXIR</strong> for ₹150 off • Collector's Edition unlocks <strong>₹500 FIKN Money</strong>
      </div>
      <header class="fikn-header">
        <div class="fikn-container fikn-header__inner">
          <a href="index.html" class="fikn-logo" aria-label="FIKN Elixir House Home"><img src="assets/logo-fikn.png" alt="FIKN Demo" class="fikn-logo__img"></a>
          <nav class="fikn-nav" aria-label="Main navigation">
            <a href="collection.html" class="${activePage === 'collection' ? 'is-active' : ''}">Shop Elixirs</a>
            <a href="finder.html" class="${activePage === 'finder' ? 'is-active' : ''}">Find Your Fragrance</a>
            <a href="collectors-edition.html" class="${activePage === 'collectors' ? 'is-active' : ''}">Collector's Edition</a>
            <a href="gifting.html" class="${activePage === 'gifting' ? 'is-active' : ''}">Gifting</a>
            <a href="elixir-difference.html" class="${activePage === 'difference' ? 'is-active' : ''}">The Elixir Difference</a>
          </nav>
          <div class="fikn-header__actions">
            <a href="account.html" class="fikn-icon-btn">Account</a>
            <button type="button" class="fikn-icon-btn fikn-mobile-toggle" id="fikn-menu-btn" aria-label="Toggle Menu">Menu</button>
            <button type="button" class="fikn-icon-btn" id="fikn-open-cart" aria-label="Open Bag">
              Bag <span class="fikn-cart-count" id="fikn-cart-count">0</span>
            </button>
          </div>
        </div>
        <div class="fikn-mobile-nav" id="fikn-mobile-nav">
          <a href="collection.html">Shop Elixirs</a>
          <a href="finder.html">Find Your Fragrance</a>
          <a href="collectors-edition.html">Collector's Edition</a>
          <a href="gifting.html">Gifting Hub</a>
          <a href="elixir-difference.html">The Elixir Difference</a>
          <a href="account.html">Account, Referrals &amp; Orders</a>
          <a href="policies.html">Shipping, Returns &amp; Policies</a>
        </div>
      </header>
    `;

    const drawerHtml = `
      <div class="fikn-drawer-backdrop" id="fikn-drawer-backdrop"></div>
      <aside class="fikn-drawer" id="fikn-drawer" aria-label="Shopping Bag">
        <div class="fikn-drawer__head">
          <h3 class="fikn-h3">Your Elixir Bag</h3>
          <button type="button" class="fikn-icon-btn" id="fikn-close-cart">Close</button>
        </div>
        <div class="fikn-drawer__perk" id="fikn-drawer-perk"></div>
        <div class="fikn-drawer__body" id="fikn-drawer-body"></div>
        <div class="fikn-drawer__foot">
          <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:0.85rem;">
            <span style="color:var(--fikn-text-ash);font-size:0.84rem;">Estimated Total (Incl. Taxes)</span>
            <strong id="fikn-cart-total" style="font-size:1.15rem;">₹0</strong>
          </div>
          <a href="checkout.html" class="fikn-btn fikn-btn--brass fikn-btn--full" id="fikn-checkout-btn">Proceed to Checkout</a>
          <div class="fikn-trust-strip">
            <div>30%+ French Oils</div>
            <div>Free Prepaid &amp; COD</div>
            <div>48h Damage Cover</div>
          </div>
        </div>
      </aside>
    `;

    const botHtml = `
      <button type="button" class="fikn-bot-fab" id="fikn-bot-toggle">Elixir &amp; FIKN Money Bot</button>
      <section class="fikn-bot-panel" id="fikn-bot-panel" aria-label="FIKN Elixir & Rewards Concierge">
        <div class="fikn-bot-panel__head">
          <div>
            <strong style="font-size:0.84rem;letter-spacing:0.1em;text-transform:uppercase;">FIKN Concierge</strong>
            <span style="display:block;font-size:0.68rem;color:var(--fikn-brass);">Liquid + Optional Gemini Proxy</span>
          </div>
          <button type="button" class="fikn-icon-btn" id="fikn-bot-close" style="padding:0.3rem 0.6rem;">Close</button>
        </div>
        <div class="fikn-bot-panel__msgs" id="fikn-bot-msgs">
          <div class="fikn-bot-msg">
            Ask how to earn &amp; redeem <strong>FIKN Money</strong>, unlock <strong>first-time offers</strong>, refer friends, or layer scents across Fame, Thrill, Escape &amp; Casanova.
          </div>
        </div>
        <div class="fikn-bot-chips">
          <button type="button" class="fikn-bot-chip" data-bot-q="How do I earn FIKN Money?">How to earn FIKN Money?</button>
          <button type="button" class="fikn-bot-chip" data-bot-q="What are the first time user offers?">First-Time Offers</button>
          <button type="button" class="fikn-bot-chip" data-bot-q="How does the referral program work?">Refer &amp; Earn</button>
          <button type="button" class="fikn-bot-chip" data-bot-q="Which scents should I layer together?">Layering Blends</button>
        </div>
        <form class="fikn-bot-form" id="fikn-bot-form">
          <input type="text" id="fikn-bot-input" required placeholder="Ask about FIKN Money or scents...">
          <button type="submit" class="fikn-btn fikn-btn--brass fikn-btn--sm">Ask</button>
        </form>
      </section>
    `;

    const footerHtml = `
      <footer class="fikn-footer">
        <div class="fikn-container">
          <div class="fikn-footer__grid">
            <div>
              <a href="index.html" class="fikn-logo" aria-label="FIKN Home"><img src="assets/logo-fikn.png" alt="FIKN Demo" class="fikn-logo__img fikn-logo__img--footer"></a>
              <p style="color:var(--fikn-text-ash);font-size:0.86rem;margin-top:1rem;max-width:34ch;">
                Crafted in small batches with 30%+ French perfume oils from Grasse. A modern Indian Elixir house by Honasa Consumer Limited.
              </p>
              <form id="fikn-newsletter-form" style="display:flex;gap:0.5rem;margin-top:1.15rem;max-width:340px;">
                <input type="email" required placeholder="Enter your email" style="min-width:0;flex:1;padding:0.68rem 0.85rem;background:var(--fikn-charcoal);border:1px solid var(--fikn-border-dark-strong);color:var(--fikn-bone);font-size:0.82rem;border-radius:0;">
                <button type="submit" class="fikn-btn fikn-btn--primary fikn-btn--sm">Join</button>
              </form>
              <div id="fikn-newsletter-msg" style="font-size:0.76rem;color:var(--fikn-brass);margin-top:0.45rem;"></div>
            </div>
            <div>
              <h4>Shop Elixirs</h4>
              <ul>
                <li><a href="product.html?handle=fame">FAME — Oud Supreme</a></li>
                <li><a href="product.html?handle=thrill">THRILL — Spiced Leather</a></li>
                <li><a href="product.html?handle=escape">ESCAPE — Forest Breeze</a></li>
                <li><a href="product.html?handle=casanova">CASANOVA — Fresh Spark</a></li>
              </ul>
            </div>
            <div>
              <h4>Discovery &amp; Perks</h4>
              <ul>
                <li><a href="finder.html">Find Your Fragrance</a></li>
                <li><a href="collectors-edition.html">Collector's Edition (₹500 Credit)</a></li>
                <li><a href="gifting.html">Gifting Hub &amp; Four Play</a></li>
                <li><a href="account.html#referral-hub">Refer &amp; Earn FIKN Money</a></li>
              </ul>
            </div>
            <div>
              <h4>Policies &amp; Account</h4>
              <ul>
                <li><a href="account.html">My Account &amp; Orders</a></li>
                <li><a href="policies.html">Shipping &amp; Returns Policy</a></li>
                <li><a href="policies.html">Cancellations &amp; COD Norms</a></li>
                <li><a href="mailto:care@fikn.com">care@fikn.com • +91 92209 03388</a></li>
              </ul>
            </div>
          </div>
          <div style="margin-top:3rem;padding-top:1.5rem;border-top:1px solid var(--fikn-border-dark);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1.25rem;font-size:0.74rem;color:var(--fikn-text-ash);">
            <span>Provisional Design System • Currency: INR (₹) • Shopify Dawn 2.0</span>
            <div class="fikn-payment-strip" aria-label="Supported Payment Methods">
              <span class="fikn-pay-badge">VISA</span>
              <span class="fikn-pay-badge">Mastercard</span>
              <span class="fikn-pay-badge">AMEX</span>
              <span class="fikn-pay-badge">RuPay</span>
              <span class="fikn-pay-badge">G Pay</span>
              <span class="fikn-pay-badge">Paytm</span>
              <span class="fikn-pay-badge">UPI</span>
              <span class="fikn-pay-badge">COD</span>
            </div>
          </div>
        </div>
      </footer>
    `;

    document.body.insertAdjacentHTML('afterbegin', headerHtml);
    document.body.insertAdjacentHTML('beforeend', footerHtml + drawerHtml + botHtml);

    document.getElementById('fikn-menu-btn').addEventListener('click', () => {
      document.getElementById('fikn-mobile-nav').classList.toggle('is-open');
    });
    document.getElementById('fikn-open-cart').addEventListener('click', openDrawer);
    document.getElementById('fikn-close-cart').addEventListener('click', closeDrawer);
    document.getElementById('fikn-drawer-backdrop').addEventListener('click', closeDrawer);

    const newsletterForm = document.getElementById('fikn-newsletter-form');
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('fikn-newsletter-msg').textContent =
        'Subscribed! Use FIRSTELIXIR at checkout for ₹150 off your first 50 ml order.';
      newsletterForm.reset();
    });

    initConciergeBot();
  }

  function initConciergeBot() {
    const toggleBtn = document.getElementById('fikn-bot-toggle');
    const closeBtn = document.getElementById('fikn-bot-close');
    const panel = document.getElementById('fikn-bot-panel');
    const msgs = document.getElementById('fikn-bot-msgs');
    const form = document.getElementById('fikn-bot-form');
    const input = document.getElementById('fikn-bot-input');

    toggleBtn.addEventListener('click', () => panel.classList.toggle('is-open'));
    closeBtn.addEventListener('click', () => panel.classList.remove('is-open'));

    async function askBot(text) {
      if (!text.trim()) return;
      msgs.insertAdjacentHTML('beforeend', `<div class="fikn-bot-msg fikn-bot-msg--user">${text}</div>`);
      msgs.scrollTop = msgs.scrollHeight;

      let replyText = '';
      try {
        const res = await fetch('/api/concierge', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text })
        });
        const data = await res.json();
        replyText = (data.reply || '').replace(/\n/g, '<br>');
      } catch {
        replyText = 'Ask about FIKN Money (₹500 on Collector’s Edition), code FIRSTELIXIR, or layering blends.';
      }

      msgs.insertAdjacentHTML('beforeend', `<div class="fikn-bot-msg">${replyText}</div>`);
      msgs.scrollTop = msgs.scrollHeight;
    }

    document.querySelectorAll('[data-bot-q]').forEach((chip) => {
      chip.addEventListener('click', () => askBot(chip.dataset.botQ));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value;
      input.value = '';
      askBot(q);
    });
  }

  function openDrawer() {
    document.getElementById('fikn-drawer').classList.add('is-open');
    document.getElementById('fikn-drawer-backdrop').classList.add('is-open');
  }

  function closeDrawer() {
    document.getElementById('fikn-drawer').classList.remove('is-open');
    document.getElementById('fikn-drawer-backdrop').classList.remove('is-open');
  }

  async function renderCart() {
    const cart = getCart();
    const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
    const totalVal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    const countEl = document.getElementById('fikn-cart-count');
    if (countEl) countEl.textContent = String(totalQty);
    const totalEl = document.getElementById('fikn-cart-total');
    if (totalEl) totalEl.textContent = window.FIKN.formatINR(totalVal);

    const perkEl = document.getElementById('fikn-drawer-perk');
    if (perkEl) {
      const hasCollector = cart.some((i) => i.handle === 'collectors-edition');
      perkEl.innerHTML = hasCollector
        ? '<strong>Unlocked:</strong> Free Shipping + <strong>₹500 FIKN Money Credit</strong> • First-time code: <strong>FIRSTELIXIR</strong>'
        : '<strong>First-Time Code:</strong> Apply <strong>FIRSTELIXIR</strong> at checkout for ₹150 off';
    }

    const bodyEl = document.getElementById('fikn-drawer-body');
    if (!bodyEl) return;

    if (!cart.length) {
      bodyEl.innerHTML = `
        <div style="text-align:center;padding:2.5rem 1rem;color:var(--fikn-text-ash);">
          <p style="margin-bottom:1.25rem;">Your Elixir bag is empty.</p>
          <a href="finder.html" class="fikn-btn fikn-btn--primary fikn-btn--sm">Find Your Fragrance</a>
        </div>
      `;
      return;
    }

    const itemsHtml = cart
      .map(
        (item) => `
      <div class="fikn-cart-item">
        <img src="${item.image}" alt="${item.title}">
        <div>
          <div style="display:flex;justify-content:space-between;gap:0.5rem;">
            <strong style="font-size:0.92rem;font-weight:500;">${item.title}</strong>
            <strong>${window.FIKN.formatINR(item.price * item.qty)}</strong>
          </div>
          <div style="font-size:0.76rem;color:var(--fikn-text-ash);margin:0.2rem 0 0.65rem;">${item.subtitle} • ${item.volume}</div>
          <div class="fikn-qty-control">
            <button type="button" data-qty-handle="${item.handle}" data-delta="-1" aria-label="Decrease">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-handle="${item.handle}" data-delta="1" aria-label="Increase">+</button>
          </div>
        </div>
      </div>`
      )
      .join('');

    const hasCollector = cart.some((i) => i.handle === 'collectors-edition');
    const upsellTarget = hasCollector ? 'four-play' : 'collectors-edition';
    const upsellTitle = hasCollector ? 'Upgrade to Four Play Gift Set' : "Add Collector's Edition (3 x 8 ml)";
    const upsellSub = hasCollector ? '₹1,499 • Complete 4-scent wardrobe' : '₹1,049 • Earn ₹500 FIKN Money';

    bodyEl.innerHTML =
      itemsHtml +
      `
      <div style="margin-top:auto;padding:0.95rem;border:1px solid var(--fikn-border-dark);background:var(--fikn-ink);">
        <div style="font-size:0.66rem;letter-spacing:0.16em;text-transform:uppercase;color:var(--fikn-brass);margin-bottom:0.35rem;">Recommended Pairing</div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;">
          <div>
            <div style="font-size:0.86rem;font-weight:500;">${upsellTitle}</div>
            <div style="font-size:0.75rem;color:var(--fikn-text-ash);">${upsellSub}</div>
          </div>
          <button type="button" class="fikn-btn fikn-btn--outline fikn-btn--sm" data-upsell-add="${upsellTarget}">+ Add</button>
        </div>
      </div>`;

    bodyEl.querySelectorAll('[data-qty-handle]').forEach((btn) => {
      btn.addEventListener('click', () => updateQty(btn.dataset.qtyHandle, Number(btn.dataset.delta)));
    });
    const upBtn = bodyEl.querySelector('[data-upsell-add]');
    if (upBtn) {
      upBtn.addEventListener('click', () => addToCart(upBtn.dataset.upsellAdd, 1));
    }
  }

  function productCardHtml(p) {
    return `
      <article class="fikn-card fikn-reveal" style="--scent-accent: ${p.accent};">
        <a href="product.html?handle=${p.handle}" class="fikn-card__media">
          <span class="fikn-badge">${p.badge}</span>
          <img src="${p.image}" alt="${p.title}" loading="lazy">
        </a>
        <div class="fikn-card__body">
          <span class="fikn-card__sub"><span class="fikn-scent-dot"></span>${p.subtitle}</span>
          <h3 class="fikn-card__title"><a href="product.html?handle=${p.handle}">${p.title}</a></h3>
          <p class="fikn-card__notes">${p.tagline}</p>
          <div class="fikn-card__footer">
            <div class="fikn-price-row">
              <span class="fikn-price">${window.FIKN.formatINR(p.price)}</span>
              <span class="fikn-mrp">${window.FIKN.formatINR(p.mrp)}</span>
              <span class="fikn-volume-tag">${p.volume}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;">
              <button type="button" class="fikn-btn fikn-btn--primary fikn-btn--sm" style="flex:1;" data-add-handle="${p.handle}">Add To Bag</button>
              <a href="product.html?handle=${p.handle}" class="fikn-link-secondary">Notes</a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function bindAddButtons(scope = document) {
    scope.querySelectorAll('[data-add-handle]').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.dataset.addHandle, 1));
    });
  }

  async function initPage(activePage) {
    injectChrome(activePage);
    await renderCart();
    window.FIKN.initAccordions();
    window.FIKN.initFragranceFinder((handle) => addToCart(handle, 1));
    window.FIKN.initGiftingPicker((handle) => addToCart(handle, 1));
    bindAddButtons();
    window.FIKN.initRevealMotion();
  }

  window.FIKNPreview = {
    loadCatalog,
    addToCart,
    productCardHtml,
    bindAddButtons,
    initPage
  };
})();
