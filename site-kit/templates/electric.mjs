// electric.mjs: long-form, conversion-first template for trades businesses on the CCC engine.
// Uses engine/premium2.(css|js) untouched (Lenis, reveals, split lines, cursor, grain, footer aurora + dots)
// and layers: power-on loader, clip-expand hero, scroll-lit copy, circuit-line promises,
// cursor-preview services, draggable review marquee, proof-backed FAQ, quote form that emails RME in the background (Web3Forms).
import { readFileSync } from 'node:fs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');

const I = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.2 2 4.8 13.4h6l-1.2 8.6 8.6-11.6h-6.2z" fill="currentColor"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.6 2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5L2.5 9.4l6.6-.8z" fill="currentColor"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5h17v11h-17z M3.5 7l8.5 6.5L20.5 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z M12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21z" fill="currentColor"/></svg>',
  g: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>',
};
const stars = (n = 5) => `<span class="stars" role="img" aria-label="${n} out of 5 stars">${'<svg><use href="#i-star"/></svg>'.repeat(n)}</span>`;
const G = '<svg viewBox="0 0 48 48" aria-hidden="true"><use href="#i-g"/></svg>';
const sprite = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-star" viewBox="0 0 24 24"><path d="m12 2.6 2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5L2.5 9.4l6.6-.8z" fill="currentColor"/></symbol><symbol id="i-g" viewBox="0 0 48 48">${I.g.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</symbol></svg>`;

export const page = (c) => {
  const B = c.biz;
  const L = JSON.parse(readFileSync(`work/${c.slug}/svg/logo.json`, 'utf8'));
  const logoSym = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="logo-full" viewBox="${L.full.vb}"><g transform="${L.full.tr}"><path class="lg-d" d="${L.full.dark[0]}"/><path class="lg-g" d="${L.full.green[0]}"/></g></symbol></svg>`;
  const [, , lw, lh] = L.full.vb.split(' ');
  const logo = (cls = '') => `<svg class="logo ${cls}" viewBox="0 0 ${lw} ${lh}" role="img" aria-label="${esc(B.name)}"><use href="#logo-full"/></svg>`;
  const markFav = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${L.mark.vb}"><g transform="${L.mark.tr}"><path fill="#2b2f2b" d="${L.mark.dark[0]}"/><path fill="#5a9a46" d="${L.mark.green[0]}"/></g></svg>`)}`;
  const callBtn = (cls = '', label = `Call ${B.owner.split(' ')[0]} · ${B.phone}`) => `<a class="btn btn-call ${cls}" href="tel:${B.tel}" data-magnetic>${I.phone}<span>${label}</span></a>`;
  const reviewCard = (r) => `<article class="rv-card"><header>${stars()}<span class="rv-g">${G}</span></header><p>“${esc(r.q)}”</p><div class="rv-by"><span class="rv-av">${esc(r.by.replace(/[^A-Za-z]/g, '').charAt(0))}</span><span><b>${esc(r.by)}</b><small>${esc(r.t)}</small></span></div></article>`;
  const proofBox = (list) => `<div class="proof">${list.map((r) => `<figure class="pq"><q>${esc(r.q)}</q><figcaption class="by">${stars()}<span>${esc(r.by)}, Google review</span></figcaption></figure>`).join('')}</div>`;
  /* ---- Google review cards (biggest-worries section only): short, wide, stacked ---- */
  const gCard = (r) => { const [meta = '', , hl] = c.gmeta[r.by] || []; let q = esc(r.q); if (hl) q = q.replace(esc(hl), `<mark>${esc(hl)}</mark>`);
    return `<article class="gr"><p>“${q}”</p><div class="gr-f"><span class="gr-av" aria-hidden="true">${esc(r.by.replace(/[^A-Za-z]/g, '').charAt(0))}</span><span class="gr-who"><b>${esc(r.by)}</b><small>${/Local Guide/.test(meta) ? 'Local Guide · ' : ''}Google review</small></span>${stars()}<span class="gr-g" title="Google review">${G}</span></div></article>`; };
  const gProof = (list) => `<div class="gproof">${list.map(gCard).join('')}</div>`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'Electrician', name: B.name, url: B.url, telephone: B.tel, email: B.email,
    image: 'https://rmaddockelectric.ca/assets/og-card.jpg', founder: B.owner,
    address: { '@type': 'PostalAddress', streetAddress: B.street, addressLocality: B.city, addressRegion: B.region, postalCode: B.postal, addressCountry: 'CA' },
    areaServed: ['Morden', 'Winkler', 'Southern Manitoba'],
    openingHours: 'Mo-Fr 08:00-17:00', sameAs: [B.instagram, B.facebook],
  };

  return `<!DOCTYPE html><html lang="en-CA"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<meta name="theme-color" content="#1b1f1b">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(c.title)}"><meta property="og:description" content="${esc(c.description)}"><meta property="og:site_name" content="${esc(B.name)}"><meta property="og:url" content="https://rmaddockelectric.ca/">
<meta property="og:image" content="https://rmaddockelectric.ca/assets/og-card.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="RMaddock Electric. The electrician who actually shows up. Rated 5.0 on Google.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${c.font}&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/hero-sign.webp" imagesrcset="assets/hero-sign-sm.webp 1200w, assets/hero-sign.webp 2400w" imagesizes="100vw">
<link rel="stylesheet" href="_shared/premium2.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
html body{cursor:auto}.cur,.cur-r{display:none!important}
:root{--bg:${c.bg};--bg2:${c.bg2};--ink:${c.ink};--muted:${c.muted};--dim:${c.dim};--accent:${c.accent};--brand:${c.brand};
  --hair:color-mix(in srgb,var(--ink) 11%,transparent);--hair2:color-mix(in srgb,var(--ink) 20%,transparent);
  --glow:color-mix(in srgb,var(--accent) 45%,transparent);
  --disp:'Archivo',system-ui,sans-serif;--serif:'Instrument Serif',Georgia,serif;--sans:'Archivo',system-ui,sans-serif;
  --gut:clamp(16px,4vw,56px);--max:1240px;--ease:cubic-bezier(.16,1,.3,1);--navh:76px}
html{background:var(--bg)}
body{background:transparent;color:var(--ink);font-family:var(--sans);font-weight:400;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden;overflow-x:clip;font-stretch:100%}
body::before{content:"";position:fixed;inset:-12%;z-index:-2;pointer-events:none;background:
  radial-gradient(60% 50% at 50% -8%,oklch(0.42 0.09 148 / 0.272),transparent 70%),
  radial-gradient(45% 55% at 105% 60%,oklch(0.38 0.07 165 / 0.238),transparent 70%),
  radial-gradient(55% 45% at -5% 95%,oklch(0.4 0.08 135 / 0.221),transparent 70%);
  animation:mesh 26s ease-in-out infinite}
/* drifting green glows: each blob drifts on its own loop and slides at its own speed as you scroll */
.hue{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;--p:0}
.hue i{position:absolute;border-radius:50%;will-change:transform}
.hue i:nth-child(1){width:78vmax;height:78vmax;left:-26vmax;top:-30vmax;background:radial-gradient(closest-side,oklch(0.56 0.15 145 / 0.17),oklch(0.5 0.12 145 / 0.06) 55%,transparent);translate:0 calc(var(--p) * 60vh);animation:hd1 34s ease-in-out infinite alternate}
.hue i:nth-child(2){width:64vmax;height:64vmax;right:-24vmax;top:10vh;background:radial-gradient(closest-side,oklch(0.52 0.11 168 / 0.145),oklch(0.46 0.08 168 / 0.051) 55%,transparent);translate:0 calc(var(--p) * -40vh);animation:hd2 41s ease-in-out infinite alternate}
.hue i:nth-child(3){width:70vmax;height:70vmax;left:18vw;top:62vh;background:radial-gradient(closest-side,oklch(0.6 0.16 136 / 0.119),oklch(0.5 0.1 136 / 0.043) 55%,transparent);translate:0 calc(var(--p) * -75vh);animation:hd3 38s ease-in-out infinite alternate}
.hue i:nth-child(4){width:46vmax;height:46vmax;left:42vw;top:-8vh;background:radial-gradient(closest-side,oklch(0.7 0.17 142 / 0.076),transparent);translate:0 calc(var(--p) * 30vh);animation:hd4 29s ease-in-out infinite alternate}
@keyframes hd1{to{transform:translate3d(12vw,8vh,0) scale(1.12)}}
@keyframes hd2{to{transform:translate3d(-10vw,14vh,0) scale(.9)}}
@keyframes hd3{to{transform:translate3d(-14vw,-10vh,0) scale(1.08)}}
@keyframes hd4{to{transform:translate3d(-18vw,12vh,0) scale(1.2)}}
@media (prefers-reduced-motion:reduce){.hue i{animation:none}}
@keyframes mesh{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(-2%,1.5%,0) scale(1.04)}}
a{color:inherit;text-decoration:none}::selection{background:var(--accent);color:var(--bg)}
img{display:block;max-width:100%}
svg{display:block}
.wrap{max-width:var(--max);margin:0 auto;padding:0 var(--gut)}
em{font-family:var(--serif);font-style:italic;font-weight:400;color:var(--accent);letter-spacing:0;font-stretch:100%}
b{font-weight:600;color:var(--ink)}
.k{display:inline-flex;align-items:center;gap:10px;font-size:12px;font-weight:600;font-stretch:125%;letter-spacing:.2em;text-transform:uppercase;color:var(--accent)}
.k::before{content:"";width:18px;height:1px;background:currentColor;opacity:.8}
.h2{font-family:var(--disp);font-stretch:108%;font-weight:600;font-size:clamp(34px,5.2vw,74px);line-height:1.02;letter-spacing:-.03em;margin:18px 0 0}
.h2 em{font-size:1.08em;line-height:.9}
/* heading line reveals: each line is a mask; give it room below so descenders (g, p, y) are never cut,
   without moving the layout (padding and negative margin cancel), and start the hidden text further down so it stays hidden */
[data-split] .split-line{padding-bottom:.28em;margin-bottom:-.28em}
[data-split] .split-line>span{transform:translateY(145%)}
[data-split] .split-line.in>span{transform:none}
.reilly .h2,.std .h2,.faq .h2{font-size:clamp(34px,4vw,58px)}
.lede{color:var(--muted);font-size:clamp(16px,1.35vw,19px);max-width:56ch}
section{position:relative}
:root{--sp:clamp(76px,calc(6vw + 40px),140px)}
/* each section only pads its top, so the space between any two sections is always exactly --sp */
.sec{padding:var(--sp) 0 0}
.problem{padding-top:max(10px,calc(var(--sp) - clamp(40px,9vh,96px)))} /* the hero caption already sits above the faded bottom of the photo */
.band+.sec{padding-top:calc(var(--sp) - clamp(36px,7vh,90px))} /* band caption already sits above its own bottom edge */
.band{margin-top:calc(var(--sp) * .75)} /* its top edge already fades in from the page colour */

/* ---------- buttons ---------- */
.btn{display:inline-flex;align-items:center;gap:12px;height:58px;padding:0 28px;border-radius:999px;font-weight:600;font-size:15.5px;font-stretch:105%;letter-spacing:.01em;transition:background .35s,color .35s,box-shadow .35s,border-color .35s,transform .45s var(--ease);white-space:nowrap}
.btn svg{width:18px;height:18px;flex:none}
.btn-call{background:var(--accent);color:var(--bg);box-shadow:0 0 0 0 var(--glow),0 10px 40px -12px var(--glow)}
.btn-call:hover{box-shadow:0 0 0 6px color-mix(in srgb,var(--accent) 18%,transparent),0 16px 50px -10px var(--glow)}
.btn-ghost{border:1px solid var(--hair2);color:var(--ink);background:color-mix(in srgb,var(--bg) 40%,transparent);backdrop-filter:blur(8px)}
.btn-ghost:hover{border-color:var(--accent);color:var(--accent)}
.btn-ghost svg{transition:transform .35s var(--ease)}.btn-ghost:hover svg{transform:translateX(4px)}

