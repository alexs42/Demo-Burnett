/**
 * Burnett Lab Demo Server
 * Serves 4 theme variants on localhost:4500
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 4500;
const SITE_DIR = __dirname;

const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf'
};

const LANDING_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Burnett Lab — 4 Design Variants</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:wght@400;500&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'DM Sans', sans-serif;
      background: #0C0E12;
      color: #E2E8F0;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }
    h1 {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      letter-spacing: -0.02em;
    }
    .subtitle {
      color: #8B5CF6;
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
    }
    .meta {
      color: #64748B;
      font-size: 0.9rem;
      margin-bottom: 3rem;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
      max-width: 1200px;
      width: 100%;
    }
    .card {
      background: #181B22;
      border: 1px solid rgba(139,92,246,0.15);
      border-radius: 16px;
      padding: 2rem;
      text-decoration: none;
      color: #E2E8F0;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }
    .card:hover {
      transform: translateY(-6px);
      box-shadow: 0 20px 60px rgba(139,92,246,0.15);
      border-color: rgba(139,92,246,0.4);
    }
    .card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
    }
    .card:nth-child(1)::before { background: linear-gradient(90deg, #006A96, #2DD4BF); }
    .card:nth-child(2)::before { background: linear-gradient(90deg, #8B5CF6, #06B6D4); }
    .card:nth-child(3)::before { background: linear-gradient(90deg, #182B49, #C41230); }
    .card:nth-child(4)::before { background: linear-gradient(90deg, #B87333, #1B4332); }
    .card-label {
      font-family: 'DM Sans', sans-serif;
      font-size: 0.75rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: #64748B;
      margin-bottom: 0.5rem;
    }
    .card h2 {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 1.4rem;
      font-weight: 600;
      margin-bottom: 0.75rem;
    }
    .card p {
      color: #94A3B8;
      font-size: 0.9rem;
      line-height: 1.5;
      margin-bottom: 1rem;
    }
    .card .fonts {
      font-size: 0.8rem;
      color: #64748B;
    }
    .card .swatch {
      display: flex;
      gap: 0.35rem;
      margin-top: 0.75rem;
    }
    .card .swatch span {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 2px solid rgba(255,255,255,0.1);
    }
    .pages {
      margin-top: 3rem;
      text-align: center;
      color: #64748B;
      font-size: 0.85rem;
    }
    .pages a {
      color: #8B5CF6;
      text-decoration: none;
      margin: 0 0.5rem;
    }
    .pages a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <h1>Burnett Lab</h1>
  <div class="subtitle">Dr. Lindsey A. Burnett, MD, PhD &mdash; UC San Diego</div>
  <div class="meta">4 design variants &middot; 5 pages &middot; 37 verified publications &middot; switchable via ?theme=A|B|C|D</div>

  <div class="grid">
    <a class="card" href="/index.html?theme=A">
      <div class="card-label">Variant A</div>
      <h2>Pacific Biomedical</h2>
      <p>Warm coastal palette with UCSD navy, teal accents, and sandy undertones. Playfair Display + Inter.</p>
      <div class="fonts">Serif headings, sans-serif body</div>
      <div class="swatch">
        <span style="background:#006A96"></span>
        <span style="background:#2DD4BF"></span>
        <span style="background:#F5F0E8"></span>
        <span style="background:#B87333"></span>
      </div>
    </a>
    <a class="card" href="/index.html?theme=B">
      <div class="card-label">Variant B</div>
      <h2>Neon Anatomy</h2>
      <p>Dark mode with electric violet, cyan, and gold accents. Space Grotesk + DM Sans. Futuristic and bold.</p>
      <div class="fonts">Geometric headings, clean body</div>
      <div class="swatch">
        <span style="background:#8B5CF6"></span>
        <span style="background:#06B6D4"></span>
        <span style="background:#0C0E12"></span>
        <span style="background:#FBBF24"></span>
      </div>
    </a>
    <a class="card" href="/index.html?theme=C">
      <div class="card-label">Variant C</div>
      <h2>Clinical Precision</h2>
      <p>Clean white background with UCSD Triton navy and cardinal red. Source Serif 4 + DM Sans. Professional.</p>
      <div class="fonts">Transitional serif headings, sans body</div>
      <div class="swatch">
        <span style="background:#182B49"></span>
        <span style="background:#C41230"></span>
        <span style="background:#FAFBFC"></span>
        <span style="background:#006A96"></span>
      </div>
    </a>
    <a class="card" href="/index.html?theme=D">
      <div class="card-label">Variant D</div>
      <h2>Renaissance Scholar</h2>
      <p>Warm parchment with walnut, copper, and forest green. Crimson Pro + Source Sans 3. Scholarly warmth.</p>
      <div class="fonts">Old-style serif headings, humanist body</div>
      <div class="swatch">
        <span style="background:#B87333"></span>
        <span style="background:#1B4332"></span>
        <span style="background:#F8F4ED"></span>
        <span style="background:#2C1810"></span>
      </div>
    </a>
  </div>

  <div class="pages">
    Pages: <a href="/index.html?theme=B">Home</a> &middot;
    <a href="/people.html?theme=B">People</a> &middot;
    <a href="/publications.html?theme=B">Publications</a> &middot;
    <a href="/opportunities.html?theme=B">Opportunities</a> &middot;
    <a href="/news.html?theme=B">News</a>
  </div>
</body>
</html>`;

const server = http.createServer(function(req, res) {
  const parsedUrl = new URL(req.url, 'http://localhost');
  let pathname = parsedUrl.pathname;

  // Landing page
  if (pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(LANDING_PAGE);
    return;
  }

  // Resolve file
  let filePath = path.join(SITE_DIR, pathname);

  // Security: prevent directory traversal
  if (!filePath.startsWith(SITE_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  // Don't serve server.js itself
  if (path.basename(filePath) === 'server.js') {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }

  fs.stat(filePath, function(err, stat) {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 Not Found</h1>');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType + (contentType.startsWith('text/') ? '; charset=utf-8' : ''),
      'Cache-Control': 'no-cache'
    });

    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, function() {
  console.log('');
  console.log('  Burnett Lab — 4 Design Variants');
  console.log('  ================================');
  console.log('');
  console.log('  Landing page:  http://localhost:' + PORT + '/');
  console.log('');
  console.log('  Variant A (Pacific Biomedical):    http://localhost:' + PORT + '/index.html?theme=A');
  console.log('  Variant B (Neon Anatomy):          http://localhost:' + PORT + '/index.html?theme=B');
  console.log('  Variant C (Clinical Precision):    http://localhost:' + PORT + '/index.html?theme=C');
  console.log('  Variant D (Renaissance Scholar):   http://localhost:' + PORT + '/index.html?theme=D');
  console.log('');
  console.log('  Pages: Home | People | Publications | Opportunities | News');
  console.log('');
});
