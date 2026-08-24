// Toggle mobile tab menu
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.menu-btn');
  const tabsInner = document.querySelector('.tabs-inner');
  if (menuBtn && tabsInner) {
    menuBtn.addEventListener('click', () => {
      tabsInner.classList.toggle('open');
    });
  }

  // simple staggered reveal for elements marked .reveal
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.animationDelay = `${i * 0.06}s`;
  });

  // live-ish clock in the status bar (purely decorative)
  const clock = document.querySelector('[data-clock]');
  if (clock) {
    const update = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      clock.textContent = `${hh}:${mm}`;
    };
    update();
    setInterval(update, 1000 * 30);
  }
});