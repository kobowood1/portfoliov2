/* v2 — clock, scroll-spy, hover preview, gallery buttons, before/after, reveals. */
{
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Live Phoenix time (Arizona does not observe DST: MST all year)
  const clock = document.querySelector('[data-clock]');
  const tick = () => {
    if (!clock) return;
    try {
      const t = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Phoenix', hour: 'numeric', minute: '2-digit' }).format(new Date());
      clock.textContent = t + ' MST';
    } catch (e) { clock.textContent = 'MST'; }
  };
  tick(); setInterval(tick, 30000);

  // Scroll-spy for the side index and case-study contents
  const spyLinks = [...document.querySelectorAll('[data-spy] a[href^="#"]')];
  if (spyLinks.length && 'IntersectionObserver' in window) {
    const map = new Map(spyLinks.map(a => [a.getAttribute('href').slice(1), a]));
    const seen = new Map();
    const spy = new IntersectionObserver(entries => {
      entries.forEach(e => seen.set(e.target.id, e.isIntersecting ? e.boundingClientRect.top : null));
      let best = null, bestTop = Infinity;
      seen.forEach((top, id) => { if (top !== null && top < bestTop) { best = id; bestTop = top; } });
      if (best) spyLinks.forEach(a => a.classList.toggle('on', a === map.get(best)));
    }, { rootMargin: '-20% 0px -55% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }

  // Hover preview that follows the pointer over the work index
  const peek = document.querySelector('.peek');
  const peekImg = peek && peek.querySelector('img');
  if (peek && window.matchMedia('(hover: hover) and (min-width: 761px)').matches) {
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => {
      cx += (x - cx) * (reduce ? 1 : 0.18); cy += (y - cy) * (reduce ? 1 : 0.18);
      peek.style.left = cx + 'px'; peek.style.top = cy + 'px';
      if (Math.abs(x - cx) > .5 || Math.abs(y - cy) > .5) raf = requestAnimationFrame(loop); else raf = 0;
    };
    document.querySelectorAll('.work a').forEach(a => {
      const show = () => {
        peekImg.src = a.dataset.peek; peekImg.alt = '';
        peekImg.className = a.dataset.fit === 'contain' ? 'contain' : '';
        peek.classList.add('show');
      };
      a.addEventListener('mouseenter', e => { x = cx = e.clientX + 170; y = cy = e.clientY; show(); loop(); });
      a.addEventListener('mousemove', e => { x = e.clientX + 170; y = e.clientY; if (!raf) raf = requestAnimationFrame(loop); });
      a.addEventListener('mouseleave', () => peek.classList.remove('show'));
    });
  }

  // Gallery strip buttons
  const strip = document.querySelector('.strip');
  document.querySelectorAll('[data-strip]').forEach(b => b.addEventListener('click', () => {
    if (!strip) return;
    strip.scrollBy({ left: (b.dataset.strip === 'next' ? 1 : -1) * strip.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
  }));

  // Before / after comparisons
  document.querySelectorAll('.compare input').forEach(r => {
    const box = r.closest('.compare');
    const set = () => box.style.setProperty('--pos', r.value + '%');
    r.addEventListener('input', set); set();
  });

  // One-time reveals, only when motion is allowed
  if (!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('motion');
    const els = [...document.querySelectorAll('.rv')];
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); io.observe(el); });
  }
}
