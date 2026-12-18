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
})();