/* ---------- loader: power-on ---------- */
#loader{position:fixed;inset:0;z-index:9996;pointer-events:all}
.ld-panel{position:absolute;left:0;right:0;height:50.5%;background:var(--bg);transition:transform 1.05s cubic-bezier(.77,0,.18,1)}
.ld-top{top:0;border-bottom:1px solid transparent}.ld-bot{bottom:0}
.ld-panel::after{content:"";position:absolute;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--accent),transparent);opacity:0;transition:opacity .3s}
.ld-top::after{bottom:0}.ld-bot::after{top:0}
#loader.exit .ld-panel::after{opacity:1}
#loader.exit .ld-top{transform:translateY(-101%)}#loader.exit .ld-bot{transform:translateY(101%)}
.ld-core{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;transition:opacity .5s,transform .9s var(--ease)}
#loader.exit .ld-core{opacity:0;transform:scale(.94)}
.ld-mark{width:min(300px,58vw);height:auto;overflow:visible}
.ld-mark path{fill-opacity:0;stroke:var(--accent);stroke-width:9;stroke-linejoin:round;transition:fill-opacity .7s var(--ease),stroke-opacity .7s}
.ld-mark .ld-d{fill:var(--ink)}.ld-mark .ld-g{fill:var(--accent)}
.ld-mark.filled path{fill-opacity:1;stroke-opacity:0}
.ld-mark{filter:drop-shadow(0 0 10px color-mix(in srgb,var(--accent) 55%,transparent))}
.ld-spark{fill:oklch(0.97 0.06 140);filter:drop-shadow(0 0 6px var(--accent)) drop-shadow(0 0 18px var(--accent))}
.ld-mark.filled .ld-spark{opacity:0;transition:opacity .3s}
.ld-core.flick{animation:flick .55s steps(1) 1}
@keyframes flick{0%{opacity:1}12%{opacity:.25}20%{opacity:1}34%{opacity:.45}44%{opacity:1}100%{opacity:1}}
.ld-meter{font-stretch:125%;font-weight:300;font-size:13px;letter-spacing:.32em;color:var(--muted);display:flex;align-items:baseline;gap:6px;font-variant-numeric:tabular-nums}
.ld-num{font-size:30px;font-weight:500;letter-spacing:.06em;color:var(--ink)}
.ld-bar{width:min(220px,46vw);height:1px;background:var(--hair);position:relative;overflow:hidden}
.ld-bar i{position:absolute;inset:0;background:var(--accent);transform-origin:left;transform:scaleX(0);box-shadow:0 0 12px var(--accent)}
.ld-lab{font-size:11px;font-weight:600;font-stretch:125%;letter-spacing:.34em;text-transform:uppercase;color:var(--dim)}

/* ---------- nav ---------- */
nav{position:fixed;inset:0 0 auto 0;z-index:60;height:var(--navh);display:flex;align-items:center;justify-content:space-between;gap:24px;padding:0 var(--gut);transition:height .4s var(--ease),background .4s,border-color .4s;border-bottom:1px solid transparent}
nav.solid{height:64px;background:color-mix(in srgb,var(--bg) 84%,transparent);backdrop-filter:blur(16px) saturate(1.2);border-color:var(--hair)}
.lg-d{fill:var(--ink)}.lg-g{fill:var(--accent)}
nav .logo{height:34px;width:auto}
.nl{display:flex;gap:34px;font-size:13px;font-weight:500;font-stretch:112%;letter-spacing:.06em;color:color-mix(in srgb,var(--ink) 78%,transparent)}
.nl a{position:relative;padding:6px 0}.nl a::after{content:"";position:absolute;left:0;right:100%;bottom:0;height:1px;background:var(--accent);transition:right .4s var(--ease)}
.nl a:hover{color:var(--ink)}.nl a:hover::after{right:0}
nav .btn{height:46px;padding:0 20px;font-size:14px}
.nr{display:flex;align-items:center;gap:10px}
/* section menu: phones + tablets (the inline links are hidden at 1080px and below) */
.mtog{display:none;position:relative;width:46px;height:46px;border-radius:999px;border:1px solid var(--hair2);background:color-mix(in srgb,var(--bg) 40%,transparent);color:var(--ink);cursor:pointer;flex:none;transition:border-color .35s,color .35s}
.mtog i{position:absolute;left:14px;right:14px;height:1.5px;border-radius:2px;background:currentColor;transition:transform .5s var(--ease),opacity .3s}
.mtog i:nth-child(1){top:18px}.mtog i:nth-child(2){top:26px;left:20px}
.mopen .mtog{border-color:var(--accent);color:var(--accent)}
.mopen .mtog i:nth-child(1){transform:translateY(4px) rotate(45deg)}
.mopen .mtog i:nth-child(2){left:14px;transform:translateY(-4px) rotate(-45deg)}
.mmenu{position:fixed;inset:0;z-index:59;display:flex;flex-direction:column;padding:calc(var(--navh) + 18px) var(--gut) calc(22px + env(safe-area-inset-bottom));background:var(--bg);overflow-y:auto;overscroll-behavior:contain;visibility:hidden;opacity:0;transition:opacity .45s var(--ease),visibility 0s .45s}
.mopen .mmenu{visibility:visible;opacity:1;transition:opacity .45s var(--ease)}
.mmenu::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(80% 50% at 85% 0%,color-mix(in oklch,var(--accent) 14%,transparent),transparent 70%),radial-gradient(70% 40% at 0% 100%,color-mix(in oklch,var(--accent) 10%,transparent),transparent 70%)}
.mmenu .k{position:relative;margin-bottom:10px}
.mm-list{position:relative;list-style:none;margin:0;padding:0;border-top:1px solid var(--hair)}
.mm-list a{display:flex;align-items:baseline;gap:16px;padding:clamp(11px,1.9vh,18px) 0;border-bottom:1px solid var(--hair);font-family:var(--disp);font-stretch:108%;font-weight:600;font-size:clamp(25px,6.4vw,40px);line-height:1.05;letter-spacing:-.02em;color:var(--ink);opacity:0;transform:translate(0,14px);transition:opacity .5s var(--ease),transform .7s var(--ease),color .3s}
.mm-list a span{font-family:var(--sans);font-size:11px;font-weight:600;letter-spacing:.14em;color:var(--accent);min-width:22px;transform:translateY(-.5em)}
.mm-list a:active,.mm-list a:hover{color:var(--accent)}
.mopen .mm-list a{opacity:1;transform:none}
.mm-foot{position:relative;margin-top:auto;padding-top:22px;display:grid;grid-template-columns:1fr 1fr;gap:10px;opacity:0;transition:opacity .6s var(--ease)}
.mopen .mm-foot{opacity:1;transition-delay:.35s}
.mm-foot .btn{height:54px;justify-content:center;padding:0 14px;font-size:15px}
.mm-foot .gchip{grid-column:1/-1;justify-self:center;margin-top:6px}
.mopen nav,.mopen nav.solid{background:var(--bg);border-color:var(--hair)}
.mopen .mbar{transform:translateY(140%)!important}

/* ---------- hero ---------- */
.hero{height:205vh}
.hero-pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
.hero-copy{position:relative;z-index:3;max-width:var(--max);margin:0 auto;padding:calc(var(--navh) + clamp(28px,6vh,70px)) var(--gut) 0;will-change:transform,opacity}
.hero-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.live{display:inline-flex;align-items:center;gap:10px;font-size:12.5px;font-weight:500;color:var(--muted);padding:8px 14px 8px 12px;border:1px solid var(--hair);border-radius:999px;background:color-mix(in srgb,var(--bg) 50%,transparent)}
.live i{width:8px;height:8px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 0 var(--glow);animation:pulse 2.2s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 var(--glow)}70%{box-shadow:0 0 0 10px transparent}100%{box-shadow:0 0 0 0 transparent}}
.hero h1{font-family:var(--disp);font-stretch:112%;font-weight:600;font-size:clamp(44px,6.6vw,112px);line-height:.96;letter-spacing:-.04em;margin:22px 0 0;max-width:15.5ch}
.hero h1 em{font-size:1.1em;line-height:.8;padding-right:.04em}
.hero-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:clamp(24px,5vw,80px);align-items:end;margin-top:clamp(20px,3.4vh,36px)}
.hero-sub{color:var(--muted);font-size:clamp(16px,1.3vw,19px);max-width:54ch;margin:0}
.hero-sub b{color:var(--ink);font-weight:500}
.hero-cta{display:flex;flex-direction:column;align-items:flex-end;gap:14px}
.hero-btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:flex-end}
.gchip{display:inline-flex;align-items:center;gap:10px;font-size:13.5px;color:var(--muted)}
.gchip svg{width:17px;height:17px}.gchip b{color:var(--ink)}
.stars{display:inline-flex;gap:2px;color:var(--accent)}.stars svg{width:15px;height:15px}
.hi{opacity:0;transform:translateY(28px)}
.ready .hi{opacity:1;transform:none;transition:opacity 1.1s var(--ease),transform 1.2s var(--ease)}
.ready .hi:nth-child(2){transition-delay:.09s}.ready .hi:nth-child(3){transition-delay:.18s}
.l-short{display:none}
.hero-media{position:absolute;inset:0;z-index:2;overflow:hidden;isolation:isolate}
/* each frame is a rounded window 60px larger than the screen; each one supplies one rounded corner of the photo.
   They only slide (translate), so the tablet compositor never has to redraw the photo while it opens up. */
.hc{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;border-radius:28px;will-change:transform}
.hero-media>.hc{width:calc(100% + 60px);height:calc(100% + 60px)}
.hero-inner{position:absolute;left:0;top:0;width:calc(100% - 60px);height:calc(100% - 60px);will-change:transform}
.hero-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 46%;transform:scale(1.18);transform-origin:50% 40%;filter:brightness(.1) saturate(.3);will-change:transform}
.power .hero-media img{animation:powerOn 1.5s steps(1) forwards,powerFade 1.6s .5s var(--ease) forwards}
@keyframes powerOn{0%{filter:brightness(.1) saturate(.3)}10%{filter:brightness(.75) saturate(.9)}16%{filter:brightness(.15) saturate(.3)}26%{filter:brightness(.9) saturate(1)}32%{filter:brightness(.35) saturate(.6)}40%,100%{filter:brightness(.92) saturate(1.05)}}
@keyframes powerFade{to{filter:brightness(1) saturate(1)}}
.powered .hero-media img{animation:none;filter:none}
.hero-inner::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,color-mix(in srgb,var(--bg) 35%,transparent),transparent 30%,transparent 50%,color-mix(in srgb,var(--bg) 88%,transparent) 100%);pointer-events:none}
.hero-cap{position:absolute;left:0;right:0;bottom:clamp(40px,9vh,96px);z-index:4;max-width:var(--max);margin:0 auto;padding:0 var(--gut);opacity:0;transform:translateY(30px);pointer-events:none}
.hero-cap h2{font-family:var(--disp);font-stretch:108%;font-weight:600;font-size:clamp(32px,5vw,72px);line-height:1;letter-spacing:-.03em;margin:14px 0 10px;max-width:16ch;text-shadow:0 4px 40px color-mix(in srgb,var(--bg) 70%,transparent)}
.hero-cap p{color:var(--muted);font-size:14px;margin:0}
.hint{position:absolute;left:50%;bottom:calc(3% + 18px);z-index:4;transform:translateX(-50%);font-size:10.5px;font-weight:600;font-stretch:125%;letter-spacing:.34em;text-transform:uppercase;color:var(--ink);opacity:.8;display:flex;flex-direction:column;align-items:center;gap:10px}
.hint::after{content:"";width:1px;height:34px;background:linear-gradient(var(--ink),transparent);animation:drip 2s var(--ease) infinite;transform-origin:top}
@keyframes drip{0%{transform:scaleY(0);opacity:1}60%{transform:scaleY(1);opacity:1}100%{transform:scaleY(1);opacity:0}}

