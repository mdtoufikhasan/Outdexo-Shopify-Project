/* ==========================================================================
   Outdexo Owner's Picks — React 18 + GSAP Product Tab Switcher
   ========================================================================== */
(function () {
  function mountOwnersPicks() {
    if (typeof window.React === 'undefined' || typeof window.ReactDOM === 'undefined') return;
    var React = window.React;
    var ReactDOM = window.ReactDOM;
    var h = React.createElement;

    function OwnersPicksApp(props) {
      var heading = props.heading || "OWNER'S PICKS";
      var tab1Label = props.tab1Label || 'APPAREL';
      var tab2Label = props.tab2Label || 'WINTER & GEAR';
      var tab1Items = props.tab1Items || [];
      var tab2Items = props.tab2Items || [];

      var st = React.useState('tab1');
      var activeTab = st[0];
      var setActiveTab = st[1];
      var gridRef = React.useRef(null);

      // Preload both tabs' product photos so switching is 100% instant with zero flicker
      React.useEffect(function () {
        tab1Items.concat(tab2Items).forEach(function (p) {
          if (p.image) {
            var img = new Image();
            img.src = p.image;
          }
        });
      }, []);

      var items = activeTab === 'tab1' ? tab1Items : tab2Items;

      function switchTab(nextTab) {
        if (nextTab === activeTab) return;
        if (window.gsap && gridRef.current) {
          window.gsap.to(gridRef.current, {
            opacity: 0,
            duration: 0.16,
            ease: 'power1.out',
            onComplete: function () {
              setActiveTab(nextTab);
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
        }
      }

      return h('div', { className: 'outdexo-owners-picks__inner' },
        h('div', { className: 'outdexo-owners-picks__top' },
          h('h2', { className: 'outdexo-owners-picks__heading' }, heading),
          h('div', { className: 'outdexo-owners-picks__tabs', role: 'tablist' },
            h('button', {
              type: 'button',
              role: 'tab',
              'aria-selected': activeTab === 'tab1',
              onClick: function () { switchTab('tab1'); },
              className: 'outdexo-owners-picks__tab' + (activeTab === 'tab1' ? ' is-active' : '')
            }, tab1Label),
            h('button', {
              type: 'button',
              role: 'tab',
              'aria-selected': activeTab === 'tab2',
              onClick: function () { switchTab('tab2'); },
              className: 'outdexo-owners-picks__tab' + (activeTab === 'tab2' ? ' is-active' : '')
            }, tab2Label)
          )
        ),

        h('div', { ref: gridRef, className: 'outdexo-owners-picks__grid' },
          items.map(function (prod, idx) {
            return h('a', {
              key: prod.title + '-' + idx,
              href: prod.url || '/collections/all',
              className: 'outdexo-pick-card'
            },
              h('div', { className: 'outdexo-pick-card__media' },
                h('img', {
                  src: prod.image,
                  alt: prod.title,
                  className: 'outdexo-pick-card__img',
                  loading: 'lazy'
                })
              ),
              h('div', { className: 'outdexo-pick-card__info' },
                h('h3', { className: 'outdexo-pick-card__title' }, prod.title),
                h('div', { className: 'outdexo-pick-card__meta' },
                  h('span', { className: 'outdexo-pick-card__price' }, prod.price),
                  h('span', { className: 'outdexo-pick-card__link' }, prod.cta || 'shop now \u2192')
                )
              )
            );
          })
        )
      );
    }

    document.querySelectorAll('[data-outdexo-owners-picks-root]').forEach(function (rootEl) {
      if (rootEl.dataset.mounted === 'true') return;
      var dataScript = document.getElementById(rootEl.dataset.dataId);
      if (!dataScript) return;
      try {
        var payload = JSON.parse(dataScript.textContent);
        rootEl.dataset.mounted = 'true';
        if (ReactDOM.createRoot) {
          ReactDOM.createRoot(rootEl).render(h(OwnersPicksApp, payload));
        } else {
          ReactDOM.render(h(OwnersPicksApp, payload), rootEl);
        }
      } catch (e) {}
    });
  }

  document.addEventListener('DOMContentLoaded', mountOwnersPicks);
  document.addEventListener('shopify:section:load', function () {
    setTimeout(mountOwnersPicks, 60);
  });
})();
