/* ==========================================================================
   Outdexo Lifestyle Pursuits — React 18 + Tailwind CSS + GSAP Island
   ========================================================================== */
(function () {
  function mountPursuits() {
    if (typeof window.React === 'undefined' || typeof window.ReactDOM === 'undefined') return;
    var React = window.React;
    var ReactDOM = window.ReactDOM;
    var h = React.createElement;

    function PursuitsSwitcher(props) {
      var pursuits = props.pursuits || [];
      var st = React.useState(0);
      var activeIdx = st[0];
      var setActiveIdx = st[1];
      var panelRef = React.useRef(null);

      React.useEffect(function () {
        if (window.gsap && panelRef.current) {
          window.gsap.fromTo(
            panelRef.current,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
          );
        }
      }, [activeIdx]);

      if (!pursuits.length) return null;
      var current = pursuits[activeIdx] || pursuits[0];

      return h('div', { className: 'space-y-8' },
        // Tab bar
        h('div', {
          className: 'flex flex-wrap justify-center gap-3',
          role: 'tablist'
        },
          pursuits.map(function (item, idx) {
            var isActive = idx === activeIdx;
            return h('button', {
              key: idx,
              type: 'button',
              role: 'tab',
              'aria-selected': isActive,
              onClick: function () { setActiveIdx(idx); },
              className: [
                'px-5 py-3 text-xs md:text-sm font-bold uppercase tracking-widest rounded-sm border transition-all duration-200 cursor-pointer',
                isActive
                  ? 'bg-charcoal text-offwhite border-charcoal border-b-2 border-b-amberbrand shadow-sm'
                  : 'bg-offwhite text-charcoal border-charcoal/15 hover:border-amberbrand hover:text-amberbrand'
              ].join(' ')
            }, item.title);
          })
        ),

        // Active Lifestyle Panel
        h('div', {
          ref: panelRef,
          className: 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-offwhite border border-charcoal/10 rounded-sm overflow-hidden'
        },
          // Visual side
          h('div', { className: 'lg:col-span-6 h-full min-h-[280px] lg:min-h-[380px] bg-charcoal relative flex items-center justify-center overflow-hidden' },
            current.image
              ? h('img', {
                  src: current.image,
                  alt: current.title,
                  className: 'w-full h-full object-cover absolute inset-0'
                })
              : h('div', { className: 'p-10 text-center space-y-3' },
                  h('span', { className: 'inline-block px-3 py-1 text-[11px] font-bold uppercase tracking-widest bg-amberbrand/20 text-amberbrand border border-amberbrand/50 rounded-sm' },
                    current.terrain
                  ),
                  h('p', { className: 'text-2xl font-bold uppercase tracking-wider text-offwhite m-0' }, current.title),
                  h('p', { className: 'text-xs uppercase tracking-widest text-deserttan m-0' }, 'Upload outdoor photo in Theme Editor')
                ),
            h('div', { className: 'absolute bottom-4 left-4 px-3 py-1.5 bg-charcoal/85 text-offwhite text-[11px] font-bold uppercase tracking-widest border-l-2 border-amberbrand' },
              current.terrain
            )
          ),

          // Copy & CTA side
          h('div', { className: 'lg:col-span-6 p-8 md:p-12 space-y-5' },
            h('span', { className: 'inline-block text-xs font-bold uppercase tracking-[0.18em] text-rangergreen' },
              'OUTDEXO PURSUIT • 0' + (activeIdx + 1)
            ),
            h('h3', { className: 'text-3xl md:text-4xl font-bold uppercase tracking-wide text-charcoal m-0 leading-tight' },
              current.title
            ),
            h('p', { className: 'text-base md:text-lg text-charcoal/80 leading-relaxed m-0' },
              current.description
            ),
            current.highlight
              ? h('div', { className: 'p-4 bg-white border-l-4 border-amberbrand text-sm text-charcoal/85 font-medium' },
                  current.highlight
                )
              : null,
            h('div', { className: 'pt-2 flex flex-wrap gap-4 items-center' },
              h('a', {
                href: current.link || '/collections/all',
                className: 'q-circle-btn inline-block px-7 py-3.5 bg-amberbrand text-white text-xs font-bold uppercase tracking-widest no-underline rounded-sm'
              }, current.linkLabel || 'Shop Gear'),
              h('a', {
                href: '/pages/frontier-pack',
                className: 'q-circle-btn inline-block px-6 py-3.5 border border-charcoal text-charcoal text-xs font-bold uppercase tracking-widest no-underline rounded-sm'
              }, 'Frontier Pack (Coming Soon)')
            )
          )
        )
      );
    }

    document.querySelectorAll('[data-outdexo-pursuits-root]').forEach(function (rootEl) {
      if (rootEl.dataset.mounted === 'true') return;
      var dataScript = document.getElementById(rootEl.dataset.dataId);
      if (!dataScript) return;
      try {
        var payload = JSON.parse(dataScript.textContent);
        rootEl.dataset.mounted = 'true';
        if (ReactDOM.createRoot) {
          ReactDOM.createRoot(rootEl).render(h(PursuitsSwitcher, payload));
        } else {
          ReactDOM.render(h(PursuitsSwitcher, payload), rootEl);
        }
      } catch (e) {}
    });
  }

  document.addEventListener('DOMContentLoaded', mountPursuits);
  document.addEventListener('shopify:section:load', function () {
    setTimeout(mountPursuits, 60);
  });
})();