/* ---------- problem ---------- */
.problem .h2{max-width:17ch}
.lit{font-family:var(--disp);font-stretch:104%;font-weight:500;font-size:clamp(24px,3.1vw,44px);line-height:1.24;letter-spacing:-.02em;margin:clamp(48px,8vh,90px) 0 0;max-width:30ch}
.lit .w{opacity:.14;transition:opacity .35s,color .35s}
.lit .w.on{opacity:1}
.turn{font-family:var(--disp);font-stretch:108%;font-weight:600;font-size:clamp(30px,4.2vw,60px);line-height:1.02;letter-spacing:-.03em;margin:clamp(48px,8vh,96px) 0 0}
.signs{margin-top:clamp(64px,10vh,120px);display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(24px,5vw,80px);padding-top:clamp(36px,5vh,56px);border-top:1px solid var(--hair)}
.signs h3{font-family:var(--disp);font-stretch:108%;font-weight:600;font-size:clamp(24px,2.4vw,34px);line-height:1.1;letter-spacing:-.02em;margin:14px 0 22px}
.signs ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:0 32px}
.signs li{display:flex;gap:14px;padding:16px 0;border-bottom:1px solid var(--hair);color:var(--muted);font-size:16px}
.signs li svg{width:17px;height:17px;flex:none;color:var(--accent);margin-top:4px}

/* ---------- reilly ---------- */
.reilly .grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(40px,7vw,110px);align-items:center}
.photos{position:relative;padding:0 12% 18% 0}
.ph{position:relative;overflow:hidden;border-radius:22px;background:var(--bg2)}
.ph img{width:100%;height:100%;object-fit:cover;transform:scale(1.12);transition:transform 1.6s var(--ease)}
.ph-main{aspect-ratio:1/1}
.ph-sub{position:absolute;right:0;bottom:0;width:44%;aspect-ratio:3/4;border:6px solid var(--bg);border-radius:20px}
.ph figcaption{position:absolute;left:16px;bottom:14px;z-index:2;font-size:12.5px;font-weight:500;color:var(--ink);background:color-mix(in srgb,var(--bg) 62%,transparent);backdrop-filter:blur(10px);padding:7px 12px;border-radius:999px}
[data-clip]{clip-path:inset(12% 12% 12% 12% round 22px);transition:clip-path 1.5s var(--ease)}
[data-clip].in{clip-path:inset(0 0 0 0 round 22px)}
[data-clip].in img{transform:scale(1)}
.reilly p{color:var(--muted);margin:22px 0 0;max-width:52ch}
.reilly p b{font-weight:500}
blockquote.mission{margin:34px 0 0;padding:26px 0 0;border-top:1px solid var(--hair)}
blockquote.mission p{font-family:var(--serif);font-style:italic;font-size:clamp(22px,2.1vw,30px);line-height:1.3;color:var(--ink);margin:0;max-width:30ch}
blockquote.mission cite{display:block;margin-top:14px;font-style:normal;font-size:13px;color:var(--dim);letter-spacing:.04em}
.facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}
.facts span{font-size:13px;padding:9px 15px;border:1px solid var(--hair2);border-radius:999px;color:var(--muted)}

/* ---------- band ---------- */
.band{height:min(112vh,1080px);overflow:hidden;position:relative}
.band img{position:absolute;left:0;right:0;top:-10%;width:100%;height:96%;object-fit:cover;object-position:50% 62%;will-change:transform}
.band::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,var(--bg) 0%,transparent 16%,transparent 48%,color-mix(in srgb,var(--bg) 80%,transparent) 66%,var(--bg) 80%)}
.band .cap{position:absolute;left:0;right:0;bottom:clamp(36px,7vh,90px);z-index:2}
.band .h2{text-shadow:0 4px 40px color-mix(in srgb,var(--bg) 60%,transparent)}
.band p{color:var(--ink);opacity:.86;margin:14px 0 0}

/* ---------- standard ---------- */
.std .grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:clamp(40px,6vw,100px);align-items:start}
.std .side{position:sticky;top:calc(var(--navh) + 40px)}
.std .side .btn{margin-top:34px}
.std-list{position:relative;padding-left:46px}
.std-line{position:absolute;left:9px;top:12px;bottom:12px;width:1px;background:var(--hair)}
.std-line i{position:absolute;inset:0;background:var(--accent);transform-origin:top;transform:scaleY(0);box-shadow:0 0 14px var(--accent)}
.std-item{position:relative;padding:0 0 clamp(30px,4.5vh,46px)}
.std-item:last-child{padding-bottom:0}
.std-item .node{position:absolute;left:-46px;top:6px;width:19px;height:19px;border-radius:50%;border:1px solid var(--hair2);background:var(--bg);display:grid;place-items:center;transition:border-color .5s,box-shadow .5s}
.std-item .node::after{content:"";width:7px;height:7px;border-radius:50%;background:var(--hair2);transition:background .5s,box-shadow .5s}
.std-item.on .node{border-color:var(--accent);box-shadow:0 0 18px -2px var(--glow)}
.std-item.on .node::after{background:var(--accent);box-shadow:0 0 10px var(--accent)}
.std-item .n{font-size:12px;font-weight:600;font-stretch:125%;letter-spacing:.2em;color:var(--dim)}
.std-item h3{font-family:var(--disp);font-stretch:108%;font-weight:600;font-size:clamp(26px,2.7vw,38px);line-height:1.06;letter-spacing:-.025em;margin:10px 0 0}
.std-q{all:unset;cursor:pointer;display:flex;justify-content:space-between;align-items:flex-start;gap:24px;width:100%;transition:color .3s}
.std-q:hover{color:var(--accent)}
.std-q:focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:6px}
.std-q svg{width:26px;height:26px;flex:none;margin-top:.12em;color:var(--accent);transition:transform .5s var(--ease)}
.std-item.open .std-q svg{transform:rotate(45deg)}
.std-ans{display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s var(--ease)}
.std-item.open .std-ans{grid-template-rows:1fr}
.std-ans>div{overflow:hidden}
.std-ans>div>p{padding-top:14px}
.std-ans .gproof{padding-bottom:30px}
.std-item p{color:var(--muted);margin:0;max-width:48ch}
.proof{margin:22px 0 0;padding:4px 22px;border-radius:16px;background:color-mix(in srgb,var(--bg2) 85%,transparent);border:1px solid var(--hair);display:flex;flex-direction:column}
.pq{margin:0;padding:18px 0;display:flex;flex-direction:column;gap:12px}
.pq+.pq{border-top:1px solid var(--hair)}
.proof q{font-family:var(--serif);font-style:italic;font-size:clamp(18px,1.45vw,21px);line-height:1.34;color:var(--ink);quotes:"“" "”"}
.proof .by{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--dim)}
.proof .by svg{width:14px;height:14px}

/* ---------- services ---------- */
.svc-head{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(24px,5vw,80px);align-items:end;margin-bottom:clamp(40px,7vh,80px)}
.svc-head .lede{justify-self:end}
.svc-list{border-top:1px solid var(--hair)}
.svc{display:grid;grid-template-columns:70px minmax(0,1.15fr) minmax(0,1fr) 150px;gap:24px;align-items:center;padding:clamp(22px,3.2vh,34px) 8px;border-bottom:1px solid var(--hair);position:relative;transition:background .5s}
.svc::before{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--accent);transform:scaleX(0);transform-origin:left;transition:transform .7s var(--ease)}
.svc:hover::before{transform:scaleX(1)}
.svc:hover{background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 6%,transparent),transparent 70%)}
.svc .i{font-size:12px;font-weight:600;font-stretch:125%;letter-spacing:.18em;color:var(--dim)}
.svc h3{font-family:var(--disp);font-stretch:108%;font-weight:600;font-size:clamp(22px,2.3vw,32px);line-height:1.08;letter-spacing:-.02em;margin:0;transition:transform .6s var(--ease),color .4s}
.svc:hover h3{transform:translateX(10px);color:var(--accent)}
.svc p{margin:0;color:var(--muted);font-size:15.5px}
.svc .tag{justify-self:end;font-size:11.5px;font-weight:600;font-stretch:118%;letter-spacing:.12em;text-transform:uppercase;color:var(--dim);border:1px solid var(--hair2);padding:7px 12px;border-radius:999px;white-space:nowrap}
.svc-prev{position:fixed;left:0;top:0;z-index:70;width:300px;aspect-ratio:4/5;border-radius:18px;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .4s;box-shadow:0 30px 80px -20px color-mix(in srgb,var(--bg) 80%,transparent)}
.svc-prev.on{opacity:1}
.svc-prev img{width:100%;height:100%;object-fit:cover}
.svc-cta{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;margin-top:40px;color:var(--muted)}

