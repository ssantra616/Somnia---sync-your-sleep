/* ==== Reveal on scroll (logo-first) ==== */
(function () {
  // Support both your existing ".reveal" and optional [data-reveal]
  const items = document.querySelectorAll('.reveal, [data-reveal]');
  if (!items.length) return;

  // If there's a splash/logo section, reveal it immediately and
  // make the rest wait until the user starts scrolling a bit.
  const splash = document.querySelector('.splash');
  if (splash) {
    splash.classList.add('in');
  }

  // Slightly conservative rootMargin so sections don't pop too early.
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target); // reveal once
        }
      });
    },
    {
      threshold: 0.2,
      // Delay reveal until item is a bit more in view, giving the splash the stage
      rootMargin: splash ? '-5% 0px -12% 0px' : '0px',
    }
  );

  items.forEach((el) => {
    // Don't re-observe the splash we already revealed
    if (splash && el === splash) return;
    io.observe(el);
  });
})();

/* ==== Parallax gradient controller for the Stats section ==== */
(function () {
  const wrap = document.querySelector('.parallax-wrap');
  const bg = document.querySelector('.parallax-bg');
  const content = document.querySelector('.parallax-content');
  if (!wrap || !bg || !content) return;

  let ticking = false;

  function update() {
    ticking = false;
    const rect = wrap.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;

    const p = Math.max(0, Math.min(1, (vh - rect.top) / (rect.height + vh)));

    // drive the CSS variable (shifts gradient focus point)
    bg.style.setProperty('--p', p.toFixed(3));

    // subtle content easing (upwards as you scroll)
    const translate = (1 - p) * 12; // px
    content.style.transform = `translateY(${translate}px)`;
    content.style.opacity = String(0.9 + p * 0.1);

    // add a class when in scene to improve initial paint
    if (p > 0.02 && p < 0.98) {
      content.classList.add('parallax-scene-in');
      content.classList.remove('parallax-scene-out');
    } else {
      content.classList.add('parallax-scene-out');
      content.classList.remove('parallax-scene-in');
    }
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }

  // Kick once and then on scroll/resize
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
})();
