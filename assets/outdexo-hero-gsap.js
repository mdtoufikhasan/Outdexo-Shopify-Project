/* ==========================================================================
   Outdexo 100vh Hero Slider — GSAP Crossfade, Ken Burns & Autoplay
   ========================================================================== */
(function () {
  function initOutdexoHeroSliders() {
    document.querySelectorAll('[data-outdexo-hero]').forEach(function (hero) {
      if (hero.dataset.sliderInit === 'true') return;
      hero.dataset.sliderInit = 'true';

      var bgs = Array.prototype.slice.call(hero.querySelectorAll('[data-hero-bg]'));
      var contents = Array.prototype.slice.call(hero.querySelectorAll('[data-hero-content]'));
      var tabs = Array.prototype.slice.call(hero.querySelectorAll('[data-hero-tab]'));
      var prevBtn = hero.querySelector('[data-hero-prev]');
      var nextBtn = hero.querySelector('[data-hero-next]');

      if (!bgs.length) return;

      var current = 0;
      var total = bgs.length;
      var autoplayMs = 6000;
      var timer = null;
      var gsap = window.gsap;
      var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      function animateSlideIn(index) {
        var bg = bgs[index];
        var content = contents[index];
        var img = bg ? bg.querySelector('.outdexo-hero__img') : null;
        var reveals = content ? content.querySelectorAll('[data-hero-reveal]') : [];

        if (gsap && !reducedMotion) {
          if (bg) {
            gsap.fromTo(bg, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9, ease: 'power2.out' });
          }
          if (img) {
            gsap.fromTo(img, { scale: 1.1 }, { scale: 1.02, duration: 6.2, ease: 'power1.out' });
          }
          if (reveals.length) {
            gsap.fromTo(
              reveals,
              { y: 26, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' }
            );
          }
        }
      }

      function goToSlide(nextIndex) {
        var target = (nextIndex + total) % total;
        if (target === current && hero.dataset.started === 'true') return;

        var prev = current;
        current = target;
        hero.dataset.started = 'true';

        bgs.forEach(function (el, i) {
          if (i === current) {
            el.classList.add('is-active');
            el.style.zIndex = '1';
          } else {
            el.classList.remove('is-active');
            el.style.zIndex = '0';
            if (gsap && !reducedMotion && i === prev) {
              gsap.to(el, { autoAlpha: 0, duration: 0.7, ease: 'power2.inOut' });
            } else if (!gsap) {
              el.style.opacity = '0';
              el.style.visibility = 'hidden';
            }
          }
        });

        contents.forEach(function (el, i) {
          el.classList.toggle('is-active', i === current);
        });

        tabs.forEach(function (tab, i) {
          tab.classList.remove('is-active');
          tab.setAttribute('aria-selected', i === current ? 'true' : 'false');
          var bar = tab.querySelector('.outdexo-hero__tab-progress');
          if (bar) {
            bar.style.transition = 'none';
            bar.style.width = '0%';
          }
        });

        // Trigger CSS progress bar fill cleanly on next frame
        var activeTab = tabs[current];
        if (activeTab) {
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              activeTab.classList.add('is-active');
              var bar = activeTab.querySelector('.outdexo-hero__tab-progress');
              if (bar) {
                bar.style.transition = 'width ' + (autoplayMs / 1000) + 's linear';
                bar.style.width = '100%';
              }
            });
          });
        }

        animateSlideIn(current);
        resetTimer();
      }

      function resetTimer() {
        if (timer) clearInterval(timer);
        if (total > 1) {
          timer = setInterval(function () {
            goToSlide(current + 1);
          }, autoplayMs);
        }
      }

      tabs.forEach(function (tab, idx) {
        tab.addEventListener('click', function () {
          goToSlide(idx);
        });
      });

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          goToSlide(current - 1);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          goToSlide(current + 1);
        });
      }

      // Pause autoplay when tab is hidden
      document.addEventListener('visibilitychange', function () {
        if (document.hidden && timer) {
          clearInterval(timer);
        } else if (!document.hidden) {
          resetTimer();
        }
      });

      // Start on slide 0
      goToSlide(0);
    });
  }

  document.addEventListener('DOMContentLoaded', initOutdexoHeroSliders);
  document.addEventListener('shopify:section:load', function () {
    setTimeout(initOutdexoHeroSliders, 60);
  });
})();