/* ---------- reviews ---------- */
.reviews{overflow:hidden}
.rv-head{text-align:center;margin-bottom:clamp(40px,7vh,72px)}
.rv-head .h2{margin-left:auto;margin-right:auto;max-width:18ch}
.rv-meta{display:inline-flex;align-items:center;gap:14px;margin-top:24px;flex-wrap:wrap;justify-content:center;font-size:14.5px;color:var(--muted)}
.rv-meta .gl{width:20px;height:20px}
.rv-meta a{color:var(--accent);display:inline-flex;align-items:center;gap:6px;border-bottom:1px solid color-mix(in srgb,var(--accent) 40%,transparent)}
.rv-meta a svg{width:15px;height:15px}
.rv-row{position:relative;overflow:hidden;padding:10px 0;touch-action:pan-y;user-select:none;-webkit-user-select:none;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.rv-row{cursor:grab}.rv-row.drag{cursor:grabbing}
.rv-track{display:flex;gap:18px;padding-right:18px;width:max-content;will-change:transform}
.rv-card{width:clamp(290px,30vw,400px);flex:none;padding:26px 26px 22px;border-radius:20px;background:linear-gradient(180deg,color-mix(in srgb,var(--bg2) 92%,transparent),color-mix(in srgb,var(--bg2) 60%,transparent));border:1px solid var(--hair);display:flex;flex-direction:column;gap:18px;transition:border-color .4s,transform .5s var(--ease)}
.rv-card:hover{border-color:color-mix(in srgb,var(--accent) 40%,transparent)}
.rv-card header{display:flex;justify-content:space-between;align-items:center}
.rv-g svg{width:18px;height:18px}
.rv-card p{margin:0;font-size:15.5px;line-height:1.58;color:var(--ink);flex:1}
.rv-by{display:flex;align-items:center;gap:12px;padding-top:16px;border-top:1px solid var(--hair)}
.rv-by b{display:block;font-size:14px;font-weight:600}
.rv-by small{display:block;font-size:12.5px;color:var(--dim)}
.rv-av{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;flex:none;font-weight:600;font-size:14px;color:var(--bg);background:var(--accent)}

/* ---------- recent work: real job photos on the same draggable marquee ---------- */
.work{overflow:hidden}
.work-head{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(24px,5vw,80px);align-items:end;margin-bottom:clamp(36px,6vh,64px)}
.work-head .lede{justify-self:end}
.wk{position:relative;flex:none;height:clamp(320px,46vh,460px);aspect-ratio:3/4;margin:0;border-radius:20px;overflow:hidden;border:1px solid var(--hair);background:var(--bg2)}
.wk.wide{aspect-ratio:4/3}
.wk img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;-webkit-user-drag:none;transition:transform 1.4s var(--ease)}
.wk:hover img{transform:scale(1.04)}
.wk figcaption{position:absolute;left:0;right:0;bottom:0;padding:56px 20px 18px;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--bg) 90%,transparent));display:flex;flex-direction:column;gap:5px}
.wk figcaption small{font-size:11px;font-weight:600;font-stretch:118%;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
.wk figcaption span{font-family:var(--disp);font-stretch:106%;font-weight:600;font-size:17px;line-height:1.2;letter-spacing:-.01em;color:var(--ink)}

/* ---------- visit / map ---------- */
.visit{padding-bottom:var(--sp)}
.map-card{position:relative;border-radius:28px;overflow:hidden;border:1px solid var(--hair);min-height:min(78vh,620px);background:var(--bg2);isolation:isolate}
.map-card iframe{position:absolute;inset:-60px 0 0;width:100%;height:calc(100% + 60px);border:0;filter:grayscale(1) invert(.92) contrast(.88) brightness(.95)}
.map-card::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:var(--accent);mix-blend-mode:color;opacity:.3}
.map-card::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(70% 80% at 62% 50%,transparent 40%,color-mix(in srgb,var(--bg) 82%,transparent) 100%)}
.map-card.is-live::before,.map-card.is-live::after{opacity:0;transition:opacity .4s}
.map-pin{position:absolute;left:50%;top:calc(50% - 30px);z-index:2;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 6px color-mix(in srgb,var(--accent) 25%,transparent),0 0 40px 8px var(--glow);pointer-events:none;transition:opacity .3s}
.map-pin::after{content:"";position:absolute;inset:-20px;border-radius:50%;border:1px solid var(--accent);animation:pinPulse 2.6s var(--ease) infinite}
@keyframes pinPulse{from{transform:scale(.3);opacity:.9}to{transform:scale(1.6);opacity:0}}
.map-card.is-live .map-pin{opacity:0}
.map-panel{position:absolute;z-index:3;left:clamp(16px,3vw,36px);top:clamp(16px,3vw,36px);bottom:clamp(16px,3vw,36px);width:min(420px,calc(100% - 32px));display:flex;flex-direction:column;justify-content:space-between;gap:24px;padding:clamp(26px,3vw,40px);border-radius:22px;background:color-mix(in srgb,var(--bg) 84%,transparent);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid var(--hair)}
.map-panel .h2{font-size:clamp(34px,3.6vw,52px);margin:14px 0 0}
.map-list{display:flex;flex-direction:column;gap:14px;font-size:15px;color:var(--muted)}
.map-list span{display:flex;gap:12px;align-items:flex-start}.map-list svg{width:18px;height:18px;flex:none;color:var(--accent);margin-top:2px}
.map-btns{display:flex;flex-wrap:wrap;gap:10px}.map-btns .btn{height:52px;padding:0 22px;font-size:15px}
.map-hint{position:absolute;z-index:3;right:18px;bottom:18px;font-size:12px;font-weight:600;font-stretch:115%;letter-spacing:.14em;text-transform:uppercase;color:var(--ink);padding:10px 14px;border-radius:999px;border:1px solid var(--hair2);background:color-mix(in srgb,var(--bg) 70%,transparent);backdrop-filter:blur(10px);cursor:pointer;font-family:inherit}
.map-card.is-live .map-hint{display:none}
.map-shield{position:absolute;inset:0;z-index:2;cursor:pointer}
.map-card.is-live .map-shield{display:none}
@media (max-width:820px){
  .map-card{min-height:0;display:flex;flex-direction:column}
  .map-card iframe{position:relative;inset:auto;height:420px;margin-top:-60px;order:1}
  .map-card::before,.map-card::after{bottom:auto;height:360px}
  .map-pin{top:180px}
  .map-shield{bottom:auto;height:360px}
  .map-hint{bottom:auto;top:310px}
  .map-panel{position:relative;inset:auto;width:auto;order:2;border-radius:0;border:0;border-top:1px solid var(--hair)}
}
/* touch: no pinned runway (iOS can unpin it and leave an empty stretch); the hero is one screen tall
   and opens on a timer once scrolling starts, with transitions the GPU runs by itself */
.hero.hero-touch{height:auto}
.hero-touch .hero-pin{position:relative}
.hero-touch.hx .hc,.hero-touch.hx .hero-inner{transition:transform 1.2s cubic-bezier(.3,.7,.2,1)}
.hero-touch.hx .hero-copy{transition:opacity .75s ease,transform 1.1s var(--ease)}
.hero-touch.open .hero-copy{opacity:0;transform:translate3d(0,-90px,0);pointer-events:none}
.hero-touch.hx .hero-cap{transition:opacity .8s var(--ease) .55s,transform 1s var(--ease) .55s}
.hero-touch.open .hero-cap{opacity:1;transform:none}
.hero-touch.hx .hint{transition:opacity .3s}
.hero-touch.open .hint{opacity:0}
/* ---------- performance + colour overrides of engine layers ---------- */
nav::before{background:linear-gradient(180deg,color-mix(in srgb,var(--bg) 68%,transparent),transparent)}
.grade{mix-blend-mode:normal;background:radial-gradient(132% 112% at 50% 36%,transparent 55%,oklch(0.1 0.012 150 / .24) 100%)}
.site-foot.fx-off .footfx *{animation-play-state:paused}
.hue.still i{translate:none;will-change:auto}
@media (hover:none),(pointer:coarse){
  .grain{display:none}
  .hero-media img{transform:none}
  [data-clip]{clip-path:none;opacity:0;transform:translate(0,56px);transition:opacity 1s var(--ease),transform 1.3s var(--ease)}
  [data-clip].in{opacity:1;transform:none;clip-path:none}
  .ph-sub[data-clip]{transition-delay:.12s}
  body::before,.hue i{animation:none}
  *,*::before,*::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
  nav.solid{background:color-mix(in srgb,var(--bg) 96%,transparent)}
  .mbar{background:color-mix(in srgb,var(--bg) 95%,transparent)!important}
  .map-panel{background:color-mix(in srgb,var(--bg) 94%,transparent)}
  .ph figcaption{background:color-mix(in srgb,var(--bg) 86%,transparent)}
  /* pinch-zoom memory: iPhone redraws fixed full-screen layers and filtered/animated layers at the zoomed resolution,
     which can run the browser out of memory. On phones the glows are painted into the page background instead. */
  body::before,.hue,.grade,.svc-prev{display:none}
  html{background:
    radial-gradient(70% 26% at 50% 24%,oklch(0.42 0.09 148 / 0.24),transparent 72%),
    radial-gradient(52% 26% at 100% 55%,oklch(0.38 0.07 165 / 0.21),transparent 72%),
    radial-gradient(58% 24% at 0% 80%,oklch(0.4 0.08 135 / 0.2),transparent 72%),
    var(--bg);background-size:100% 160vh;background-repeat:repeat-y}
  .hc,.hero-inner,.hero-media img,.hero-copy,.band img{will-change:auto}
  .hero-touch.open .hero-copy{transform:translate(0,-90px)}
  .footfx .aurora,.site-foot .footfx .aurora{filter:none;animation:none;
    background:radial-gradient(54% 70% at 28% 100%,color-mix(in oklch,var(--accent) 75%,transparent),transparent 80%),radial-gradient(48% 62% at 72% 100%,color-mix(in oklch,var(--accent) 75%,transparent),transparent 80%)}
}
/* ---------- faq ---------- */
.faq .grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(40px,6vw,100px);align-items:start}
.faq .side{position:sticky;top:calc(var(--navh) + 40px)}
.faq .side p{color:var(--muted);margin:22px 0 30px;max-width:38ch}
.qa{border-top:1px solid var(--hair)}
.qa:last-child{border-bottom:1px solid var(--hair)}
.qa button{all:unset;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:24px;width:100%;padding:26px 0;font-family:var(--disp);font-stretch:106%;font-weight:600;font-size:clamp(19px,1.7vw,24px);line-height:1.25;letter-spacing:-.015em;transition:color .3s}
.qa button:focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:6px}
.qa button:hover{color:var(--accent)}
.qa button svg{width:22px;height:22px;flex:none;color:var(--accent);transition:transform .5s var(--ease)}
.qa.open button svg{transform:rotate(45deg)}
.qa .ans{display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s var(--ease)}
.qa.open .ans{grid-template-rows:1fr}
.qa .ans>div{overflow:hidden}
.qa .ans p{margin:0 0 6px;color:var(--muted);max-width:60ch}
.qa .proof{margin:16px 0 28px}
/* native-style Google review card (white card only, page stays dark) */
.gproof{display:flex;flex-direction:column;gap:14px;margin:26px 0 0}
.gr{--g-ink:oklch(0.22 0.01 150);--g-txt:oklch(0.3 0.01 150);--g-mute:oklch(0.55 0.012 150);background:oklch(0.985 0.004 140);color:var(--g-txt);border:1px solid oklch(0.9 0.008 140);border-radius:22px;padding:24px 28px 22px;box-shadow:0 18px 40px -22px oklch(0.08 0.01 150 / .75)}
.std-item .gr p,.qa .ans .gr p{margin:0;max-width:none;font-size:clamp(16px,1.25vw,18.5px);line-height:1.62;color:var(--g-ink)}
.gr mark{color:inherit;background:linear-gradient(transparent 58%,oklch(0.88 0.09 142 / .75) 58%,oklch(0.88 0.09 142 / .75) 92%,transparent 92%);padding:0 1px}
.gr-f{display:flex;align-items:center;gap:14px;margin-top:18px}
.gr-av{width:46px;height:46px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--bg);color:var(--ink);font-family:var(--serif);font-size:22px;line-height:1}
.gr-who{flex:1;min-width:0;line-height:1.3}
.gr-who b{display:block;font-size:16px;font-weight:600;color:var(--g-ink)}
.gr-who small{display:block;font-size:13.5px;color:var(--g-mute)}
.gr .stars{color:oklch(0.8 0.15 80);gap:4px}.gr .stars svg{width:17px;height:17px}
.gr-g{margin-left:10px}.gr-g svg{width:22px;height:22px;display:block}
.std .grid>*,.std-list,.std-item{min-width:0}
.qa .gproof{margin:20px 0 30px}.faq .grid>*,.qas,.qa{min-width:0}
@media (max-width:560px){.gr{padding:20px 20px 18px;border-radius:18px}.gr-f{display:grid;grid-template-columns:46px minmax(0,1fr) auto;column-gap:12px;row-gap:4px;align-items:center}.gr-av{grid-row:1/3}.gr-who{grid-column:2}.gr .stars{grid-column:2;grid-row:2;gap:3px}.gr .stars svg{width:15px;height:15px}.gr-g{grid-column:3;grid-row:1/3;margin:0}}

