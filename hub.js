// Hub copy and language links. Shared product copy is handled by family.js.
(() => {
 const copy = {"ru": {"lead": "Делаю их для себя и выкладываю для всех. Бесплатно, с открытым кодом, без рекламы и аккаунтов.", "navAll": "Программы", "navHelp": "Поддержать", "a1t": "Код открыт", "a1p": "Можно посмотреть, как всё устроено, или собрать самому. Всё лежит на <a href=\"https://github.com/vkardin\">GitHub</a>.", "a2t": "Нашли ошибку?", "a2p": "Напишите в Issues нужного проекта. Идеи тоже туда, я читаю всё.", "a3t": "Хотите поддержать", "a3p": "Программы останутся бесплатными. Сказать спасибо можно на <a href=\"https://ko-fi.com/vkardin\">Ko-fi</a> или <a href=\"https://donatello.to/vkardin\">Donatello</a>."}, "uk": {"lead": "Роблю їх для себе й викладаю для всіх. Безкоштовно, з відкритим кодом, без реклами та акаунтів.", "navAll": "Програми", "navHelp": "Підтримати", "a1t": "Код відкритий", "a1p": "Можна подивитися, як усе влаштовано, або зібрати самому. Усе лежить на <a href=\"https://github.com/vkardin\">GitHub</a>.", "a2t": "Знайшли помилку?", "a2p": "Напишіть в Issues потрібного проєкту. Ідеї теж туди, я читаю все.", "a3t": "Хочете підтримати", "a3p": "Програми залишаться безкоштовними. Подякувати можна на <a href=\"https://ko-fi.com/vkardin\">Ko-fi</a> або <a href=\"https://donatello.to/vkardin\">Donatello</a>."}, "en": {"lead": "I make them for myself and share them with everyone. Free, open source, no ads, no accounts.", "navAll": "Programs", "navHelp": "Support", "a1t": "The code is open", "a1p": "See how everything works or build it yourself. It is all on <a href=\"https://github.com/vkardin\">GitHub</a>.", "a2t": "Found a bug?", "a2p": "Open an issue in the project. Ideas go there too, I read everything.", "a3t": "Want to say thanks?", "a3p": "The programs will stay free. You can support them on <a href=\"https://ko-fi.com/vkardin\">Ko-fi</a> or <a href=\"https://donatello.to/vkardin\">Donatello</a>."}};
 const root = document.documentElement;
 const nav = document.querySelector('.family-nav-inner'), langs = document.querySelector('.hub-languages');
 if (nav && langs) nav.insertBefore(langs, nav.querySelector('.family-settings-button'));
 if (!root.dataset.staticLang) { const t = copy[root.lang] || copy.en; document.querySelectorAll('[data-hub]').forEach(el => { el.innerHTML = t[el.dataset.hub]; }); }
 // The clock shows the visitor's own time.
 const hand = name => document.querySelector('[data-hand="' + name + '"]');
 if (hand('h')) {
  const set = (name, deg) => hand(name).setAttribute('transform', 'rotate(' + deg + ' 100 100)');
  const still = root.dataset.motion === 'reduce' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tick = () => { const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60; set('h', (d.getHours() % 12 + m / 60) * 30); set('m', m * 6); set('s', s * 6); };
  tick(); document.querySelector('[data-live]').hidden = false;
  if (!still) setInterval(tick, 1000);
 }
 const torch = document.querySelector('.d-tukk');
 if (torch) torch.addEventListener('click', () => torch.setAttribute('aria-pressed', String(torch.getAttribute('aria-pressed') !== 'true')));
 const all = (sel, el = document) => [...el.querySelectorAll(sel)];
 // Video Glow: the picture changes colour and the light follows it.
 const play = document.querySelector('.d-glow .play');
 if (play) play.addEventListener('click', () => { const on = play.getAttribute('aria-pressed') !== 'true'; play.setAttribute('aria-pressed', String(on)); play.closest('.d-glow').classList.toggle('on', on); });
 // Leveler: the same curve as on its own page.
 const even = document.getElementById('even');
 if (even) {
  const bars = all('.d-lev .even rect'), out = document.querySelector('.d-lev output');
  const show = () => { const k = even.value / 100; out.textContent = even.value + '%'; bars.forEach(b => { const v = +b.dataset.v; b.style.transform = 'scaleY(' + (v * (1 - k) + k * (v < .05 ? v : .4 + (v - .25) * .22)).toFixed(3) + ')'; }); };
  even.addEventListener('input', show); show();
 }
 // Коли Є: move the time over a sample day, the light goes on and off.
 const koly = document.querySelector('.d-koly');
 if (koly) {
  const range = koly.querySelector('input'), cuts = [[360, 780], [900, 1140]], day = 1440;
  const show = () => {
   const now = +range.value, cut = cuts.find(([a, b]) => now >= a && now < b);
   const next = cut ? cut[1] : (cuts.find(([a]) => a > now) || [cuts[0][0] + day])[0], left = next - now;
   const clock = String(Math.floor(now / 60)).padStart(2, '0') + ':' + String(now % 60).padStart(2, '0'), state = cut ? koly.dataset.off : koly.dataset.on;
   koly.closest('.band').classList.toggle('lit', !cut);
   const hours = Math.floor(left / 60), hh = koly.querySelector('.hh');
   hh.textContent = hours;
   hh.hidden = hh.nextElementSibling.hidden = !hours;
   koly.querySelector('.mm').textContent = left % 60;
   koly.querySelector('.st').textContent = state;
   koly.querySelector('small').textContent = cut ? koly.dataset.untilOn : koly.dataset.untilOff;
   range.setAttribute('aria-valuetext', clock + ', ' + state);
   // The dead filament warms up as the power gets closer.
   koly.style.setProperty('--warm', cut ? (.15 + .85 * (1 - left / (cut[1] - cut[0]))).toFixed(2) : 1);
  };
  range.addEventListener('input', show); show();
 }
 // BlackoutMode: with the mode on the charge reaches past the moment the power is back.
 const bat = document.querySelector('.d-bat');
 if (bat) bat.querySelector('button').addEventListener('click', e => { const on = bat.dataset.saving !== 'on'; bat.dataset.saving = on ? 'on' : 'off'; e.currentTarget.setAttribute('aria-checked', String(on)); });
 // Snapt: select a part of the picture with the mouse. Touch keeps scrolling the page.
 const snap = document.querySelector('.d-snap');
 if (snap) {
  const sel = snap.querySelector('.sel'), size = sel.querySelector('b'), arrow = sel.querySelector('svg');
  snap.addEventListener('pointerdown', e => {
   if (e.pointerType !== 'mouse' || e.button) return;
   e.preventDefault(); snap.setPointerCapture(e.pointerId);
   const box = snap.getBoundingClientRect(), at = p => [Math.min(box.width, Math.max(0, p.clientX - box.left)), Math.min(box.height, Math.max(0, p.clientY - box.top))], [x0, y0] = at(e);
   let moved = false;
   const move = p => {
    const [x, y] = at(p), w = Math.abs(x - x0), h = Math.abs(y - y0);
    if (!moved && w + h < 8) return;
    moved = true;
    sel.style.cssText = 'left:' + Math.min(x, x0) + 'px;top:' + Math.min(y, y0) + 'px;width:' + w + 'px;height:' + h + 'px';
    size.textContent = Math.round(w) + ' × ' + Math.round(h);
    size.classList.toggle('in', Math.min(y, y0) < 36);
    arrow.style.opacity = w > 70 && h > 50 ? 1 : 0;
   };
   const end = () => { snap.removeEventListener('pointermove', move); snap.removeEventListener('pointerup', end); snap.removeEventListener('pointercancel', end); };
   snap.addEventListener('pointermove', move); snap.addEventListener('pointerup', end); snap.addEventListener('pointercancel', end);
  });
 }
 // Video Drift: drag the window.
 const pip = document.querySelector('.d-drift .pip');
 if (pip) pip.addEventListener('pointerdown', e => {
  if (e.button) return;
  e.preventDefault(); pip.setPointerCapture(e.pointerId); pip.classList.add('held');
  const area = pip.parentNode.getBoundingClientRect(), r = pip.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
  const move = p => { pip.style.cssText = 'right:auto;bottom:auto;left:' + Math.min(area.width - r.width - 8, Math.max(8, p.clientX - area.left - dx)) + 'px;top:' + Math.min(area.height - r.height - 8, Math.max(8, p.clientY - area.top - dy)) + 'px'; };
  const end = () => { pip.classList.remove('held'); pip.removeEventListener('pointermove', move); pip.removeEventListener('pointerup', end); pip.removeEventListener('pointercancel', end); };
  pip.addEventListener('pointermove', move); pip.addEventListener('pointerup', end); pip.addEventListener('pointercancel', end);
 });
 let width = innerWidth;
 addEventListener('resize', () => {
  if (innerWidth === width) return; // the address bar of a phone, not a new layout
  width = innerWidth;
  if (pip) pip.removeAttribute('style');
  const sel = snap && snap.querySelector('.sel');
  if (sel) { sel.removeAttribute('style'); sel.querySelector('b').textContent = '640 × 360'; sel.querySelector('b').classList.remove('in'); sel.querySelector('svg').removeAttribute('style'); }
 });
})();
