// Theme toggle with localStorage persistence + system preference fallback
(function () {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const initial = stored || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);

  toggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
})();

// Scroll reveal
(function () {
  const items = document.querySelectorAll('.reveal');

  function reveal(el) {
    el.classList.add('in-view');
  }

  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < (window.innerHeight || document.documentElement.clientHeight) && rect.bottom > 0;
  }

  let observer = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 0px 0px' });
  }

  items.forEach((item, i) => {
    item.style.transitionDelay = `${Math.min(i % 6, 5) * 60}ms`;
    if (isInViewport(item)) {
      // Already visible on load — reveal immediately, no need to observe.
      reveal(item);
    } else if (observer) {
      observer.observe(item);
    } else {
      reveal(item);
    }
  });

  // Safety net: if something is on-screen but never got revealed
  // (e.g. observer edge cases on first paint), sweep once after load.
  window.addEventListener('load', () => {
    items.forEach((item) => {
      if (!item.classList.contains('in-view') && isInViewport(item)) {
        reveal(item);
      }
    });
  });
})();

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