/* ---------- process + offer ---------- */
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(24px,4vw,56px);margin-top:clamp(48px,8vh,80px);position:relative}
.steps-line{position:absolute;left:26px;right:26px;top:26px;height:1px;background:var(--hair)}
.steps-line i{position:absolute;inset:0;background:var(--accent);transform-origin:left;transform:scaleX(0);box-shadow:0 0 14px var(--accent)}
.step{position:relative}
.step .num{width:53px;height:53px;border-radius:50%;display:grid;place-items:center;background:var(--bg);border:1px solid var(--hair2);font-size:14px;font-weight:600;font-stretch:120%;color:var(--muted);transition:all .6s var(--ease);position:relative;z-index:1}
.step.on .num{border-color:var(--accent);color:var(--bg);background:var(--accent);box-shadow:0 0 30px -4px var(--glow)}
.step h3{font-family:var(--disp);font-stretch:108%;font-weight:600;font-size:clamp(22px,2vw,28px);line-height:1.1;letter-spacing:-.02em;margin:26px 0 10px}
.step p{color:var(--muted);margin:0;max-width:34ch}
.offer{margin-top:var(--sp);position:relative;border-radius:32px;border:1px solid var(--hair);background:radial-gradient(70% 90% at 0% 0%,color-mix(in srgb,var(--accent) 13%,transparent),transparent 60%),radial-gradient(60% 80% at 100% 100%,color-mix(in srgb,var(--accent) 8%,transparent),transparent 60%),color-mix(in srgb,var(--bg2) 70%,transparent);padding:clamp(28px,5vw,72px);display:grid;grid-template-columns:1fr 1fr;gap:clamp(32px,5vw,80px);overflow:hidden}
.offer .h2{font-size:clamp(32px,4.2vw,60px)}
.offer>div>p{color:var(--muted);margin:22px 0 0;max-width:46ch}
.offer>div>p b{font-weight:500}
.bigphone{display:inline-flex;align-items:center;gap:14px;margin-top:32px;font-family:var(--disp);font-stretch:112%;font-weight:600;font-size:clamp(30px,3.6vw,50px);letter-spacing:-.02em;color:var(--ink);transition:color .3s}
.bigphone svg{width:.7em;height:.7em;color:var(--accent)}
.bigphone:hover{color:var(--accent)}
.em-note{display:flex;align-items:center;gap:10px;margin-top:12px;font-size:14px;color:var(--muted)}
.em-note i{width:8px;height:8px;border-radius:50%;background:var(--accent);animation:pulse 2.2s infinite}
.tip{margin-top:32px;padding:18px 20px;border-left:2px solid var(--accent);background:color-mix(in srgb,var(--accent) 6%,transparent);border-radius:0 14px 14px 0;font-size:14.5px;color:var(--muted);max-width:48ch}
form.quote{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-content:start}
.fld{display:flex;flex-direction:column;gap:8px}
.fld.full{grid-column:1/-1}
.fld label,.fld legend{font-size:12px;font-weight:600;font-stretch:118%;letter-spacing:.12em;text-transform:uppercase;color:var(--dim);padding:0}
.fld input,.fld textarea,.fld select{font:inherit;font-size:16px;color:var(--ink);background:color-mix(in srgb,var(--bg) 70%,transparent);border:1px solid var(--hair2);border-radius:14px;padding:15px 16px;outline:none;transition:border-color .3s,box-shadow .3s;width:100%;box-sizing:border-box}
.fld textarea{min-height:120px;resize:vertical}
.fld input:focus,.fld textarea:focus,.fld select:focus{border-color:var(--accent);box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 16%,transparent)}
fieldset.fld{border:0;margin:0;padding:0}
.urg{display:flex;gap:8px;flex-wrap:wrap}
.urg label{all:unset;cursor:pointer;font-size:14px;padding:11px 16px;border:1px solid var(--hair2);border-radius:999px;color:var(--muted);transition:all .3s}
.urg input{position:absolute;opacity:0;pointer-events:none}
.urg input:checked+label{border-color:var(--accent);color:var(--bg);background:var(--accent)}
.urg input:focus-visible+label{outline:2px solid var(--accent);outline-offset:3px}
form.quote .btn{justify-self:start;border:0;cursor:pointer;margin-top:6px;font-family:inherit}
.f-note{grid-column:1/-1;font-size:13px;color:var(--dim);margin:2px 0 0}
.f-ok{grid-column:1/-1;display:none;padding:14px 16px;border-radius:14px;border:1px solid color-mix(in srgb,var(--accent) 40%,transparent);color:var(--ink);font-size:14.5px}
.f-ok.on{display:block}
.f-ok a{color:var(--accent);white-space:nowrap}
.f-ok.err{border-color:color-mix(in srgb,oklch(0.7 0.16 45) 55%,transparent)}
form.quote .btn:disabled{opacity:.7;cursor:progress}
.hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0;pointer-events:none}

/* ---------- footer ---------- */
.site-foot{border-top:1px solid var(--hair);padding:var(--sp) 0 34px;min-height:560px;background:color-mix(in srgb,var(--bg) 94%,transparent)}
.site-foot .footfx .aurora{opacity:.55;bottom:-80%}
.f-top{display:grid;grid-template-columns:1.3fr .7fr .7fr .7fr;gap:clamp(28px,4vw,60px)}
.f-top .logo{height:auto;width:min(340px,80%)}
.f-line{font-family:var(--disp);font-stretch:106%;font-weight:500;font-size:clamp(20px,1.8vw,26px);line-height:1.25;letter-spacing:-.015em;margin:26px 0 0;max-width:24ch}
.f-col h4{margin:0 0 16px;font-size:11.5px;font-weight:600;font-stretch:125%;letter-spacing:.22em;text-transform:uppercase;color:var(--dim)}
.f-col a,.f-col span{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:15px;padding:5px 0;transition:color .3s}
.f-col a:hover{color:var(--accent)}
.f-col svg{width:16px;height:16px;flex:none;color:var(--accent)}
.f-bot{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:clamp(56px,9vh,100px);padding-top:22px;border-top:1px solid var(--hair);font-size:13px;color:var(--dim)}
.f-bot a:hover{color:var(--accent)}
.credit a{font-weight:500;color:var(--muted);position:relative;padding-bottom:3px;background:linear-gradient(currentColor,currentColor) 0 100%/100% 1px no-repeat}
.credit a::after{content:"";position:absolute;left:50%;bottom:-1px;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:var(--accent);box-shadow:0 0 8px var(--accent)}
.footfx .dot.big{width:6px;height:6px}

/* ---------- mobile bar ---------- */
.mbar{display:none}

/* ---------- responsive ---------- */
@media (max-width:1080px){.nl{display:none}.mtog{display:block}.svc{grid-template-columns:52px minmax(0,1fr) minmax(0,1fr)}.svc .tag{display:none}}
@media (max-width:980px){
  .hero-row{grid-template-columns:1fr}.hero-cta{align-items:flex-start}.hero-btns{justify-content:flex-start}
  .signs{grid-template-columns:1fr}.reilly .grid,.std .grid,.faq .grid,.offer{grid-template-columns:1fr}
  .std .side,.faq .side{position:relative;top:0}
  .svc-head{grid-template-columns:1fr}.svc-head .lede{justify-self:start}.work-head{grid-template-columns:1fr}.work-head .lede{justify-self:start}
  .f-top{grid-template-columns:1fr 1fr}.f-top>div:first-child{grid-column:1/-1}
}
@media (max-width:720px){
  .wk{height:300px}.wk.wide{aspect-ratio:5/4}
  :root{--navh:64px}
  body{font-size:16px}
  nav .btn span{display:none}nav .btn{width:46px;padding:0;justify-content:center}
  nav .logo{height:28px}
  .hero{height:185vh}
  .hero h1{font-size:clamp(42px,12.4vw,64px)}
  .hero-btns{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:10px}.hero-btns .btn{justify-content:center;padding:0 14px;gap:9px}
  .hero-btns .l-long{display:none}.hero-btns .l-short{display:inline}
  .hero-sub b{display:none}.live{font-size:12px}
  .hero-top .k{font-size:10.5px;letter-spacing:.14em;font-stretch:112%}
  .band img{object-position:8% 62%} /* phones: show the back of the van with the green logo */
  /* phones: van photo on the right, site photo tucked under its bottom-left corner (over the van's wheel, clear of Reilly and his son) */
  .photos{padding:0 0 26% 18%}
  .ph-sub{width:46%;right:auto;left:0;border-width:5px}
  .photos .ph{margin:0} /* drop the browser's default figure margin so the photos fill the width */
  .ph figcaption{left:10px;right:10px;bottom:10px;font-size:11.5px;padding:6px 10px;border-radius:12px;width:max-content;max-width:calc(100% - 20px);line-height:1.3}
  .ph-main figcaption{top:10px;bottom:auto}
  .signs ul{grid-template-columns:1fr}
  .svc{grid-template-columns:1fr;gap:8px}.svc .i{display:none}
  .steps{grid-template-columns:1fr;gap:38px}.steps-line{left:26px;right:auto;top:26px;bottom:26px;width:1px;height:auto}
  .steps-line i{transform-origin:top;transform:scaleY(0)}
  .step{display:grid;grid-template-columns:53px 1fr;gap:20px}.step h3{margin-top:10px}
  form.quote{grid-template-columns:1fr}
  .offer{border-radius:24px}
  .f-top{grid-template-columns:1fr}
  .mbar{display:grid;grid-template-columns:1fr 1fr;gap:8px;position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:80;padding:8px;border-radius:20px;background:color-mix(in srgb,var(--bg) 86%,transparent);backdrop-filter:blur(16px);border:1px solid var(--hair);transform:translateY(140%);transition:transform .6s var(--ease)}
  .mbar.on{transform:none}
  .mbar .btn{height:50px;justify-content:center;font-size:15px;padding:0 12px}
  .site-foot{padding-bottom:110px}
}
@media (prefers-reduced-motion:reduce){
  .hi{opacity:1;transform:none}.hero-media img{filter:none}.lit .w{opacity:1}
  [data-clip]{clip-path:none}.ph img{transform:none}
}
</style></head><body>
<div class="hue" aria-hidden="true"><i></i><i></i><i></i><i></i></div>

${sprite()}${logoSym}
<div id="loader" aria-hidden="true">
  <div class="ld-panel ld-top"></div><div class="ld-panel ld-bot"></div>
  <div class="ld-core">
    <svg class="ld-mark" viewBox="${L.mark.vb}"><g transform="${L.mark.tr}"><path class="ld-d" d="${L.mark.dark[0]}"/><path class="ld-g" d="${L.mark.green[0]}"/><circle class="ld-spark" r="30" cx="-999" cy="-999"/></g></svg>
    <div class="ld-meter"><span class="ld-num">000</span><span>V</span></div>
    <div class="ld-bar"><i></i></div>
    <div class="ld-lab">Energizing</div>
  </div>
</div>

<nav id="nav" aria-label="Main">
  <a href="#top" aria-label="${esc(B.name)} home">${logo()}</a>
  <div class="nl"><a href="#services">Services</a><a href="#standard">Why RME</a><a href="#reviews">Reviews</a><a href="#faq">FAQ</a><a href="#quote">Free quote</a></div>
  <div class="nr">${callBtn('', B.phone)}<button class="mtog" id="mtog" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mmenu"><i></i><i></i></button></div>
</nav>
<div class="mmenu" id="mmenu" role="dialog" aria-modal="true" aria-label="Jump to a section">
  <span class="k">Jump to</span>
  <ul class="mm-list">${[['#services','Services'],['#work','Recent work'],['#reilly','Meet Reilly'],['#standard','The RME Standard'],['#reviews','Reviews'],['#faq','FAQ'],['#quote','Free quote'],['#visit','Find us']].map(([h,t],i)=>`<li><a href="${h}" style="transition-delay:${(0.06+i*0.04).toFixed(2)}s"><span>0${i+1}</span>${t}</a></li>`).join('')}</ul>
  <div class="mm-foot">${callBtn('', 'Call Reilly')}<a class="btn btn-ghost" href="#quote"><span>Free quote</span></a><a class="gchip" href="${B.googleUrl}" target="_blank" rel="noopener">${G}${stars()}<span><b>${B.rating}</b> from ${B.reviews} Google reviews</span></a></div>
</div>

<header class="hero" id="top">
  <div class="hero-pin">
    <div class="hero-copy" id="heroCopy">
      <div class="hero-top hi"><span class="k">${c.hero.eye}</span><span class="live"><i></i>${B.emergency}</span></div>
      <h1 class="hi">${c.hero.h1}</h1>
      <div class="hero-row hi">
        <p class="hero-sub">${c.hero.sub}</p>
        <div class="hero-cta">
          <div class="hero-btns"><a class="btn btn-call" href="tel:${B.tel}" data-magnetic>${I.phone}<span class="l-long">Call ${B.owner.split(' ')[0]} · ${B.phone}</span><span class="l-short">Call ${B.owner.split(' ')[0]}</span></a><a class="btn btn-ghost" href="#quote" data-magnetic><span class="l-long">${c.hero.cta}</span><span class="l-short">Free quote</span>${I.arrow}</a></div>
          <a class="gchip" href="${B.googleUrl}" target="_blank" rel="noopener">${G}${stars()}<span><b>${B.rating}</b> from ${B.reviews} Google reviews</span></a>
        </div>
      </div>
    </div>
    <div class="hero-media" id="heroMedia"><div class="hc"><div class="hc"><div class="hc"><div class="hc"><div class="hero-inner" id="heroInner">
      <img src="assets/hero-sign.webp" srcset="assets/hero-sign-sm.webp 1200w, assets/hero-sign.webp 2400w" sizes="100vw" alt="The MORDEN sign and mosasaur sculpture lit green at night, a lighting project by RMaddock Electric" fetchpriority="high">
    </div></div></div></div></div></div>
    <div class="hint" id="hint">Scroll</div>
    <div class="hero-cap" id="heroCap"><span class="k">${c.hero.capK}</span><h2>${c.hero.capH}</h2><p>${c.hero.capP}</p></div>
  </div>
