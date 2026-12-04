// Standby demo: live clock, swipeable pages and a slow auto tour that stops once you take over.
(() => {
  const demo = document.querySelector('.demo');
  if (!demo) return;
  const screen = demo.querySelector('.screen');
  const pages = [...demo.querySelectorAll('.page')];
  const picks = [...demo.querySelectorAll('.pick')];
  const dots = demo.querySelector('.dots');
  const result = demo.querySelector('.result');
  const media = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : {matches: false};
  const reduced = () => media.matches || document.documentElement.dataset.motion === 'reduce';
  const lang = (document.documentElement.lang || 'en').slice(0, 2);
  const locale = {ru: 'ru-RU', uk: 'uk-UA'}[lang] || 'en-GB';
  let index = 0, tour = null, touched = false;

  if (dots) pages.forEach(() => dots.append(document.createElement('i')));

  function show(i, from) {
    index = (i + pages.length) % pages.length;
    pages.forEach((p, k) => {
      p.classList.toggle('on', k === index);
      p.classList.toggle('off-left', k < index);
      p.setAttribute('aria-hidden', String(k !== index));
    });
    picks.forEach((b, k) => b.setAttribute('aria-pressed', String(k === index)));
    if (dots) [...dots.children].forEach((d, k) => d.classList.toggle('on', k === index));
    demo.dataset.page = pages[index].dataset.page;
    if (from === 'user' && result) result.textContent = pages[index].dataset.say || '';
  }

  function stopTour() { touched = true; clearInterval(tour); tour = null; }
  function startTour() {
    if (touched || reduced() || tour) return;
    tour = setInterval(() => { if (!document.hidden) show(index + 1); }, 5200);
  }

  picks.forEach((b, k) => b.addEventListener('click', () => { stopTour(); show(k, 'user'); }));

  // Swipe sideways like on the phone, or use the arrow keys.
  let x0 = null;
  screen?.addEventListener('pointerdown', e => { x0 = e.clientX; });
  screen?.addEventListener('pointerup', e => {
    if (x0 == null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 30) { stopTour(); show(index + (dx < 0 ? 1 : -1), 'user'); }
  });
  screen?.addEventListener('pointercancel', () => { x0 = null; });
  screen?.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); stopTour(); show(index + (e.key === 'ArrowRight' ? 1 : -1), 'user'); }
  });

  // Clock hands, digital time and the calendar follow the visitor's own time.
  const hands = {h: demo.querySelectorAll('.hand.h'), m: demo.querySelectorAll('.hand.m'), s: demo.querySelectorAll('.hand.s')};
  const two = n => String(n).padStart(2, '0');
  function tick() {
    const now = new Date();
    const s = now.getSeconds() + now.getMilliseconds() / 1000, m = now.getMinutes() + s / 60, h = (now.getHours() % 12) + m / 60;
    hands.h.forEach(el => el.setAttribute('transform', `rotate(${h * 30} 50 50)`));
    hands.m.forEach(el => el.setAttribute('transform', `rotate(${m * 6} 50 50)`));
    hands.s.forEach(el => el.setAttribute('transform', `rotate(${Math.floor(s) * 6} 50 50)`));
    const time = two(now.getHours()) + ':' + two(now.getMinutes());
    demo.querySelectorAll('[data-time]').forEach(el => { el.textContent = time; });
    const date = now.toLocaleDateString(locale, {weekday: 'long', day: 'numeric', month: 'long'});
    demo.querySelectorAll('[data-date]').forEach(el => { el.textContent = date.charAt(0).toUpperCase() + date.slice(1); });
  }

  // Month grid for the calendar widget.
  const cal = demo.querySelector('.cal');
  if (cal) {
    const now = new Date(), first = new Date(now.getFullYear(), now.getMonth(), 1);
    const days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const names = [];
    for (let d = 0; d < 7; d++) names.push(new Date(2024, 0, 1 + d).toLocaleDateString(locale, {weekday: 'narrow'}));
    const cells = names.map(n => `<span class="wd">${n}</span>`);
    const lead = (first.getDay() + 6) % 7;   // weeks start on Monday
    for (let i = 0; i < lead; i++) cells.push('<span class="mute">·</span>');
    for (let d = 1; d <= days; d++) cells.push(`<span${d === now.getDate() ? ' class="today"' : ''}>${d}</span>`);
    cal.innerHTML = cells.join('');
    const title = cal.parentElement.querySelector('[data-month]');
    if (title) title.textContent = now.toLocaleDateString(locale, {month: 'long'});
  }

  // Synced lyrics: the highlighted line moves on every few seconds.
  const lyrics = demo.querySelector('.lyrics ol');
  let line = 0;
  function sing() {
    if (!lyrics) return;
    const lines = lyrics.children;
    line = (line + 1) % lines.length;
    [...lines].forEach((li, k) => li.classList.toggle('now', k === line));
    const h = lines[0].getBoundingClientRect().height || 18;
    lyrics.style.transform = `translateY(${-Math.max(0, line - 1) * h}px)`;
  }

  // Today's outage schedule: a few hours off, the current hour outlined.
  const sched = demo.querySelector('.sched');
  if (sched) {
    const off = new Set([3, 4, 5, 10, 11, 12, 17, 18, 19]);
    const hour = new Date().getHours();
    sched.innerHTML = Array.from({length: 24}, (_, k) => `<i class="${off.has(k) ? 'off' : ''}${k === hour ? ' now' : ''}"></i>`).join('');
    const next = [...Array(24).keys()].map(k => (hour + k) % 24).find(k => k !== hour && off.has(k) !== off.has(hour));
    const power = demo.querySelector('.power');
    if (power) {
      const now = off.has(hour) ? 'off' : 'on';
      power.firstChild.textContent = power.dataset[now];
      const at = power.querySelector('span');
      if (at && next != null) at.textContent = power.dataset[now + 'At'] + ' ' + two(next) + ':00';
    }
  }

  show(0);
  tick();
  setInterval(tick, 1000);
  setInterval(() => { if (!reduced() && !document.hidden) sing(); }, 3200);
  startTour();
  demo.addEventListener('focusin', stopTour);
})();
