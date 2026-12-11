// script.js

document.addEventListener('DOMContentLoaded', () => {
  // Resolve a path for GitHub Pages project sites (handles subpath like /4-053-fundamentals/)
  function resolveRepoPath(p) {
    if (!p) return '';
    // leave full URLs alone
    if (/^https?:\/\//i.test(p)) return p;
    // strip any leading slashes to avoid domain-root fetches
    p = p.replace(/^\/+/, '');
    // current directory of the page (e.g., '/4-053-fundamentals/')
    const base = window.location.pathname.replace(/\/[^/]*$/, '/');
    return base + p;
  }

  async function renderMarkdownFromTxt(el) {
    const src = el.getAttribute('data-src');
    if (!src) return;

    const url = resolveRepoPath(src);

    try {
      const res = await fetch(url, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const txt = await res.text();
      el.innerHTML = marked.parse(txt);
    } catch (err) {
      console.warn(`Could not load ${src}:`, err);
      // Optional friendly fallback in the UI:
      // el.innerHTML = '<em>Content unavailable.</em>';
    }
  }

  document.querySelectorAll('.markdown[data-src]').forEach(renderMarkdownFromTxt);

  // Drag to slide the banner photo
  const banner = document.querySelector('.banner');
  if (banner) {
    let startX = 0, startScroll = 0;
    banner.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;   // touch uses native swipe
      startX = e.clientX;
      startScroll = banner.scrollLeft;
      banner.classList.add('dragging');
      banner.setPointerCapture(e.pointerId);
    });
    banner.addEventListener('pointermove', (e) => {
      if (!banner.classList.contains('dragging')) return;
      banner.scrollLeft = startScroll - (e.clientX - startX);
    });
    const stop = () => banner.classList.remove('dragging');
    banner.addEventListener('pointerup', stop);
    banner.addEventListener('pointercancel', stop);
  }
});
