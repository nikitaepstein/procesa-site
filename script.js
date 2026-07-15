(function () {
  'use strict';

  var burger = document.getElementById('burger');
  var mobileNav = document.getElementById('mobile-nav');

  function closeMenu() {
    burger.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
  }

  function openMenu() {
    burger.setAttribute('aria-expanded', 'true');
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
  }

  if (burger && mobileNav) {
    burger.addEventListener('click', function () {
      var isOpen = burger.getAttribute('aria-expanded') === 'true';
      if (isOpen) { closeMenu(); } else { openMenu(); }
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(); }
    });
  }

  var header = document.getElementById('site-header');
  var lastScrollWasTop = true;
  function onScroll() {
    var atTop = window.scrollY < 8;
    if (atTop !== lastScrollWasTop) {
      header.style.boxShadow = atTop ? 'none' : '0 6px 18px -12px rgba(27,38,52,0.35)';
      lastScrollWasTop = atTop;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal-on-scroll').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal-on-scroll').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // Count-up counters in the fact strip. Markup already holds the correct
  // final value (no-JS / reduced-motion safe) — this only animates the
  // digits up from 0 once the strip enters view.
  function formatNumber(n) {
    return n.toLocaleString('lt-LT').replace(/ /g, ' ');
  }

  function animateCounter(el) {
    var to = parseFloat(el.getAttribute('data-to'));
    var step = parseFloat(el.getAttribute('data-step')) || 1;
    var duration = 800;
    var startTime = null;

    function tick(now) {
      if (startTime === null) startTime = now;
      var progress = Math.min((now - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = to * eased;
      value = step > 1 ? Math.round(value / step) * step : Math.round(value);
      el.textContent = formatNumber(value);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = formatNumber(to);
      }
    }
    requestAnimationFrame(tick);
  }

  var counters = document.querySelectorAll('.counter');
  if (counters.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  }
})();
