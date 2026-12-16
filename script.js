// Tandai bahwa JS aktif, supaya animasi reveal hanya jalan saat JS tersedia
document.documentElement.classList.add('js');

// Toggle mobile tab menu
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.menu-btn');
  const tabsInner = document.querySelector('.tabs-inner');
  if (menuBtn && tabsInner) {
    menuBtn.addEventListener('click', () => {
      tabsInner.classList.toggle('open');
    });
  }

  // reveal saat elemen masuk layar, dengan jeda bertingkat (stagger)
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const siblings = [...reveals].filter((r) => r.parentElement === el.parentElement);
        const idx = Math.max(0, siblings.indexOf(el));
        el.style.setProperty('--d', `${Math.min(idx, 5) * 0.08}s`);
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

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