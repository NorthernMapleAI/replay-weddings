import { cp, mkdir, writeFile } from 'node:fs/promises';
import { about, business, faq, images, packages } from './src/content.mjs';

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const { name, founder, url, email, phone, telephone, currency, description, areas } = business;
const title = 'Replay Weddings | Wedding Photography & Films in Ottawa–Gatineau and the GTA';
const navigation = [['films', 'Film Styles'], ['packages', 'Packages'], ['about', 'About'], ['faq', 'FAQ'], ['inquire', 'Inquire']];
const picture = ([file, alt], sizes, hero = false) => `<img src="assets/${file}-960.webp"
  srcset="assets/${file}-480.webp 480w, assets/${file}-960.webp 960w, assets/${file}-1440.webp 1440w"
  sizes="${sizes}" alt="${escape(alt)}" ${hero ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
const mail = `<a href="mailto:${escape(email)}">${escape(email)}</a>`;
const call = `<a href="tel:${escape(telephone)}">${escape(phone)}</a>`;
const schema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name, url, email, telephone,
  founder: { '@type': 'Person', name: founder },
  areaServed: [...areas.map(area => area.name), 'Ontario', 'Canada'],
};

const html = `<!doctype html>
<html lang="en-CA">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#171513">
  <link rel="canonical" href="${escape(url)}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_CA">
  <meta property="og:site_name" content="${escape(name)}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${escape(url)}">
  <meta property="og:image" content="${escape(url)}assets/social.jpg">
  <meta property="og:image:alt" content="${escape(images.hero[1])}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
  <link rel="stylesheet" href="styles.css">
  <script src="site.js" defer></script>
