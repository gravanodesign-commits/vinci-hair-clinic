/* ---------- Ask Vinci ---------- */
const av = document.getElementById('askVinci');
if (av) {
  const A = '/assets/female-lp';
  const launch = document.getElementById('avLaunch');
  const msgs = document.getElementById('avMsgs');
  const sug = document.getElementById('avSug');
  const QA = {
    'Book a free consultation': ['I’d like to book a free consultation', 'Getting your booking options…', 'Great. Your consultation is with a trichologist, in clinic, free and with no obligation. Fill in the form on this page or call 020 7486 2331 and we’ll find a time that suits you.'],
    'Treatment prices': ['How much does treatment cost?', 'Checking our latest prices…', 'Hair transplants start from £4,250, medical and injectable treatments from £300 and scalp micropigmentation from £1,500. After your consultation you’ll get a written plan with a fixed price.'],
    'Am I a candidate?': ['Am I a candidate?', 'Looking at what affects suitability…', 'It depends on the cause of your hair loss and the quality of your donor hair. Treatment is for adults aged 18 and over. A trichologist will examine your scalp, and if treatment won’t help, we’ll tell you.'],
    'Clinics near me': ['Where are your clinics?', 'Finding clinics near you…', 'Surgery takes place in London (Harley Street) and Manchester. Consultations are also available in Birmingham, Bristol, Newcastle, Glasgow, Belfast and Dublin.'],
    'Finance': ['Do you offer finance?', 'Looking up finance options…', 'Yes. 0% finance is available, subject to status. We’ll go through the options and monthly costs with you at your consultation.'],
    'Is the consultation really free?': ['Is the consultation really free?', 'Checking consultation details…', 'Yes. Your consultation with a trichologist is free and there’s no obligation. Blood tests, if recommended, are charged separately.'],
  };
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
    ask(q, 'Thinking…', 'Thanks for your question. A trichologist can answer this properly at your free consultation — book using the form on this page or call 020 7486 2331.');
  });
}
