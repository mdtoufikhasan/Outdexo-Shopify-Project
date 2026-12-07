/* ==========================================================================
   Outdexo GSAP + ScrollTrigger Motion System
   ========================================================================== */
(function () {
  function initOutdexoAnimations() {
    if (typeof window.gsap === 'undefined') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var gsap = window.gsap;
    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // 1. Hero Banner crisp entrance
    var heroBox = document.querySelector('.banner__box');
    if (heroBox && !heroBox.dataset.gsapAnimated) {
      heroBox.dataset.gsapAnimated = 'true';
      var heroItems = heroBox.querySelectorAll('.banner__heading, .banner__text, .banner__buttons');
      if (heroItems.length) {
        gsap.from(heroItems, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        });
      }
    }

    // 2. Subtle Hero Image parallax on scroll
    if (typeof window.ScrollTrigger !== 'undefined') {
      document.querySelectorAll('.banner__media img').forEach(function (img) {
        if (img.dataset.gsapParallax) return;
        img.dataset.gsapParallax = 'true';
        gsap.to(img, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('.banner'),
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      });

      // 3. Staggered reveal for product cards, collection cards, blog cards, multicolumn cards
      var cardGroups = [
        '.featured-collection .grid__item',
        '.collection-list .grid__item',
        '.blog__posts .grid__item',
        '.multicolumn-list .multicolumn-list__item'
      ];

      cardGroups.forEach(function (selector) {
        var nodes = document.querySelectorAll(selector);
        if (!nodes.length) return;
        var container = nodes[0].parentElement;
        if (!container || container.dataset.gsapStagger) return;
        container.dataset.gsapStagger = 'true';

        gsap.from(nodes, {
          y: 30,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 86%',
            once: true
          }
        });
      });

      // 4. Rich text & Image-with-text clean upward reveal
      document.querySelectorAll('.rich-text__blocks, .image-with-text__grid').forEach(function (el) {
        if (el.dataset.gsapReveal) return;
        el.dataset.gsapReveal = 'true';
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true
          }
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initOutdexoAnimations);
  document.addEventListener('shopify:section:load', function () {
    setTimeout(initOutdexoAnimations, 60);
  });
})();
