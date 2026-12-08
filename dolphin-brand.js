/* Keep the same brand on the standalone outlet pages and the landing iframe. */
(() => {
  'use strict';

  const base = new URL('./', document.currentScript.src);
  const stylesheet = new URL('dolphin-brand.css?v=deep-current-v1', base).href;
  const logo = new URL('logo.png', base).href;
  const outlets = /\/dolphin-(bungalow|lounge|restaurant|show)\.html$/;

  function applyBrand(page) {
    const path = new URL(page.URL).pathname;
    const outlet = path.match(outlets);
    if (!outlet && page !== document) return;

    const meta = page.querySelector('meta[name="theme-color"]') || page.createElement('meta');
    meta.name = 'theme-color';
    meta.content = '#245a6d';
    if (!meta.isConnected) page.head.append(meta);

    if (!page.querySelector('link[data-dolphin-brand]')) {
      const link = page.createElement('link');
      link.rel = 'stylesheet';
      link.href = stylesheet;
      link.dataset.dolphinBrand = '';
      page.head.append(link);
    }

    if (!outlet) return;
    page.documentElement.dataset.dolphinOutlet = outlet[1];
    for (const heading of page.querySelectorAll('h1')) {
      if (heading.textContent.trim() !== 'DOLPHIN') continue;
      const image = page.createElement('img');
      image.src = logo;
      image.alt = 'Dolphin Ha Long Cruise';
      image.width = 180;
      image.height = 54;
      image.decoding = 'async';
      if (heading.closest('#welcome-screen') || heading.classList.contains('text-5xl')) {
        heading.dataset.size = 'welcome';
      }
      heading.classList.add('guest-brand-mark');
      heading.replaceChildren(image);
    }
  }

  applyBrand(document);
  const frame = document.getElementById('app-frame');
  if (frame) {
    const brandOutlet = () => {
      const page = frame.contentDocument;
      if (page && page.location.origin === base.origin) applyBrand(page);
    };
    frame.addEventListener('load', brandOutlet);
    brandOutlet();
  }
})();