</head>
<body id="top">
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="nav-wrap">
      <a class="wordmark" href="#top" aria-label="Replay Weddings home"><span>Replay</span><small>WEDDINGS</small></a>
      <button class="menu-toggle" type="button" aria-controls="navigation" aria-expanded="false" hidden>Menu</button>
      <nav id="navigation" aria-label="Main navigation">
        ${navigation.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}
      </nav>
    </div>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      <picture>
        <source media="(max-width: 700px)" srcset="assets/hero-mobile-480.webp 480w, assets/hero-mobile-960.webp 960w" sizes="100vw">
        ${picture(images.hero, '100vw', true)}
      </picture>
      <div class="shell hero-content">
        <p class="eyebrow">Wedding photography &amp; filmmaking</p>
        <h1 id="hero-title">A wedding film<br>that feels like <em>you.</em></h1>
        <p class="hero-copy">From the quiet moments before the ceremony to the dance floor at full volume. Wedding photography and films in Ottawa–Gatineau, the GTA, and across Canada.</p>
        <div class="actions"><a class="button" href="#inquire">Check Your Date</a><a class="text-link" href="#films">Explore the Film Styles</a></div>
      </div>
    </section>
    <section class="shell section" id="films">
      <header class="section-heading">
        <p class="eyebrow">Film Styles</p>
        <h2>The vows. The dance floor.<br><em>Two ways to replay it.</em></h2>
      </header>
      <div class="film-grid">
        ${packages.slice(0, 2).map((item, index) => `<article class="film ${index ? 'film-dark' : ''}">
          ${picture(item.image, '(max-width: 700px) 92vw, 46vw')}
          <div class="film-text"><p class="eyebrow">${escape(item.type)}</p><h3>${escape(item.name)}</h3>
          <p>${escape(item.description)}</p><a class="text-link" href="#${item.id}">Explore the package</a></div>
        </article>`).join('')}
      </div>
    </section>
    <section class="section packages" id="packages">
      <div class="shell">
        <header class="section-heading">
          <p class="eyebrow">Packages</p><h2>Photo, film, <em>or both.</em></h2>
          <p>Ask us about custom coverage and add-ons for your wedding.</p>
        </header>
        <div class="package-grid">
          ${packages.map(item => `<article class="package" id="${item.id}">
            ${picture(item.image, '(max-width: 700px) 92vw, 46vw')}
            <div class="package-content">
              <p class="eyebrow">${escape(item.type)}${item.label ? ` <span class="badge">${escape(item.label)}</span>` : ''}</p>
              <h3>${escape(item.name)}</h3>
              <p class="price">Starting at <strong>$${escape(item.price)}</strong> ${escape(currency)}</p>
              <ul>${item.includes.map(detail => `<li>${escape(detail)}</li>`).join('')}</ul>
              <a class="button outline" href="#inquire" data-package="${item.id}" aria-label="Inquire about ${escape(item.name)}">Inquire about this package</a>
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>
    <section class="section about" id="about">
      <div class="shell split">
        ${picture(images.gear, '(max-width: 700px) 92vw, 44vw')}
        <div><p class="eyebrow">Behind the camera</p><h2>I’m <em>Mindi.</em></h2>
          ${about.map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}
          <p class="signature">${escape(founder)} <span>Founder, ${escape(name)}</span></p>
        </div>
      </div>
    </section>
    <section class="section shell" id="locations">
      <header class="section-heading"><p class="eyebrow">Where We Work</p><h2>From Ottawa to Toronto.<br><em>And wherever you say “I do.”</em></h2></header>
      <div class="area-grid">${areas.map(area => `<article><h3>${escape(area.name)}</h3><p>${escape(area.text)}</p></article>`).join('')}</div>
      <p class="travel">We travel across Ontario and consider weddings elsewhere in Canada. If you’re celebrating outside our primary areas, include your venue and location so we can talk through coverage.</p>
    </section>
    <section class="section faq" id="faq">
      <div class="shell split">
        <header><p class="eyebrow">FAQ</p><h2>Good to <em>know.</em></h2></header>
        <div class="questions">${faq.map(([q, answer]) => `<details><summary>${escape(q)}</summary><p>${escape(answer)}</p></details>`).join('')}</div>
      </div>
    </section>
    <section class="section inquiry" id="inquire">
      <div class="shell split">
        <header><p class="eyebrow">Inquire</p><h2 id="inquiry-title" tabindex="-1">Tell us about<br><em>your wedding.</em></h2>
          <p>Share what you know so far. We can talk through your date, coverage, and what you’d love to see in your photos or film.</p>
          <address>${mail}<br>${call}</address>
        </header>
        <noscript><p>To inquire, email ${mail} with your name, wedding timeframe, venue or city, and the package you’re considering.</p></noscript>
        <form id="inquiry-form" data-email="${escape(email)}" hidden>
          <div class="fields">
            <label>Name<input name="name" autocomplete="name" required maxlength="100"></label>
            <label>Email<input name="email" type="email" autocomplete="email" required maxlength="254"></label>
            <label>Wedding date or timeframe<input name="date" placeholder="e.g. September 2027" required maxlength="100"></label>
            <label>City or venue<input name="venue" required maxlength="140"></label>
          </div>
          <label>Package of interest<select name="package">
            <option value="">I’m still deciding</option>
            ${packages.map(item => `<option value="${item.id}">${escape(item.name)}</option>`).join('')}
          </select></label>
          <label>Message <span>(optional)</span><textarea name="message" rows="4" maxlength="1000"></textarea></label>
          <p id="email-help">This opens a prefilled draft in your email app. Send it from there, or copy the prepared message if your app doesn’t open.</p>
          <div class="actions"><button type="submit" class="button" aria-describedby="email-help">Open Email to Send Inquiry</button><button type="button" class="text-link" id="copy-inquiry">Copy message</button></div>
          <p class="status" role="status"></p>
          <label id="draft" hidden>Prepared message<textarea id="draft-text" rows="7" readonly></textarea></label>
        </form>
      </div>
    </section>
  </main>
  <footer><div class="shell footer-content">
    <a class="wordmark" href="#top" aria-label="Replay Weddings home"><span>Replay</span><small>WEDDINGS</small></a>
    <p>Ottawa–Gatineau · Greater Toronto Area</p>
    <p>AI-generated editorial imagery for illustration.</p>
  </div></footer>
</body>
</html>`;

await mkdir('dist', { recursive: true });
await Promise.all([
  writeFile('dist/index.html', html),
  writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${url}sitemap.xml\n`),
  writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escape(url)}</loc></url></urlset>\n`),
  cp('src/styles.css', 'dist/styles.css'),
  cp('src/site.js', 'dist/site.js'),
  cp('src/assets', 'dist/assets', { recursive: true }),
]);
