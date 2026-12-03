/* ---------- Ask Vinci ---------- */
const av = document.getElementById('askVinci');
if (av) {
  const A = '/assets/ask-vinci';
  const launch = document.getElementById('avLaunch');
  const msgs = document.getElementById('avMsgs');
  const sug = document.getElementById('avSug');
  const QA = JSON.parse(av.dataset.qa || '{}');
  const el = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const toBottom = () => msgs.scrollTo({ top: msgs.scrollHeight, behavior: 'smooth' });
  const ask = (q, status, answer) => {
    sug.classList.add('is-busy');
    msgs.append(el(`<div class="m m--u m--in"><div class="m__b">${esc(q)}</div></div>`));
    const t = el(`<div class="m m--in"><div class="thinking"><img src="${A}/av-sparkles-20.svg" alt=""><span>${esc(status)}</span></div></div>`);
    msgs.append(t); toBottom();
    setTimeout(() => {
      t.replaceWith(el(`<div class="m m--in"><div class="thought"><img src="${A}/av-sparkle.svg" width="12" height="12" alt=""><span>Thought for 1s</span><span>›</span></div><div class="m__b">${esc(answer)}</div><span class="m__meta">Vinci · AI assistant · Just now</span></div>`));
      sug.classList.remove('is-busy'); toBottom();
    }, 1400);
  };
  const open = (v) => { av.classList.toggle('is-open', v); launch.setAttribute('aria-expanded', v); if (v) setTimeout(() => document.getElementById('avIn').focus({ preventScroll: true }), 250); };
  launch.addEventListener('click', () => open(!av.classList.contains('is-open')));
  av.querySelectorAll('[data-av-close]').forEach((b) => b.addEventListener('click', () => open(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });
  sug.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && QA[b.textContent]) ask(...QA[b.textContent]); });
  document.getElementById('avForm').addEventListener('submit', (e) => {
    e.preventDefault(); const inp = document.getElementById('avIn'); const q = inp.value.trim(); if (!q) return; inp.value = '';
    // TODO: connect to the real assistant API. Fallback answer for now:
    ask(q, 'Thinking…', av.dataset.fallback);
  });
}