</header>

<section class="sec problem" id="problem"><div class="wrap">
  <span class="k" data-reveal>${c.problem.k}</span>
  <h2 class="h2" data-split>${c.problem.h}</h2>
  <p class="lit" id="lit">${esc(c.problem.story)}</p>
  <p class="turn" data-split>${c.problem.turn}</p>
</div></section>

<section class="sec services" id="services"><div class="wrap">
  <div class="svc-head">
    <div><span class="k" data-reveal>${c.services.k}</span><h2 class="h2" data-split>${c.services.h}</h2></div>
    <p class="lede" data-reveal>Not sure what you need? You don’t have to be. Describe what’s happening and we’ll figure out the rest, then explain it so it makes sense.</p>
  </div>
  <div class="svc-list" id="svcList">
    ${c.services.items.map((s, i) => `<div class="svc" data-reveal${s.img ? ` data-img="assets/${s.img}.webp"` : ''}><span class="i">${pad(i + 1)}</span><h3>${s.n}</h3><p>${s.p}</p><span class="tag">${s.tag}</span></div>`).join('\n    ')}
  </div>
  <div class="svc-cta" data-reveal><span>Don’t see your job here? If it runs on electricity, ask us.</span><a class="btn btn-ghost" href="#quote" data-magnetic><span>Describe your job</span>${I.arrow}</a></div>
  <div class="signs" data-reveal>
    <div><span class="k">${c.problem.signsK}</span><h3>${c.problem.signsH}</h3>${callBtn()}</div>
    <ul>${c.problem.signs.map(s => `<li>${I.bolt}<span>${esc(s)}</span></li>`).join('')}</ul>
  </div>
</div></section>
<div class="svc-prev" id="svcPrev" aria-hidden="true"><img alt=""></div>

<section class="sec work" id="work">
  <div class="wrap work-head">
    <div><span class="k" data-reveal>${c.work.k}</span><h2 class="h2" data-split>${c.work.h}</h2></div>
    <p class="lede" data-reveal>${c.work.p}</p>
  </div>
  <div class="rv-row wk-row" data-dir="-1" data-speed="30"><div class="rv-track">${[0, 1].map((d) => c.work.items.map((w) => `<figure class="wk${w.w ? ' wide' : ''}"${d ? ' aria-hidden="true"' : ''}><img src="assets/${w.img}.webp" alt="${d ? '' : esc(w.alt)}" loading="lazy" decoding="async" draggable="false"><figcaption><small>${w.t}</small><span>${w.h}</span></figcaption></figure>`).join('')).join('')}</div></div>
</section>

<section class="sec reilly" id="reilly"><div class="wrap grid">
  <div class="photos">
    <figure class="ph ph-main" data-clip data-par="-0.05"><img src="assets/reilly-van.webp" alt="Reilly Maddock holding his baby beside the green RMaddock Electric van" loading="lazy"><figcaption>${c.reilly.cap1}</figcaption></figure>
    <figure class="ph ph-sub" data-clip data-par="0.08"><img src="assets/reilly-site.webp" alt="Reilly Maddock in a hard hat on a large construction site" loading="lazy"><figcaption>${c.reilly.cap2}</figcaption></figure>
  </div>
  <div>
    <span class="k" data-reveal>${c.reilly.k}</span>
    <h2 class="h2" data-split>${c.reilly.h}</h2>
    <p data-reveal>${c.reilly.p1}</p>
    <p data-reveal>${c.reilly.p2}</p>
    <blockquote class="mission" data-reveal><p>“${c.reilly.quote}”</p><cite>${c.reilly.sign}</cite></blockquote>
    <div class="facts" data-reveal>${c.reilly.facts.map(f => `<span>${f}</span>`).join('')}</div>
  </div>
</div></section>

<section class="band" aria-label="${esc(c.band.k)}">
  <img src="assets/van-morden.webp" srcset="assets/van-morden-sm.webp 1200w, assets/van-morden.webp 2400w" sizes="100vw" alt="The RMaddock Electric van parked in front of the Morden clock tower" loading="lazy" id="bandImg">
  <div class="cap"><div class="wrap"><span class="k" data-reveal>${c.band.k}</span><h2 class="h2" data-split>${c.band.h}</h2><p data-reveal>${c.band.p}</p></div></div>
</section>

<section class="sec std" id="standard"><div class="wrap grid">
  <div class="side">
    <span class="k" data-reveal>${c.standard.k}</span>
    <h2 class="h2" data-split>${c.standard.h}</h2>
    <div data-reveal>${callBtn()}</div>
  </div>
  <div class="std-list" id="stdList">
    <div class="std-line"><i id="stdFill"></i></div>
    ${c.standard.items.map((s, i) => `<div class="std-item${i === 0 ? ' open' : ''}" data-reveal><span class="node"></span><span class="n">${pad(i + 1)}</span><h3><button class="std-q" aria-expanded="${i === 0}" aria-controls="std${i}"><span>${s.h}</span>${I.plus}</button></h3><div class="std-ans" id="std${i}"><div><p>${s.p}</p>${gProof(s.proofs)}</div></div></div>`).join('\n    ')}
  </div>
</div></section>

<section class="sec reviews" id="reviews">
  <div class="wrap rv-head">
    <span class="k" data-reveal>${c.reviewsHead.k}</span>
    <h2 class="h2" data-split>${c.reviewsHead.h}</h2>
    <div class="rv-meta" data-reveal><span class="gl">${G}</span>${stars()}<span><b>${B.rating}</b> average · ${B.reviews} reviews</span><a href="${B.googleUrl}" target="_blank" rel="noopener">Read them all on Google ${I.arrow}</a></div>
  </div>
  <div class="rv-row" data-dir="-1" data-speed="36"><div class="rv-track">${c.reviews.map(reviewCard).join('')}${c.reviews.map(reviewCard).join('')}</div></div>
</section>

<section class="sec faq" id="faq"><div class="wrap grid">
  <div class="side">
    <span class="k" data-reveal>${c.faqHead.k}</span>
    <h2 class="h2" data-split>${c.faqHead.h}</h2>
    <p data-reveal>Straight answers, backed by what real customers said about us on Google. Got a question that isn’t here? Ask Reilly directly.</p>
    <div data-reveal>${callBtn()}</div>
  </div>
  <div class="qas">
    ${c.faq.map((f, i) => `<div class="qa${i === 0 ? ' open' : ''}" data-reveal><button aria-expanded="${i === 0}" aria-controls="qa${i}"><span>${f.q}</span>${I.plus}</button><div class="ans" id="qa${i}"><div><p>${f.a}</p>${gProof(f.proofs)}</div></div></div>`).join('\n    ')}
  </div>
</div></section>

<section class="sec process" id="quote"><div class="wrap">
  <span class="k" data-reveal>${c.process.k}</span>
  <h2 class="h2" data-split>${c.process.h}</h2>
  <div class="steps" id="steps">
    <div class="steps-line"><i id="stepsFill"></i></div>
    ${c.process.steps.map((s, i) => `<div class="step" data-reveal><span class="num">${pad(i + 1)}</span><div><h3>${s.h}</h3><p>${s.p}</p></div></div>`).join('\n    ')}
  </div>

  <div class="offer" data-reveal>
    <div>
      <span class="k">${c.offer.k}</span>
      <h2 class="h2">${c.offer.h}</h2>
      <p>${c.offer.p}</p>
      <a class="bigphone" href="tel:${B.tel}">${I.phone}${B.phone}</a>
      <div class="em-note"><i></i>${B.emergency} · ${B.hours}</div>
      <div class="tip">${c.offer.winter}</div>
    </div>
    <form class="quote" id="quoteForm" novalidate>
      <div class="fld"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required></div>
      <div class="fld"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required></div>
      <div class="fld"><label for="f-email">Email</label><input id="f-email" name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false"></div>
      <div class="fld"><label for="f-town">Town</label><input id="f-town" name="town" autocomplete="address-level2" placeholder="Morden, Winkler, ..."></div>
      <div class="fld full"><label for="f-msg">What’s going on?</label><textarea id="f-msg" name="msg" placeholder="e.g. Breaker trips when the dryer runs, or quote for an EV charger"></textarea></div>
      <fieldset class="fld full"><legend>How soon?</legend><div class="urg">
        <input type="radio" name="when" id="u1" value="Emergency"><label for="u1">Emergency</label>
        <input type="radio" name="when" id="u2" value="This week" checked><label for="u2">This week</label>
        <input type="radio" name="when" id="u3" value="Planning ahead"><label for="u3">Planning ahead</label>
      </div></fieldset>
      <input class="hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="btn btn-call" type="submit" data-magnetic>${I.bolt}<span>Send my request</span></button>
      <p class="f-note">Free, no-obligation quote. Your details go straight to Reilly, never to a list.</p>
      <div class="f-ok" id="fOk" role="status"></div>
    </form>
  </div>
</div></section>

