/**
 * FIKN Storefront Engine (Shopify Dawn-Compatible + Local Preview Mode)
 * 7-Question Fragrance Finder + Scent Layering ("Overlaying") Matrix,
 * Gifting "Who Is It For?" Picker, Reveal Observer, Accordions & Shopify AJAX Cart.
 */
(function () {
  'use strict';

  const QUIZ_QUESTIONS = [
    {
      id: 'family',
      eyebrow: 'Question 01 / 07',
      question: 'Which scent territory naturally draws you in?',
      options: [
        { label: 'Warm Oud & Amber Spice', sub: 'Resinous, magnetic, rich woods & cardamom', scores: { fame: 3, thrill: 1 } },
        { label: 'Dark Spiced Leather', sub: 'Bold leather, crisp dark fruit & patchouli', scores: { thrill: 3, fame: 1 } },
        { label: 'Clean Forest & Mint', sub: 'Green galbanum, juniper, sandalwood & musk', scores: { escape: 3, casanova: 1 } },
        { label: 'Close-Range Fresh & Musky', sub: 'Lemon spark, lavender, cedar & smooth vanilla', scores: { casanova: 3, escape: 1 } }
      ]
    },
    {
      id: 'occasion',
      eyebrow: 'Question 02 / 07',
      question: 'Where will you wear this Elixir most often?',
      options: [
        { label: 'Boardrooms, Weddings & Power Evenings', sub: 'Commanding presence in formal spaces', scores: { fame: 3, casanova: 1 } },
        { label: 'Date Nights, Lounges & Late Hours', sub: 'Intimate, provocative, high-contrast trail', scores: { thrill: 3, fame: 1 } },
        { label: 'Daily Work, Road Trips & Weekends', sub: 'Breathable crispness in Indian daytime heat', scores: { escape: 3, casanova: 1 } },
        { label: 'Morning Office Straight to Dinner', sub: 'Effortless all-day versatility across climates', scores: { casanova: 3, escape: 1 } }
      ]
    },
    {
      id: 'climate',
      eyebrow: 'Question 03 / 07',
      question: 'What temperature or setting do you dress for most?',
      options: [
        { label: 'Hot & Humid Indian Afternoons', sub: 'Needs crisp lift that stays clean in heat', scores: { escape: 3, casanova: 2 } },
        { label: 'Air-Conditioned Spaces & Mild Evenings', sub: 'Balanced warmth from desk to dinner', scores: { casanova: 2, fame: 2 } },
        { label: 'Cool Nights, Winters & Open-Air Venues', sub: 'Rich, resinous warmth that cuts night air', scores: { fame: 3, thrill: 3 } }
      ]
    },
    {
      id: 'projection',
      eyebrow: 'Question 04 / 07',
      question: 'How loud should your fragrance speak in a room?',
      options: [
        { label: 'Unmistakable Statement', sub: 'Dense sillage noticed as soon as you enter', scores: { fame: 2, thrill: 2 } },
        { label: 'Controlled Intrigue', sub: 'Magnetic within arm’s reach with dark depth', scores: { thrill: 2, casanova: 2 } },
        { label: 'Clean Aura', sub: 'Sharp, refined freshness without overpowering', scores: { escape: 2, casanova: 2 } }
      ]
    },
    {
      id: 'drydown',
      eyebrow: 'Question 05 / 07',
      question: 'Which drydown note do you enjoy hours after spraying?',
      options: [
        { label: 'Smoked Cedar, Incense & Vanilla', sub: 'Deep, warm, slightly sweet resinous finish', scores: { fame: 3, casanova: 1 } },
        { label: 'Raw Leather & Earthy Patchouli', sub: 'Textured, daring, unmistakable edge', scores: { thrill: 3 } },
        { label: 'Sandalwood, Oakmoss & Clean Musk', sub: 'Calm, skin-close woody smoothness', scores: { escape: 2, casanova: 2 } }
      ]
    },
    {
      id: 'layering',
      eyebrow: 'Question 06 / 07',
      question: 'Are you open to fragrance layering ("overlaying" two scents)?',
      options: [
        { label: 'Yes — show me a custom 2-Elixir blend', sub: 'Pair a base + top overlay for a bespoke signature', scores: {}, wantsLayering: true },
        { label: 'Keep it simple — one strong Elixir is enough', sub: 'Single-bottle signature recommendation', scores: {}, wantsLayering: false }
      ]
    },
    {
      id: 'confidence',
      eyebrow: 'Question 07 / 07',
      question: 'How would you like to start with FIKN today?',
      options: [
        { label: 'I am ready for my 50 ml full bottle', sub: 'Direct match to your primary signature (or Duo)', scores: {}, intent: 'full' },
        { label: 'Let me wear-test first before committing', sub: 'Match my profile + Collector’s Edition (₹500 Credit)', scores: {}, intent: 'discovery' }
      ]
    }
  ];

  const SCENT_PROFILES = {
    fame: {
      title: 'FIKN FAME',
      subtitle: 'Oud Supreme Elixir • 50 ml',
      accent: '#A8641F',
      price: 1349,
      mrp: 1699,
      image: 'assets/img-fame.jpg',
      url: 'product.html?handle=fame',
      reason: 'Built for commanding evening and formal presence with 30%+ French oils—cardamom, cinnamon, smoked cedarwood, guaiacwood, incense, and vanilla.',
      layerPartner: 'casanova',
      layerBase: 'FAME',
      layerTop: 'CASANOVA',
      layerRatio: '2 sprays FAME (chest/collar) + 1 spray CASANOVA (wrists/neck)',
      layerWhy: 'CASANOVA’s bright lemon and lavender lift FAME’s heavy incense, guaiacwood, and vanilla—creating an all-day formal signature that transitions effortlessly into night.'
    },
    thrill: {
      title: 'FIKN THRILL',
      subtitle: 'Spiced Leather Elixir • 50 ml',
      accent: '#7A2E22',
      price: 1349,
      mrp: 1699,
      image: 'assets/img-thrill.jpg',
      url: 'product.html?handle=thrill',
      reason: 'Engineered for after-hours intrigue—crisp apple and orange cut through aromatic mugwort into patchouli, cedarwood, and dark leather.',
      layerPartner: 'escape',
      layerBase: 'THRILL',
      layerTop: 'ESCAPE',
      layerRatio: '2 sprays THRILL (pulse points) + 1 spray ESCAPE (shirt collar)',
      layerWhy: 'ESCAPE’s galbanum, mint, and sandalwood cool down THRILL’s dark spiced leather and patchouli—ideal when wearing leather notes in warmer Indian evenings.'
    },
    escape: {
      title: 'FIKN ESCAPE',
      subtitle: 'Forest Breeze Elixir • 50 ml',
      accent: '#5E7F63',
      price: 1349,
      mrp: 1699,
      image: 'assets/img-escape.jpg',
      url: 'product.html?handle=escape',
      reason: 'Designed to thrive in warm Indian days—galbanum, juniper berry, and mint grounded by sandalwood, cedarwood, and clean musk.',
      layerPartner: 'fame',
      layerBase: 'FAME',
      layerTop: 'ESCAPE',
      layerRatio: '1 spray FAME (chest base) + 2 sprays ESCAPE (neck & wrists)',
      layerWhy: 'Sharing juniper berry and cedarwood as bridge notes, a light FAME base adds warm spice beneath ESCAPE’s crisp forest greens for extended evening depth.'
    },
    casanova: {
      title: 'FIKN CASANOVA',
      subtitle: 'Fresh Spark Elixir • 50 ml',
      accent: '#C9B8A6',
      price: 1349,
      mrp: 1699,
      image: 'assets/img-casanova.jpg',
      url: 'product.html?handle=casanova',
      reason: 'Your close-range all-day signature—bright lemon and lavender over cedarwood, jasmine, moss, and smooth vanilla.',
      layerPartner: 'thrill',
      layerBase: 'THRILL',
      layerTop: 'CASANOVA',
      layerRatio: '1 spray THRILL (jacket/chest) + 2 sprays CASANOVA (neck & wrists)',
      layerWhy: 'CASANOVA’s lavender and smooth vanilla soften THRILL’s raw leather and patchouli, giving a clean daytime opening that dries down into seductive warmth.'
    }
  };

  const GIFTING_PROFILES = {
    unsure: {
      handle: 'four-play',
      title: 'Four Play Elixir Gift Set',
      subtitle: 'All 4 Signature Elixirs • ₹1,499 (MRP ₹1,699)',
      image: 'assets/img-hero.jpg',
      reason: 'Zero guesswork for gift buyers: includes FAME, THRILL, ESCAPE, and CASANOVA in one gift-ready presentation box.'
    },
    explorer: {
      handle: 'collectors-edition',
      title: "Elixir Collector's Edition",
      subtitle: '3 × 8 ml Patented Box + ₹500 FIKN Money • ₹1,049',
      image: 'assets/img-collectors.jpg',
      reason: 'Ideal for frequent flyers or men who rotate scents—plus he receives ₹500 FIKN Money toward his favorite 50 ml bottle.'
    },
    milestone: {
      handle: 'collectors-plus-full',
      title: "Collector's Edition + 1 Full Size",
      subtitle: '24 ml Discovery + 50 ml Signature Bottle • ₹1,999',
      image: 'assets/img-collectors.jpg',
      reason: 'A substantial milestone gift: one full 50 ml statement bottle paired with the 3 × 8 ml travel case.'
    },
    formal: {
      handle: 'fame',
      title: 'FIKN FAME — 50 ml',
      subtitle: 'Oud Supreme Elixir • ₹1,349',
      image: 'assets/img-fame.jpg',
      reason: 'When you know he wears dark, warm, formal fragrances—spiced amber, cardamom, incense, and vanilla.'
    }
  };

  function formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  function initFragranceFinder(onAddToCart) {
    const roots = document.querySelectorAll('[data-fikn-quiz]');
    if (!roots.length) return;

    roots.forEach((root) => {
      let step = 0;
      const answers = [];
      const scores = { fame: 0, thrill: 0, escape: 0, casanova: 0 };
      let intent = 'full';
      let wantsLayering = true;

      function render() {
        if (step < QUIZ_QUESTIONS.length) {
          const q = QUIZ_QUESTIONS[step];
          const pct = Math.round(((step + 1) / QUIZ_QUESTIONS.length) * 100);
          root.innerHTML = `
            <div class="fikn-quiz-progress"><div class="fikn-quiz-progress__fill" style="width:${pct}%"></div></div>
            <span class="fikn-eyebrow">${q.eyebrow}</span>
            <h3 class="fikn-h2" style="margin-top:0.5rem;">${q.question}</h3>
            <div class="fikn-quiz-options">
              ${q.options
                .map(
                  (opt, idx) => `
                <button type="button" class="fikn-quiz-option" data-opt-idx="${idx}">
                  <strong>${opt.label}</strong>
                  <span>${opt.sub}</span>
                </button>`
                )
                .join('')}
            </div>
            ${step > 0 ? `<div style="margin-top:1.5rem;"><button type="button" class="fikn-link-secondary" data-quiz-back>Previous Question</button></div>` : ''}
          `;

          root.querySelectorAll('[data-opt-idx]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const chosen = q.options[Number(btn.dataset.optIdx)];
              answers[step] = chosen;
              if (chosen.intent) intent = chosen.intent;
              if (typeof chosen.wantsLayering === 'boolean') wantsLayering = chosen.wantsLayering;
              Object.entries(chosen.scores || {}).forEach(([k, v]) => {
                scores[k] = (scores[k] || 0) + v;
              });
              step += 1;
              render();
            });
          });

          const backBtn = root.querySelector('[data-quiz-back]');
          if (backBtn) {
            backBtn.addEventListener('click', () => {
              step -= 1;
              const prev = answers[step];
              if (prev && prev.scores) {
                Object.entries(prev.scores).forEach(([k, v]) => {
                  scores[k] = Math.max(0, (scores[k] || 0) - v);
                });
              }
              render();
            });
          }
        } else {
          const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
          const topKey = sorted[0][0];
          const match = SCENT_PROFILES[topKey];
          const partner = SCENT_PROFILES[match.layerPartner];
          const showCollectorsFirst = intent === 'discovery' && topKey !== 'casanova';

          const layeringCardHtml = wantsLayering
            ? `
            <div style="margin-top:1.5rem;padding:1.25rem;background:var(--fikn-ink);border:1px solid var(--fikn-border-dark);border-left:2px solid var(--fikn-brass);">
              <span class="fikn-eyebrow">Recommended Layering ("Overlaying") Blend</span>
              <h4 style="font-family:var(--fikn-font-display);font-size:1.45rem;font-weight:400;margin:0.35rem 0 0.5rem;">
                ${match.layerBase} (Base) + ${match.layerTop} (Overlay)
              </h4>
              <p style="font-size:0.82rem;color:var(--fikn-brass);margin:0 0 0.5rem;"><strong>How to apply:</strong> ${match.layerRatio}</p>
              <p style="font-size:0.84rem;color:var(--fikn-text-ash);margin:0 0 1rem;">${match.layerWhy}</p>
              <button type="button" class="fikn-btn fikn-btn--primary fikn-btn--sm" data-quiz-duo="${topKey},${match.layerPartner}">
                Add Layering Duo (2 × 50 ml) — ${formatINR(match.price + partner.price)}
              </button>
            </div>`
            : '';

          root.innerHTML = `
            <div class="fikn-quiz-progress"><div class="fikn-quiz-progress__fill" style="width:100%"></div></div>
            <span class="fikn-eyebrow">Your Consultation Result</span>
            <div class="fikn-grid-2" style="margin-top:1.25rem;gap:2.25rem;align-items:start;">
              <div class="fikn-card__media" style="border:1px solid var(--fikn-border-dark);border-top:2px solid ${match.accent};">
                <img src="${match.image}" alt="${match.title}">
              </div>
              <div>
                <h3 class="fikn-h2">${match.title}</h3>
                <p style="color:${match.accent};font-size:0.78rem;letter-spacing:0.16em;text-transform:uppercase;margin:0.45rem 0 1rem;">${match.subtitle}</p>
                <p style="color:var(--fikn-text-ash);margin:0 0 1.25rem;">${match.reason}</p>
                <div class="fikn-price-row" style="margin-bottom:1.25rem;">
                  <span class="fikn-price">${formatINR(match.price)}</span>
                  <span class="fikn-mrp">${formatINR(match.mrp)}</span>
                  <span class="fikn-volume-tag">Free India Shipping</span>
                </div>
                <div style="display:grid;gap:0.85rem;justify-items:start;">
                  ${
                    showCollectorsFirst
                      ? `<button type="button" class="fikn-btn fikn-btn--brass fikn-btn--full" data-quiz-add="collectors-edition">Start With Collector's Edition (${formatINR(1049)} • ₹500 Credit)</button>
                         <button type="button" class="fikn-btn fikn-btn--primary fikn-btn--full" data-quiz-add="${topKey}">Add Full 50 ml ${match.title} (${formatINR(match.price)})</button>`
                      : `<button type="button" class="fikn-btn fikn-btn--brass fikn-btn--full" data-quiz-add="${topKey}">Add ${match.title} to Bag — ${formatINR(match.price)}</button>
                         <button type="button" class="fikn-btn fikn-btn--outline fikn-btn--full" data-quiz-add="collectors-edition">Test First With Collector's Edition (${formatINR(1049)})</button>`
                  }
                  <div style="display:flex;gap:1.5rem;align-items:center;margin-top:0.25rem;">
                    <a href="${match.url}" class="fikn-link-secondary">View Scent Pyramid</a>
                    <button type="button" class="fikn-link-secondary" data-quiz-reset>Retake Finder</button>
                  </div>
                </div>
                ${layeringCardHtml}
              </div>
            </div>
          `;

          root.querySelectorAll('[data-quiz-add]').forEach((btn) => {
            btn.addEventListener('click', () => onAddToCart(btn.dataset.quizAdd));
          });
          const duoBtn = root.querySelector('[data-quiz-duo]');
          if (duoBtn) {
            duoBtn.addEventListener('click', async () => {
              const [a, b] = duoBtn.dataset.quizDuo.split(',');
              await onAddToCart(a);
              await onAddToCart(b);
            });
          }
          root.querySelector('[data-quiz-reset]').addEventListener('click', () => {
            step = 0;
            intent = 'full';
            wantsLayering = true;
            Object.keys(scores).forEach((k) => (scores[k] = 0));
            render();
          });
        }
      }

      render();
    });
  }

  function initGiftingPicker(onAddToCart) {
    const roots = document.querySelectorAll('[data-fikn-gifting-picker]');
    if (!roots.length) return;

    roots.forEach((root) => {
      const options = [
        { key: 'unsure', label: "I don't know his scent preference", sub: 'Zero-guesswork gift covering all 4 profiles' },
        { key: 'explorer', label: 'He travels often or rotates scents', sub: 'Patented 3 × 8 ml pocket loadout + ₹500 credit' },
        { key: 'milestone', label: 'Milestone birthday, anniversary or wedding', sub: 'Collector’s box + 1 full 50 ml statement bottle' },
        { key: 'formal', label: 'He prefers bold, formal evening scents', sub: 'Single 50 ml Oud Supreme bottle (FAME)' }
      ];

      function renderResult(key) {
        const rec = GIFTING_PROFILES[key];
        const out = root.querySelector('[data-gift-result]');
        if (!out) return;
        out.innerHTML = `
          <div class="fikn-grid-2" style="margin-top:1.75rem;gap:2rem;padding-top:1.75rem;border-top:1px solid var(--fikn-border-dark);">
            <div class="fikn-card__media" style="border:1px solid var(--fikn-border-dark);">
              <img src="${rec.image}" alt="${rec.title}">
            </div>
            <div>
              <span class="fikn-eyebrow">Recommended Gift</span>
              <h3 class="fikn-h2" style="margin-top:0.45rem;">${rec.title}</h3>
              <p style="color:var(--fikn-brass);font-size:0.78rem;letter-spacing:0.14em;text-transform:uppercase;margin:0.4rem 0 1rem;">${rec.subtitle}</p>
              <p style="color:var(--fikn-text-ash);margin:0 0 1.5rem;">${rec.reason}</p>
              <div style="display:flex;flex-wrap:wrap;gap:1.25rem;align-items:center;">
                <button type="button" class="fikn-btn fikn-btn--brass" data-gift-add="${rec.handle}">Add Gift To Bag</button>
                <a href="product.html?handle=${rec.handle}" class="fikn-link-secondary">Inspect Details</a>
              </div>
            </div>
          </div>
        `;
        out.querySelector('[data-gift-add]').addEventListener('click', () => onAddToCart(rec.handle));
      }

      root.innerHTML = `
        <span class="fikn-eyebrow">Who Is It For?</span>
        <h3 class="fikn-h2" style="margin-top:0.45rem;">Match the Gift to the Recipient</h3>
        <div class="fikn-quiz-options">
          ${options
            .map(
              (o, i) => `
            <button type="button" class="fikn-quiz-option ${i === 0 ? 'is-selected' : ''}" data-gift-key="${o.key}">
              <strong>${o.label}</strong>
              <span>${o.sub}</span>
            </button>`
            )
            .join('')}
        </div>
        <div data-gift-result></div>
      `;

      root.querySelectorAll('[data-gift-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('[data-gift-key]').forEach((b) => b.classList.remove('is-selected'));
          btn.classList.add('is-selected');
          renderResult(btn.dataset.giftKey);
        });
      });

      renderResult('unsure');
    });
  }

  function initAccordions() {
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.fikn-faq-trigger');
      if (!trigger) return;
      const item = trigger.closest('.fikn-faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  }

  function initRevealMotion() {
    const els = document.querySelectorAll('.fikn-reveal');
    if (!els.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
  }

  async function shopifyAddVariant(variantId, quantity) {
    const res = await fetch('/cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: Number(variantId), quantity: quantity || 1 })
    });
    if (!res.ok) throw new Error('Shopify cart add failed');
    return res.json();
  }

  function initSprayOpening() {
    const hero = document.getElementById('fikn-hero-opening');
    const canvas = document.getElementById('fikn-spray-canvas');
    const bottle = document.getElementById('fikn-spray-bottle');
    const heroVideo = document.getElementById('fikn-hero-video');
    if (!hero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hero.classList.add('is-stage-reveal');
      return;
    }

    // Video-backed Reveal Hero mode (e.g., Reveal_Video.mp4)
    if (heroVideo && !canvas) {
      let revealTimer = 0;
      const playReveal = () => {
        clearTimeout(revealTimer);
        hero.classList.remove('is-stage-reveal');
        void hero.offsetWidth;
        heroVideo.currentTime = 0;
        heroVideo.play().catch(() => {});
        revealTimer = setTimeout(() => {
          hero.classList.add('is-stage-reveal');
        }, 2400);
      };
      playReveal();
      const replayBtn = document.getElementById('fikn-replay-spray');
      if (replayBtn) replayBtn.addEventListener('click', playReveal);
      return;
    }

    if (!canvas) {
      hero.classList.add('is-stage-reveal');
      return;
    }

    const ctx = canvas.getContext('2d');
    let rafId = 0;

    function resize() {
      canvas.width = hero.clientWidth;
      canvas.height = hero.clientHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function getNozzleOrigin() {
      const heroRect = hero.getBoundingClientRect();
      if (bottle) {
        const bRect = bottle.getBoundingClientRect();
        return {
          x: bRect.left - heroRect.left + bRect.width * 0.479,
          y: bRect.top - heroRect.top + bRect.height * 0.334
        };
      }
      return { x: canvas.width * 0.76, y: canvas.height * 0.29 };
    }

    function runSequence() {
      cancelAnimationFrame(rafId);
      hero.classList.remove('is-stage-reveal', 'is-stage-spray', 'is-cap-off');
      void hero.offsetWidth;
      hero.classList.add('is-stage-spray');

      const droplets = [];
      const clouds = [];

      function spawnFullScreenMist(dropletCount, cloudCount) {
        const origin = getNozzleOrigin();
        const spreadScale = Math.max(1.0, canvas.width / 1100);

        for (let i = 0; i < dropletCount; i++) {
          // Wide fan sweeping from exposed atomizer nozzle across entire viewport
          const angle = Math.PI + (Math.random() - 0.54) * 1.12;
          const speed = (6 + Math.random() * 19) * spreadScale;
          droplets.push({
            x: origin.x,
            y: origin.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed * 0.72,
            r: 0.9 + Math.random() * 3.2,
            alpha: 0.42 + Math.random() * 0.55,
            decay: 0.0042 + Math.random() * 0.0045,
            gold: Math.random() > 0.3
          });
        }

        for (let c = 0; c < cloudCount; c++) {
          const angle = Math.PI + (Math.random() - 0.52) * 0.98;
          const speed = (5 + Math.random() * 14) * spreadScale;
          clouds.push({
            x: origin.x,
            y: origin.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed * 0.65,
            r: 26 + Math.random() * 52,
            grow: 0.65 + Math.random() * 0.9,
            alpha: 0.055 + Math.random() * 0.05,
            decay: 0.00055 + Math.random() * 0.00045,
            warm: Math.random() > 0.35
          });
        }
      }

      const start = performance.now();
      let capOff = false;
      let pulse1 = false;
      let pulse2 = false;
      let pulse3 = false;
      let revealed = false;

      function tick(now) {
        const elapsed = now - start;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Step 1: Lift cap off at 180ms to reveal metallic atomizer nozzle
        if (elapsed > 180 && !capOff) {
          hero.classList.add('is-cap-off');
          capOff = true;
        }
        // Step 2: Fire spray pulses from exposed nozzle
        if (elapsed > 560 && !pulse1) {
          spawnFullScreenMist(185, 22);
          pulse1 = true;
        }
        if (elapsed > 770 && !pulse2) {
          spawnFullScreenMist(160, 20);
          pulse2 = true;
        }
        if (elapsed > 980 && !pulse3) {
          spawnFullScreenMist(140, 18);
          pulse3 = true;
        }
        // Step 3: Reveal hero copy after ~2.4s of full-screen mist spread
        if (elapsed > 2450 && !revealed) {
          hero.classList.add('is-stage-reveal');
          revealed = true;
        }

        for (let i = clouds.length - 1; i >= 0; i--) {
          const c = clouds[i];
          c.x += c.vx;
          c.y += c.vy;
          c.vx *= 0.972;
          c.vy *= 0.972;
          c.r += c.grow;
          c.alpha -= c.decay;
          if (c.alpha <= 0) {
            clouds.splice(i, 1);
            continue;
          }
          const grad = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
          if (c.warm) {
            grad.addColorStop(0, `rgba(198, 162, 102, ${c.alpha})`);
            grad.addColorStop(1, 'rgba(198, 162, 102, 0)');
          } else {
            grad.addColorStop(0, `rgba(243, 239, 232, ${c.alpha * 0.85})`);
            grad.addColorStop(1, 'rgba(243, 239, 232, 0)');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = droplets.length - 1; i >= 0; i--) {
          const p = droplets[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.976;
          p.vy = p.vy * 0.976 + 0.015;
          p.alpha -= p.decay;
          if (p.alpha <= 0) {
            droplets.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.gold
            ? `rgba(214, 178, 114, ${p.alpha})`
            : `rgba(243, 239, 232, ${p.alpha * 0.8})`;
          ctx.fill();
        }

        if (elapsed < 5200 || droplets.length > 0 || clouds.length > 0) {
          rafId = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    runSequence();
    const replayBtn = document.getElementById('fikn-replay-spray');
    if (replayBtn) {
      replayBtn.addEventListener('click', runSequence);
    }
  }

  function triggerPdpMist(stageId, canvasId) {
    const stage = document.getElementById(stageId);
    const canvas = document.getElementById(canvasId);
    if (!stage || !canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    canvas.width = stage.clientWidth;
    canvas.height = stage.clientHeight;
    const ox = canvas.width * 0.478;
    const oy = canvas.height * 0.334;
    const drops = [];
    for (let i = 0; i < 160; i++) {
      const ang = Math.PI + (Math.random() - 0.55) * 1.1;
      const spd = 3.5 + Math.random() * 9.5;
      drops.push({
        x: ox, y: oy,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd * 0.72,
        r: 1 + Math.random() * 2.8, a: 0.55 + Math.random() * 0.4,
        warm: Math.random() > 0.35
      });
    }
    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.x += d.vx; d.y += d.vy;
        d.vx *= 0.968; d.vy = d.vy * 0.968 + 0.02;
        d.a -= 0.011;
        if (d.a <= 0) { drops.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.warm ? `rgba(198, 130, 88, ${d.a})` : `rgba(243, 239, 232, ${d.a * 0.75})`;
        ctx.fill();
      }
      if (drops.length) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(frame);
  }

  window.FIKN = {
    formatINR,
    initFragranceFinder,
    initGiftingPicker,
    initAccordions,
    initRevealMotion,
    initSprayOpening,
    triggerPdpMist,
    shopifyAddVariant
  };
})();
