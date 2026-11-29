// TEMPORARY maintenance page (issue #1). Plain route handler: it renders outside the
// root layout, so it needs no database. Revert this file and the proxy.js rewrite
// before/when PR #2 merges.

const html = `<!doctype html>
<html lang="el">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>George Athens Taxi | Αναβάθμιση / Upgrading</title>
<link rel="icon" href="/favicon.ico">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet">
<style>
  :root { --azure:#1E6091; --azure-dark:#184E77; --green:#52B69A; --sand:#D4A373; --parchment:#F8F9FA; --ink:#343A40; }
  * { box-sizing:border-box; margin:0; padding:0; }
  body { min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px 16px;
    background:var(--parchment); color:var(--ink); font-family:'Inter',sans-serif; line-height:1.6; }
  .card { width:100%; max-width:560px; background:#fff; border-radius:16px; padding:40px 28px; text-align:center;
    box-shadow:0 10px 40px rgba(24,78,119,.12); border-top:6px solid var(--azure); }
  img.logo { max-width:220px; width:70%; height:auto; margin-bottom:24px; }
  h1 { font-family:'Playfair Display',serif; color:var(--azure-dark); font-size:1.6rem; margin-bottom:8px; }
  p { margin-bottom:6px; }
  .sep { width:60px; height:3px; background:var(--sand); margin:24px auto; border-radius:2px; }
  .contact { margin-top:28px; display:flex; flex-direction:column; gap:12px; }
  .contact a { display:block; padding:14px 16px; border-radius:10px; text-decoration:none; font-weight:600; min-height:48px; }
  .wa { background:#25D366; color:#fff; }
  .tel { background:var(--azure); color:#fff; }
  .mail { background:var(--parchment); color:var(--azure-dark); border:1px solid #dee2e6; word-break:break-all; }
  .small { font-size:.9rem; color:#6c757d; margin-top:20px; }
</style>
</head>
<body>
<main class="card">
  <img class="logo" src="/logos/logo_option_1.png" alt="George Papatheodorou Taxi Transfer &amp; Tours">
  <h1>Αναβαθμίζουμε τον ιστότοπο</h1>
  <p>Θα είμαστε ξανά online σύντομα. Ευχαριστούμε για την υπομονή σας!</p>
  <div class="sep"></div>
  <h1>We're upgrading our website</h1>
  <p>We'll be back online shortly. Thank you for your patience!</p>
  <div class="contact">
    <p class="small">Για κρατήσεις / For bookings:</p>
    <a class="wa" href="https://wa.me/306944466259">WhatsApp: +30 694 446 6259</a>
    <a class="tel" href="tel:+306944466259">Τηλέφωνο / Phone: +30 694 446 6259</a>
    <a class="mail" href="mailto:gpapathe77@gmail.com">gpapathe77@gmail.com</a>
  </div>
</main>
</body>
</html>`;

export function GET() {
  return new Response(html, {
    status: 503,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Retry-After': '86400',
      'Cache-Control': 'no-store',
    },
  });
}
