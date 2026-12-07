/* ==========================================================================
   Outdexo Category Leaders — React 18 + GSAP Carousel & Filter Tabs
   ========================================================================== */
(function () {
  function mountCategoryLeaders() {
    if (typeof window.React === 'undefined' || typeof window.ReactDOM === 'undefined') return;
    var React = window.React;
    var ReactDOM = window.ReactDOM;
    var h = React.createElement;

    function CategoryLeadersApp(props) {
      var allItems = props.items || [];
      var heading = props.heading || 'CATEGORY LEADERS';
      var tab1Label = props.tab1Label || 'ALL GEAR';
      var tab2Label = props.tab2Label || 'WINTER & PACK';

      var stTab = React.useState('all');
      var activeTab = stTab[0];
      var setActiveTab = stTab[1];

      var stOffset = React.useState(0);
      var offset = stOffset[0];
      var setOffset = stOffset[1];

      var gridRef = React.useRef(null);

      // Preload all category images once so tab/slide switching has 0ms flicker
      React.useEffect(function () {
        allItems.forEach(function (it) {
          if (it.image) {
            var img = new Image();
            img.src = it.image;
          }
        });
      }, []);

      var filtered = activeTab === 'all'
        ? allItems
        : allItems.filter(function (it) { return it.group === 'winter'; });

      var perPage = 4;
      var maxOffset = Math.max(0, filtered.length - perPage);
      var safeOffset = Math.min(offset, maxOffset);
      var visibleItems = filtered.slice(safeOffset, safeOffset + perPage);

      function handleTabChange(nextTab) {
        if (nextTab === activeTab) return;
        if (window.gsap && gridRef.current) {
          window.gsap.to(gridRef.current, {
            opacity: 0,
            duration: 0.16,
            ease: 'power1.out',
            onComplete: function () {
              setActiveTab(nextTab);
              setOffset(0);
              requestAnimationFrame(function () {
                if (gridRef.current) {
                  window.gsap.to(gridRef.current, {
                    opacity: 1,
                    duration: 0.24,
                    ease: 'power2.out'
                  });
                }
              });
            }
          });
        } else {
          setActiveTab(nextTab);
          setOffset(0);
        }
      }

      function animateSlideChange(nextOffsetFn) {
        if (window.gsap && gridRef.current) {
          window.gsap.to(gridRef.current, {
            opacity: 0,
            duration: 0.14,
            ease: 'power1.out',
            onComplete: function () {
              setOffset(nextOffsetFn);
              requestAnimationFrame(function () {
                if (gridRef.current) {
                  window.gsap.to(gridRef.current, {
                    opacity: 1,
                    duration: 0.22,
                    ease: 'power2.out'
                  });
                }
              });
            }
          });
        } else {
          setOffset(nextOffsetFn);
        }
      }

      function handlePrev() {
        animateSlideChange(function (prev) {
          return prev <= 0 ? maxOffset : prev - 1;
        });
      }

      function handleNext() {
        animateSlideChange(function (prev) {
          return prev >= maxOffset ? 0 : prev + 1;
        });
      }

      return h('div', { className: 'outdexo-cat-leaders__inner' },
        // Top Header + Born Primitive Segmented Tabs
        h('div', { className: 'outdexo-cat-leaders__top' },
          h('h2', { className: 'outdexo-cat-leaders__heading' }, heading),
          h('div', { className: 'outdexo-cat-leaders__tabs', role: 'tablist' },
            h('button', {
              type: 'button',
              role: 'tab',
              'aria-selected': activeTab === 'all',
              onClick: function () { handleTabChange('all'); },
              className: 'outdexo-cat-leaders__tab' + (activeTab === 'all' ? ' is-active' : '')
            }, tab1Label),
            h('button', {
              type: 'button',
              role: 'tab',
              'aria-selected': activeTab === 'winter',
              onClick: function () { handleTabChange('winter'); },
              className: 'outdexo-cat-leaders__tab' + (activeTab === 'winter' ? ' is-active' : '')
            }, tab2Label)
          )
        ),

        // 4-Column Photo Carousel
        h('div', { className: 'outdexo-cat-leaders__carousel' },
          filtered.length > perPage
            ? h('button', {
                type: 'button',
                onClick: handlePrev,
                className: 'outdexo-cat-leaders__arrow outdexo-cat-leaders__arrow--prev',
                'aria-label': 'Previous categories'
              },
                h('svg', { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
                  h('polyline', { points: '15 18 9 12 15 6' })
                )
              )
            : null,

          h('div', { ref: gridRef, className: 'outdexo-cat-leaders__grid' },
            visibleItems.map(function (item, idx) {
              return h('article', { key: item.title + '-' + idx, className: 'outdexo-cat-card' },
                h('a', { href: item.link || '/collections/all', className: 'outdexo-cat-card__media' },
                  h('img', {
                    src: item.image,
                    alt: item.title,
                    className: 'outdexo-cat-card__img',
                    loading: 'lazy'
                  }),
                  h('span', { className: 'outdexo-cat-card__scrim', 'aria-hidden': 'true' }, '\u00A0'),
                  item.badge
                    ? h('span', { className: 'outdexo-cat-card__badge' }, item.badge)
                    : null,
                  h('h3', { className: 'outdexo-cat-card__title' }, item.title)
                ),
                h('a', {
                  href: item.link || '/collections/all',
                  className: 'outdexo-cat-card__btn' + (item.isComingSoon ? ' outdexo-cat-card__btn--coming' : '')
                }, item.buttonLabel || 'SHOP NOW')
              );
            })
          ),

          filtered.length > perPage
            ? h('button', {
                type: 'button',
                onClick: handleNext,
                className: 'outdexo-cat-leaders__arrow outdexo-cat-leaders__arrow--next',
                'aria-label': 'Next categories'
              },
                h('svg', { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
                  h('polyline', { points: '9 18 15 12 9 6' })
                )
              )
            : null
        )
      );
    }

    document.querySelectorAll('[data-outdexo-cat-leaders-root]').forEach(function (rootEl) {
      if (rootEl.dataset.mounted === 'true') return;
      var dataScript = document.getElementById(rootEl.dataset.dataId);
      if (!dataScript) return;
      try {
        var payload = JSON.parse(dataScript.textContent);
        rootEl.dataset.mounted = 'true';
        if (ReactDOM.createRoot) {
          ReactDOM.createRoot(rootEl).render(h(CategoryLeadersApp, payload));
        } else {
          ReactDOM.render(h(CategoryLeadersApp, payload), rootEl);
        }
      } catch (e) {}
    });
  }

  document.addEventListener('DOMContentLoaded', mountCategoryLeaders);
  document.addEventListener('shopify:section:load', function () {
    setTimeout(mountCategoryLeaders, 60);
  });
})();
