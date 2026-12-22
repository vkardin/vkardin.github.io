// The trip on the phone: three moments, by the buttons below it or by the button on its screen.
(() => {
  const demo = document.querySelector('.demo');
  if (!demo) return;
  const picks = [...demo.querySelectorAll('.pick')];
  const steps = picks.map(b => b.dataset.step);
  const show = step => {
    demo.dataset.step = step;
    picks.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.step === step)));
  };
  picks.forEach(b => b.addEventListener('click', () => show(b.dataset.step)));
  demo.querySelector('.dock button')?.addEventListener('click', () => show(steps[(steps.indexOf(demo.dataset.step) + 1) % steps.length]));
})();
