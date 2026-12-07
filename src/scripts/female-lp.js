/* Female Hair Loss LP — form steps, How it works stepper, Ask Vinci */

/* ---------- Lead form ---------- */
const form = document.getElementById('leadForm');
if (form) {
  const steps = [...form.querySelectorAll('.lf__step')];
  const show = (n) => {
    steps.forEach((s) => s.classList.toggle('is-active', +s.dataset.step === n));
    const top = form.getBoundingClientRect().top;
    if (top < 0) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const valid = (step) => {
    const fields = [...step.querySelectorAll('input,select')].filter((el) => el.required);
    const names = new Set();
    let ok = true;
    for (const el of fields) {
      if (el.type === 'radio') { if (names.has(el.name)) continue; names.add(el.name); if (!step.querySelector(`input[name="${el.name}"]:checked`)) ok = false; }
      else if (!el.checkValidity()) ok = false;
    }
    step.classList.toggle('has-err', !ok);
    return ok;
  };
  form.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-next]');
    if (!btn || btn.type === 'submit') return;
    const step = btn.closest('.lf__step');
    if (valid(step)) show(+step.dataset.step + 1);
  });
  form.addEventListener('change', (e) => { const s = e.target.closest('.lf__step'); if (s && s.classList.contains('has-err')) valid(s); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const step = form.querySelector('.lf__step[data-step="4"]');
    if (!valid(step)) return;
    // TODO: send to CRM / form endpoint. Data: Object.fromEntries(new FormData(form))
    window.dataLayer && window.dataLayer.push({ event: 'lead_submit', form: 'female-lp' });
    show(5);
  });
}

/* ---------- How it works: desktop = auto-advance + hover/click; mobile = driven by scroll ---------- */
const hiw = document.querySelector('[data-hiw]');
if (hiw) {
  const tabs = [...hiw.querySelectorAll('.st')];
  const scenes = [...hiw.querySelectorAll('.scene')];
  const pin = hiw.querySelector('.hiw__pin'), track = hiw.querySelector('.hiw__track');
  const mobile = matchMedia('(max-width:1023px)');
  const DUR = 5000;
  let i = -1, timer, visible = false;
  const set = (n) => {
    n = (n + tabs.length) % tabs.length; if (n === i) return; i = n;
    tabs.forEach((t, k) => { t.classList.toggle('is-active', k === i); t.setAttribute('aria-selected', k === i); });
    scenes.forEach((s, k) => { s.classList.toggle('is-active', k === i); s.setAttribute('aria-hidden', k !== i); });
    const bar = tabs[i].querySelector('.st__bar i'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
  };
  const auto = () => { clearTimeout(timer); if (!mobile.matches && visible) timer = setTimeout(() => { set(i + 1); auto(); }, DUR); };
  const go = (n) => { set(n); auto(); };
  // mobile: progress through the track while the stage+steps are pinned
  const fromScroll = () => {
    if (!mobile.matches) return;
    const top = parseFloat(getComputedStyle(pin).top) || 0;
    const p = (top + pin.offsetHeight - track.getBoundingClientRect().top) / track.offsetHeight;
    set(Math.max(0, Math.min(tabs.length - 1, Math.floor(p * tabs.length))));
  };
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; fromScroll(); }); } }, { passive: true });
  mobile.addEventListener('change', () => { clearTimeout(timer); mobile.matches ? fromScroll() : auto(); });
  hiw.style.setProperty('--dur', DUR / 1000 + 's');
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => {
      if (mobile.matches) { // scroll to the point where step k is active
        const top = parseFloat(getComputedStyle(pin).top) || 0;
        const target = scrollY + track.getBoundingClientRect().top - top - pin.offsetHeight + track.offsetHeight * (k + .5) / tabs.length;
        scrollTo({ top: target, behavior: 'smooth' });
      } else go(k);
    });
    t.addEventListener('mouseenter', () => { if (!mobile.matches && matchMedia('(hover:hover)').matches && k !== i) go(k); });
  });
  set(0);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? auto() : clearTimeout(timer); }, { threshold: .25 }).observe(hiw);
}

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Hero parallax: photo moves slower than the page, overlay darkens ---------- */
const hero = document.querySelector('.hero');
const photo = hero && hero.querySelector('.hero__photo');
if (hero && photo && !reduce) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const h = hero.offsetHeight, y = Math.min(window.scrollY, h);
    photo.style.transform = `translate3d(0, ${y * 0.15}px, 0)`;
    hero.style.setProperty('--dk', (y / h * 0.35).toFixed(3));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ---------- Trust bar: numbers count up once when visible ---------- */
const counters = [...document.querySelectorAll('[data-count]')];
if (counters.length) {
  const parse = (str) => { const m = str.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/); if (!m) return null; const raw = m[2]; return { pre: m[1], end: parseFloat(raw.replace(/,/g, '')), dec: (raw.split('.')[1] || '').length, comma: raw.includes(','), suf: m[3] }; };
  const fmt = (n, p) => { let s = n.toFixed(p.dec); if (p.comma) s = Number(s).toLocaleString('en-GB', { minimumFractionDigits: p.dec, maximumFractionDigits: p.dec }); return p.pre + s + p.suf; };
  const run = (el) => {
    const p = parse(el.dataset.count); if (!p) return;
    el.style.minWidth = el.getBoundingClientRect().width + 'px';
    const t0 = performance.now(), D = 1400;
    const step = (t) => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(p.end * e, p); if (k < 1) requestAnimationFrame(step); else el.textContent = el.dataset.count; };
    el.textContent = fmt(0, p); requestAnimationFrame(step);
  };
  if (reduce) { /* leave final values */ } else {
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { io.unobserve(en.target); run(en.target); } }), { threshold: 0.6 });
    counters.forEach((el) => io.observe(el));
  }
}

/* ---------- Whole-page gentle parallax: images drift inside their frames ---------- */
if (!reduce) {
  const root = document.querySelector('.flp');
  const imgs = [...root.querySelectorAll('.imgc img, .tc__media > img, .ba__h img, .team__photo img, .scene > img, .tc__msp img')];
  root.classList.add('px-on');
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight;
    imgs.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const p = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2); // -1 … 1
      const max = r.height * 0.045; // drift up to ~4.5% of frame height (covered by 1.1 scale)
      img.style.setProperty('--py', (Math.max(-1, Math.min(1, p)) * -max).toFixed(1) + 'px');
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
}