<section class="sec visit" id="visit"><div class="wrap">
  <div class="map-card" id="mapCard" data-reveal>
    <iframe title="Map showing RMaddock Electric at ${esc(B.street)}, ${esc(B.city)}" src="https://www.google.com/maps?q=${encodeURIComponent(`${B.name}, ${B.street}, ${B.city}, ${B.region} ${B.postal}`)}&z=13&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" tabindex="-1"></iframe>
    <span class="map-pin" aria-hidden="true"></span>
    <div class="map-shield" aria-hidden="true"></div>
    <button class="map-hint" type="button">Explore map</button>
    <div class="map-panel">
      <div><span class="k">Find us</span><h2 class="h2">Right here in <em>Morden.</em></h2></div>
      <div class="map-list">
        <span>${I.pin}${B.street}, ${B.city}, ${B.region} ${B.postal}</span>
        <span>${I.clock}${B.hours}</span>
        <span>${I.bolt}${B.emergency}</span>
      </div>
      <div class="map-btns"><a class="btn btn-call" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${B.name}, ${B.street}, ${B.city}, ${B.region} ${B.postal}`)}" target="_blank" rel="noopener" data-magnetic>${I.pin}<span>Get directions</span></a><a class="btn btn-ghost" href="tel:${B.tel}">${I.phone}<span>${B.phone}</span></a></div>
    </div>
  </div>
</div></section>

<footer class="site-foot">
  <div class="wrap">
    <div class="f-top">
      <div>${logo()}<p class="f-line">${c.foot.line}</p></div>
      <div class="f-col"><h4>Contact</h4><a href="tel:${B.tel}">${I.phone}${B.phone}</a><a href="mailto:${B.email}">${I.mail}Email us</a><span>${I.pin}${B.street}, ${B.city}, ${B.region}</span></div>
      <div class="f-col"><h4>Hours</h4><span>${I.clock}${B.hours}</span><span>${I.bolt}${B.emergency}</span></div>
      <div class="f-col"><h4>Follow</h4><a href="${B.instagram}" target="_blank" rel="noopener">${I.ig}Instagram</a><a href="${B.facebook}" target="_blank" rel="noopener">${I.fb}Facebook</a><a href="${B.googleUrl}" target="_blank" rel="noopener">${I.star}Google reviews</a></div>
    </div>
    <div class="f-bot"><span>© ${new Date().getFullYear()} ${B.name}. Locally owned and operated in ${B.city}, Manitoba.</span><span class="credit">Designed by <a href="${c.foot.creditUrl}" target="_blank" rel="noopener">${c.foot.credit}</a></span><a href="#top">Back to top ↑</a></div>
  </div>
</footer>

<div class="mbar" id="mbar">${callBtn('', 'Call Reilly')}<a class="btn btn-ghost" href="#quote"><span>Free quote</span></a></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"></script>
<script src="https://unpkg.com/split-type@0.3.4/umd/index.min.js"></script>
<script src="_shared/premium2.js"></script>
<script>
(function(){
  const D=document,root=D.documentElement,$=(s,c=D)=>c.querySelector(s),$$=(s,c=D)=>[...c.querySelectorAll(s)];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  const touch=matchMedia('(hover:none),(pointer:coarse)').matches||navigator.maxTouchPoints>1;
  // pinch-zoom changes innerWidth/innerHeight and fires resize on iPhone; layout maths ignores that and keeps the real screen size
  const zoomed=()=>!!(window.visualViewport&&visualViewport.scale>1.01);
  let VW=innerWidth,VH=innerHeight;const vport=()=>{if(!zoomed()){VW=innerWidth;VH=innerHeight;}};
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const ease=t=>1-Math.pow(1-t,3);
  const lenis=window.__lenis;

  /* ---------- loader: current traces the mark, meter climbs to 347V, power on ---------- */
  const loader=$('#loader');
  // scroll is held still while the loader runs by cancelling input, never by toggling overflow (iOS can leave pinned elements broken after that)
  const keys=new Set(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' ','Spacebar']);
  const hold=e=>{if(e.type!=='keydown'||keys.has(e.key))e.preventDefault();};
  const lockOpts={passive:false,capture:true};
  function lock(on){['wheel','touchmove','keydown'].forEach(t=>on?window.addEventListener(t,hold,lockOpts):window.removeEventListener(t,hold,lockOpts));}
  function ready(){lock(false);D.body.classList.add('ready','power');setTimeout(()=>D.body.classList.add('powered'),2200);if(lenis)lenis.start();}
  if(reduce||!loader){if(loader)loader.remove();ready();}
  else{
    if(lenis)lenis.stop();lock(true);
    const svg=$('.ld-mark',loader),paths=$$('path',svg),spark=$('.ld-spark',svg),num=$('.ld-num',loader),bar=$('.ld-bar i',loader),lab=$('.ld-lab',loader),core=$('.ld-core',loader);
    const lens=paths.map(p=>{const l=p.getTotalLength();p.style.strokeDasharray=l;p.style.strokeDashoffset=l;return l;});
    const g=paths[1],gl=lens[1];
    let seen=false;try{seen=sessionStorage.getItem('rme-ld')==='1';sessionStorage.setItem('rme-ld','1');}catch(e){}
    const DRAW=seen?900:1500,MIN=seen?1500:2500,MAX=5000;
    let loaded=D.readyState==='complete';addEventListener('load',()=>loaded=true);
    const t0=performance.now();let filled=false,exiting=false;
    (function tick(now){
      const t=now-t0,p=clamp(t/DRAW),e=ease(p);
      paths.forEach((path,i)=>path.style.strokeDashoffset=lens[i]*(1-e));
      if(p<1){const pt=g.getPointAtLength(gl*e);spark.setAttribute('cx',pt.x);spark.setAttribute('cy',pt.y);}
      const m=ease(clamp(t/(DRAW+250)));num.textContent=String(Math.round(347*m)).padStart(3,'0');bar.style.transform='scaleX('+m+')';
      if(!filled&&p>=1){filled=true;svg.classList.add('filled');core.classList.add('flick');lab.textContent='Power on';}
      if(!exiting&&filled&&((t>MIN&&loaded)||t>MAX)){exiting=true;loader.classList.add('exit');setTimeout(ready,260);setTimeout(()=>loader.remove(),1300);return;}
      requestAnimationFrame(tick);
    })(t0);
  }

  /* ---------- nav + mobile bar ---------- */
  const nav=$('#nav'),mbar=$('#mbar');
  function onNav(){const y=scrollY;nav.classList.toggle('solid',y>40);if(mbar)mbar.classList.toggle('on',y>innerHeight*.7&&y<D.documentElement.scrollHeight-innerHeight*1.4);}
  addEventListener('scroll',onNav,{passive:true});onNav();

  /* ---------- section menu (phones + tablets) ---------- */
  const mtog=$('#mtog'),mmenu=$('#mmenu');
  if(mtog&&mmenu){
    let mOpen=false;
    const setMenu=on=>{if(on===mOpen)return;mOpen=on;D.body.classList.toggle('mopen',on);mtog.setAttribute('aria-expanded',on);mtog.setAttribute('aria-label',on?'Close menu':'Open menu');
      if(lenis)on?lenis.stop():lenis.start();
      if(on){const f=$('a',mmenu);if(f)setTimeout(()=>f.focus({preventScroll:true}),60);}else if(D.activeElement&&mmenu.contains(D.activeElement))mtog.focus({preventScroll:true});};
    mtog.addEventListener('click',()=>setMenu(!mOpen));
    // runs before the smooth-scroll anchor handler below, so Lenis is running again when it scrolls
    $$('a',mmenu).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
    addEventListener('keydown',e=>{if(e.key==='Escape'&&mOpen)setMenu(false);});
    // keep the page behind still while the menu is open (no overflow toggling: iOS can break pinned sections after that)
    mmenu.addEventListener('touchmove',e=>{if(mmenu.scrollHeight<=mmenu.clientHeight+1)e.preventDefault();},{passive:false});
    mmenu.addEventListener('wheel',e=>{if(mmenu.scrollHeight<=mmenu.clientHeight+1)e.preventDefault();},{passive:false});
    matchMedia('(min-width:1081px)').addEventListener('change',m=>{if(m.matches)setMenu(false);});
  }

  /* ---------- anchors through Lenis ---------- */
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');const t=id==='#top'?0:$(id);if(t===null)return;e.preventDefault();
    const target=id==='#quote'?$('.offer')||t:t;
    if(lenis)lenis.scrollTo(target===0?0:target,{offset:id==='#top'?0:-80,duration:1.4});else (target===0?scrollTo({top:0,behavior:'smooth'}):target.scrollIntoView({behavior:'smooth'}));}));

  /* ---------- word-lit story ---------- */
  const lit=$('#lit');let words=[];
  if(lit){const txt=lit.textContent;lit.innerHTML=txt.split(/(\\s+)/).map(w=>/^\\s+$/.test(w)?w:'<span class="w">'+w+'</span>').join('');words=$$('.w',lit);}
  let litN=-1;

  /* ---------- hero clip-expand (transform-only, so tablets stay smooth) ---------- */
  const hero=$('#top'),copy=$('#heroCopy'),media=$('#heroMedia'),frames=media?$$('.hc',media):[],inner=$('#heroInner'),heroImg=$('#heroInner img'),cap=$('#heroCap'),hint=$('#hint');
  let topInset=0,heroH=0,mW=1,mH=1,heroP=-1,heroOpen=null;
  function measure(){vport();topInset=Math.min(VH*.8,copy.offsetTop+copy.offsetHeight+(VW<720?20:34));heroH=hero.offsetHeight;mW=media.offsetWidth||1;mH=media.offsetHeight||1;heroP=-1;heroOpen=null;}
  // photo window at progress e (0 = framed, 1 = full screen): four rounded frames that only slide, one per corner
  // phones use 2D moves so the frames stop being separate graphics layers once the open animation ends
  const mv=touch?(el,a,c)=>{el.style.transform='translate('+a.toFixed(1)+'px,'+c.toFixed(1)+'px)';}:(el,a,c)=>{el.style.transform='translate3d('+a.toFixed(1)+'px,'+c.toFixed(1)+'px,0)';};
  function setHero(e,vw,vh){const P=30,o=P*e*e*e,x=(vw<720?12:vw*.04)*(1-e),t=topInset*(1-e),b=(vh*.03)*(1-e);
    const L=x-o,T=t-o,dx=2*(o-x-P),dy=2*(o-P)-t-b;
    mv(frames[0],L,T);mv(frames[1],dx,dy);mv(frames[2],0,-dy);mv(frames[3],-dx,dy);mv(inner,-L,-T-dy);}
  // touch devices: the hero opens as a timed animation the GPU runs by itself (no script per scroll frame)
  if(touch&&hero){hero.classList.add('hero-touch');if(!reduce)requestAnimationFrame(()=>requestAnimationFrame(()=>hero.classList.add('hx')));}

  /* ---------- parallax + circuits ---------- */
  const parEls=touch?[]:$$('[data-par]'),band=touch?null:$('#bandImg'),stdList=$('#stdList'),stdFill=$('#stdFill'),stdItems=$$('.std-item'),steps=$('#steps'),stepsFill=$('#stepsFill'),stepEls=$$('.step');
  let ticking=false;
  function frame(){
    ticking=false;vport();const vh=VH,vw=VW;
    // read phase (no style writes in between, so the browser lays out once per frame)
    const hTop=hero?hero.getBoundingClientRect().top:0;
    const lr=words.length?lit.getBoundingClientRect():null;
    const pr=parEls.map(el=>el.getBoundingClientRect());
    const br=band?band.parentElement.getBoundingClientRect():null;
    const sr=stdList?stdList.getBoundingClientRect():null;
    const sTops=stdList&&sr.top<vh&&sr.bottom>0?stdItems.map(it=>it.getBoundingClientRect().top):null;
    const tr=steps?steps.getBoundingClientRect():null;
    // write phase
    if(hero){
      if(touch){const o=reduce||hTop<-8;if(o!==heroOpen){heroOpen=o;setHero(o?1:0,vw,vh);hero.classList.toggle('open',o);}}
      else{const p=reduce?1:clamp(-hTop/(heroH-vh));if(p!==heroP){heroP=p;
        const e=ease(clamp(p/.72));
        setHero(e,vw,vh);
        heroImg.style.transform='scale('+(1.18-.18*e).toFixed(4)+')';
        copy.style.opacity=clamp(1-p*2.6);copy.style.transform='translate3d(0,'+(-p*140).toFixed(1)+'px,0)';
        const cp=clamp((p-.5)/.3);cap.style.opacity=cp;cap.style.transform='translate3d(0,'+(30*(1-cp)).toFixed(1)+'px,0)';
        if(hint)hint.style.opacity=p>.03?0:.8;
      }}
    }
    // lit words
    if(lr){const p=clamp((vh*.82-lr.top)/(lr.height+vh*.3));const n=Math.round(p*words.length*1.08);
      if(n!==litN){litN=n;words.forEach((w,i)=>w.classList.toggle('on',i<n||reduce));}}
    // parallax (only elements near the screen)
    parEls.forEach((el,i)=>{const r=pr[i];if(r.bottom<-200||r.top>vh+200)return;const c=(r.top+r.height/2-vh/2);el.style.translate='0 '+(c*+el.dataset.par).toFixed(1)+'px';});
    if(br&&br.bottom>0&&br.top<vh){const p=(br.top+br.height/2-vh/2)/vh;band.style.transform='translate3d(0,'+(p*-9).toFixed(2)+'%,0)';}
    // standard circuit
    if(sTops){const p=clamp((vh*.62-sr.top)/sr.height);stdFill.style.transform='scaleY('+p.toFixed(4)+')';
      stdItems.forEach((it,i)=>it.classList.toggle('on',sTops[i]<vh*.62));}
    // steps line
    if(tr&&tr.top<vh&&tr.bottom>0){const p=clamp((vh*.8-tr.top)/(tr.height+vh*.2));const vert=vw<=720;
      stepsFill.style.transform=vert?'scaleY('+p.toFixed(4)+')':'scaleX('+p.toFixed(4)+')';
      stepEls.forEach((s,i)=>s.classList.toggle('on',p>=(i/(stepEls.length-1))*.92));}
  }
  function req(){if(!ticking){ticking=true;requestAnimationFrame(frame);}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',()=>{if(zoomed())return;measure();req();});
  measure();frame();
  if(D.fonts&&D.fonts.ready)D.fonts.ready.then(()=>{measure();req();});

  /* ---------- earlier reveals: fire as soon as an element enters the screen (engine waits until it is well inside) ---------- */
  if(!reduce){const io2=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io2.unobserve(t);
    if(t.hasAttribute('data-split'))$$('.split-line',t).forEach((l,i)=>setTimeout(()=>l.classList.add('in'),i*90));else t.classList.add('in');}),{rootMargin:'0px 0px -3% 0px',threshold:0});
    $$('[data-reveal],[data-split]').forEach(n=>io2.observe(n));}

  /* ---------- clip reveals ---------- */
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),touch?{rootMargin:'0px 0px -3% 0px',threshold:0}:{rootMargin:'0px 0px -10% 0px',threshold:.12});
  $$('[data-clip]').forEach(el=>io.observe(el));

  /* ---------- services cursor preview ---------- */
  const prev=$('#svcPrev'),prevImg=prev&&$('img',prev);
  if(fine&&prev){
    let mx=0,my=0,px=0,py=0,on=false,sc=.85,ox=170;
    addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;},{passive:true});
    (function loop(){const gx=mx>innerWidth-520?-470:170;ox+=(gx-ox)*.1;px+=(mx-px)*.14;py+=(my-py)*.14;sc+=((on?1:.85)-sc)*.14;prev.style.transform='translate3d('+(px+ox)+'px,'+Math.max(16,Math.min(innerHeight-400,py-190))+'px,0) scale('+sc.toFixed(3)+')';requestAnimationFrame(loop);})();
    $$('#svcList .svc').forEach(row=>{
      row.addEventListener('mouseenter',()=>{const s=row.dataset.img;if(!s){on=false;prev.classList.remove('on');return;}if(prevImg.getAttribute('src')!==s)prevImg.src=s;on=true;prev.classList.add('on');});
      row.addEventListener('mouseleave',()=>{on=false;prev.classList.remove('on');});
    });
  }

  /* ---------- reviews: auto-rotating, draggable, inertial marquee ----------
     The rotation is a Web Animation, so the GPU runs it without any script per frame.
     Script only steps in while someone drags or flicks it, then hands the loop back. */
  // phones: a script moves the strip instead of a Web Animation. iPhone keeps an animated layer's whole length in graphics
  // memory (the reviews strip is about 15,000px wide), and pinch-zoom multiplies that until the page crashes. A layer moved by
  // script only keeps the part that is on screen. Same interface as an Animation, so the drag and flick code is shared.
  const scriptAnim=apply=>{let t=0,r=1,on=false,last=0,id=0;const f=now=>{if(!on)return;if(last)t+=(now-last)*r;last=now;apply(t);id=requestAnimationFrame(f);};
    return{get currentTime(){return t;},set currentTime(v){t=v;apply(t);},play(){if(on)return;on=true;last=0;id=requestAnimationFrame(f);},
      pause(){on=false;cancelAnimationFrame(id);},cancel(){on=false;cancelAnimationFrame(id);},updatePlaybackRate(v){r=v;}};};
  $$('.rv-row').forEach(row=>{
    const track=$('.rv-track',row),dir=+row.dataset.dir,speed=+row.dataset.speed; // px per second
    let W=1,D=1,anim=null,drag=false,glide=0,visible=false,hover=false,lastX=0,lastT=0,v=0,moved=0;
    const pos=()=>{const f=(anim?anim.currentTime%D:0)/D;return dir<0?-f*W:-(1-f)*W;}; // current x in (-W,0]
    const seek=x=>{x%=W;if(x>0)x-=W;const f=-x/W;anim.currentTime=(dir<0?f:1-f)*D;};
    const rate=()=>hover&&fine?.18:1;
    const setRate=()=>{if(anim.updatePlaybackRate)anim.updatePlaybackRate(rate());else anim.playbackRate=rate();};
    const go=()=>{if(!anim||drag||glide)return;if(visible){setRate();anim.play();}else anim.pause();};
    function build(){const x=anim?pos():0;if(anim)anim.cancel();W=track.scrollWidth/2;D=W/speed*1000;
      const a='translate3d(0,0,0)',b='translate3d('+(-W)+'px,0,0)';
      anim=touch?scriptAnim(t=>{const f=(t%D)/D;track.style.transform='translate3d('+(dir<0?-f*W:-(1-f)*W).toFixed(2)+'px,0,0)';})
        :track.animate(dir<0?[{transform:a},{transform:b}]:[{transform:b},{transform:a}],{duration:D,iterations:Infinity,easing:'linear'});
      anim.pause();seek(x);go();}
    build();let rz=0;addEventListener('resize',()=>{if(zoomed())return;clearTimeout(rz);rz=setTimeout(build,200);});
    new IntersectionObserver(es=>{visible=es[0].isIntersecting;go();}).observe(row);
    row.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag=true;cancelAnimationFrame(glide);glide=0;moved=0;v=0;lastX=e.clientX;lastT=performance.now();anim.pause();row.classList.add('drag');row.setPointerCapture(e.pointerId);});
    row.addEventListener('pointermove',e=>{if(!drag)return;const now=performance.now(),dx=e.clientX-lastX,dt=Math.max(1,now-lastT);
      moved+=Math.abs(dx);seek(pos()+dx);v=v*.5+(dx/dt)*.5;lastX=e.clientX;lastT=now;});
    const up=()=>{if(!drag)return;drag=false;row.classList.remove('drag');v=clamp(v,-2.4,2.4);
      // flick: coast to a stop, then the GPU loop takes over again from wherever it landed
      let prev=performance.now();const step=now=>{const dt=Math.min(48,now-prev);prev=now;v*=Math.pow(.994,dt);seek(pos()+v*dt);
        if(Math.abs(v)>.02){glide=requestAnimationFrame(step);}else{glide=0;go();}};
      glide=requestAnimationFrame(step);};
    row.addEventListener('pointerup',up);row.addEventListener('pointercancel',up);
    row.addEventListener('mouseenter',()=>{hover=true;if(!drag&&!glide)setRate();});
    row.addEventListener('mouseleave',()=>{hover=false;if(!drag&&!glide)setRate();});
    row.addEventListener('click',e=>{if(moved>6){e.preventDefault();e.stopPropagation();}},true);
  });

  /* ---------- recent work: load the photos just before the strip scrolls in, so cards never pop in mid-slide ---------- */
  const wkRow=$('.wk-row');
  if(wkRow){const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){$$('img',wkRow).forEach(i=>i.loading='eager');io.disconnect();}},{rootMargin:'900px 0px'});io.observe(wkRow);}

  /* ---------- map: styled + still until the visitor chooses to explore ---------- */
  const mapCard=$('#mapCard');
  if(mapCard){const live=()=>{mapCard.classList.add('is-live');const f=$('iframe',mapCard);f.removeAttribute('tabindex');};$$('.map-shield,.map-hint',mapCard).forEach(b=>b.addEventListener('click',live));}

  /* ---------- green glow layer follows scroll progress ---------- */
  const hue=$('.hue');
  if(hue&&touch)hue.classList.add('still');
  else if(hue){let tk=0;const upd=()=>{tk=0;const h=document.documentElement.scrollHeight-innerHeight;hue.style.setProperty('--p',(h>0?scrollY/h:0).toFixed(4));};addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(upd);},{passive:true});upd();}

  /* ---------- FAQ accordion ---------- */
  $$('.std-q').forEach(b=>b.addEventListener('click',()=>{const it=b.closest('.std-item'),open=!it.classList.contains('open');it.classList.toggle('open',open);b.setAttribute('aria-expanded',open);}));
  $$('.qa button').forEach(b=>b.addEventListener('click',()=>{const qa=b.closest('.qa'),open=!qa.classList.contains('open');qa.classList.toggle('open',open);b.setAttribute('aria-expanded',open);}));

  /* ---------- quote form: sends in the background straight to RME's inbox (Web3Forms), no email app ---------- */
  const form=$('#quoteForm'),ok=$('#fOk');
  const callLink='<a href="tel:${B.tel}">${B.phone}</a>';
  if(form)form.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(form);
    const name=(f.get('name')||'').trim(),phone=(f.get('phone')||'').trim();
    ok.classList.remove('err');
    if(!name||!phone){ok.textContent='Please add your name and a phone number so Reilly can reach you.';ok.classList.add('on');(name?$('#f-phone'):$('#f-name')).focus();return;}
    const mailEl=$('#f-email'),email=(f.get('email')||'').trim();
    if(email&&!mailEl.checkValidity()){ok.textContent='That email address doesn’t look right. Please check it, or leave it blank.';ok.classList.add('on');mailEl.focus();return;}
    if(f.get('botcheck'))return;
    const btn=$('button[type=submit]',form),lbl=$('span',btn),town=(f.get('town')||'').trim(),when=f.get('when')||'',msg=(f.get('msg')||'').trim();
    btn.disabled=true;lbl.textContent='Sending…';ok.classList.remove('on');
    const note=t=>{ok.classList.remove('err');ok.innerHTML=t;ok.classList.add('on');};
    const slow1=setTimeout(()=>note('Still sending, this can take a few seconds. Please keep this page open.'),6000);
    const slow2=setTimeout(()=>note('Still sending. Please keep this page open. In a hurry? Call or text Reilly at '+callLink+'.'),25000);
    try{
      const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({access_key:'${B.formKey}',subject:'New quote request: '+name+(town?' ('+town+')':'')+' · '+when,from_name:'RMaddock Electric website',
          'Name':name,'Phone':phone,...(email?{email}:{}),'Town':town||'Not given','How soon':when,'What is going on':msg||'Not given','Sent from':location.href})});
      const d=await r.json().catch(()=>({}));
      if(!r.ok||d.success!==true)throw new Error(d.message||('HTTP '+r.status));
      form.reset();
      const first=D.createElement('b');first.textContent=name.split(' ')[0];
      ok.innerHTML='Thanks, <span></span>. Your request is on its way to Reilly, and he’ll get back to you soon. Can’t wait? Call or text '+callLink+'.';
      ok.querySelector('span').replaceWith(first);
    }catch(err){
      ok.classList.add('err');
      ok.innerHTML='Sorry, that didn’t go through. Please call or text Reilly at '+callLink+', or email <a href="mailto:${B.email}">${B.email}</a>.';
    }
    clearTimeout(slow1);clearTimeout(slow2);ok.classList.add('on');btn.disabled=false;lbl.textContent='Send my request';});

  /* ---------- pause footer FX while it is off-screen ---------- */
  const sfoot=$('.site-foot');if(sfoot){sfoot.classList.add('fx-off');new IntersectionObserver(es=>sfoot.classList.toggle('fx-off',!es[0].isIntersecting),{rootMargin:'200px 0px'}).observe(sfoot);}

  /* ---------- footer: extra floating particles in the aurora ---------- */
  const fx=$('.site-foot .footfx');
  if(fx&&!reduce)for(let i=0;i<26;i++){const d=D.createElement('div');d.className='dot'+(i%4===0?' big':'');d.style.left=(2+Math.random()*96)+'%';d.style.bottom=(Math.random()*40)+'%';
    d.style.animationDuration=(7+Math.random()*9).toFixed(1)+'s';d.style.animationDelay=(-Math.random()*12).toFixed(1)+'s';fx.appendChild(d);}
})();
</script>
<!-- GoHighLevel external tracking: copies each quote-form submission into Reilly's GoHighLevel account (the form still emails him via Web3Forms) -->
<script src="https://link.valleydigital.co/js/external-tracking.js" data-tracking-id="tk_79fa31bb525141f89fde0cf9bf424e59"></script>
</body></html>`;
};
