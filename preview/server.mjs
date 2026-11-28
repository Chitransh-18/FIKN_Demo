import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const previewDir = path.join(rootDir, 'preview');
const themeAssetsDir = path.join(rootDir, 'shopify-theme', 'assets');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4'
};

const PORT = Number(process.env.PORT || 4173);

function deterministicConciergeReply(query) {
  const q = (query || '').toLowerCase();
  if (q.includes('fikn money') || q.includes('earn') || q.includes('reward') || q.includes('nector') || q.includes('credit')) {
    return 'How to earn & use FIKN Money (1 FIKN Money = ₹1 off):\n1) Existing FIKN Offer: Buy the Collector’s Edition (₹1,049) to earn ₹500 FIKN Money via Nector.\n2) Proposed Demo Loops: Refer a friend via Account → Referral Hub (Give ₹200 / Get ₹200 FIKN Money), or leave a verified wear-test photo review.\n3) Redeem directly at Checkout on your next 50 ml bottle.';
  }
  if (q.includes('first') || q.includes('offer') || q.includes('code') || q.includes('discount') || q.includes('coupon')) {
    return 'First-Time Member Offers:\n• Code FIRSTELIXIR (Proposed Demo Offer): ₹150 off your first 50 ml Elixir or Bundle.\n• Prepaid UPI Bonus (Proposed): Extra ₹50 off when paying via UPI / GPay / Paytm at checkout.\n• Collector’s Edition Loop (Existing FIKN Offer): Pay ₹1,049 for 3 × 8 ml and receive ₹500 FIKN Money toward your next full bottle.';
  }
  if (q.includes('refer') || q.includes('friend') || q.includes('invite')) {
    return 'Referral Program (Proposed Growth Experiment): Visit Account → Refer & Earn to copy your unique code (e.g., FIKN-REF200). Your friend gets ₹200 off their first order, and you unlock ₹200 FIKN Money once their order ships.';
  }
  if (q.includes('layer') || q.includes('blend') || q.includes('overlay') || q.includes('mix')) {
    return 'Signature FIKN Layering ("Overlaying") Blends:\n• Formal Day-to-Night: 2 sprays FAME + 1 spray CASANOVA\n• Bold Evening Cool-Down: 2 sprays THRILL + 1 spray ESCAPE\n• Daytime Fresh + Depth: 1 spray FAME base + 2 sprays ESCAPE\nTake the 7-step Find Your Fragrance consultation for a personalized match.';
  }
  if (q.includes('return') || q.includes('ship') || q.includes('cod') || q.includes('policy')) {
    return 'Shipping & Return Norms: Free India shipping (Prepaid & COD, 1–2 day dispatch). Sealed perfumes cannot be returned for scent preference, so try the Collector’s Edition first. Damaged/wrong deliveries are covered within 48 hours via care@fikn.com.';
  }
  return 'I am the FIKN Elixir & Rewards Concierge. Ask me about: 1) How to earn ₹500+ FIKN Money, 2) First-time user offer codes (try FIRSTELIXIR), 3) Refer & Earn rewards, or 4) Scent layering blends across Fame, Thrill, Escape & Casanova.';
}

async function handleConcierge(req, res) {
  let body = '';
  for await (const chunk of req) body += chunk;
  let message = '';
  try {
    message = JSON.parse(body || '{}').message || '';
  } catch {
    message = '';
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey && message.trim()) {
    try {
      const apiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text: 'You are FIKN Elixir Concierge. FIKN sells 4 50ml Elixirs (30%+ French oils from Grasse) at ₹1,349 (MRP ₹1,699): FAME (Oud/Cardamom/Vanilla), THRILL (Apple/Leather/Patchouli), ESCAPE (Galbanum/Mint/Sandalwood), CASANOVA (Lemon/Lavender/Moss/Vanilla). Collector Edition (3x8ml) is ₹1,049 + ₹500 FIKN Money via Nector (1 FIKN Money = ₹1). Proposed demo first-time code: FIRSTELIXIR (₹150 off). Proposed referral: Give ₹200 / Get ₹200. Keep answers under 75 words and never invent fragrance notes.'
                }
              ]
            },
            contents: [{ role: 'user', parts: [{ text: message }] }]
          })
        }
      );
      if (apiRes.ok) {
        const json = await apiRes.json();
        const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ mode: 'gemini-server-proxy', reply: text }));
          return;
        }
      }
    } catch {
      // Fall back cleanly to deterministic engine
    }
  }

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ mode: 'liquid-deterministic', reply: deterministicConciergeReply(message) }));
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (req.method === 'POST' && urlPath === '/api/concierge') {
    handleConcierge(req, res);
    return;
  }

  let cleanPath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  if (!path.extname(cleanPath) && fs.existsSync(path.join(previewDir, cleanPath + '.html'))) {
    cleanPath += '.html';
  }

  let filePath = path.join(previewDir, cleanPath);
  if (!fs.existsSync(filePath) && cleanPath.startsWith('assets/')) {
    const assetName = cleanPath.slice('assets/'.length);
    const themeAssetPath = path.join(themeAssetsDir, assetName);
    if (fs.existsSync(themeAssetPath)) {
      filePath = themeAssetPath;
    }
  }

  if (!filePath.startsWith(previewDir) && !filePath.startsWith(themeAssetsDir)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME[ext] || 'application/octet-stream';
    const range = req.headers.range;

    if (range && ext === '.mp4') {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : stats.size - 1;
      const chunkSize = end - start + 1;
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stats.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': contentType
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      'Content-Length': stats.size,
      'Accept-Ranges': 'bytes',
      'Content-Type': contentType
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`FIKN Storefront Demo running at http://127.0.0.1:${PORT}`);
});
