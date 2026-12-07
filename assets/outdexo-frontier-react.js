/* ==========================================================================
   Outdexo Frontier Pack — React 18 + Tailwind CSS + GSAP Interactive Island
   ========================================================================== */
(function () {
  function mountFrontierPacks() {
    if (typeof window.React === 'undefined' || typeof window.ReactDOM === 'undefined') return;
    var React = window.React;
    var ReactDOM = window.ReactDOM;
    var h = React.createElement;

    function FrontierPackExplorer(props) {
      var items = props.items || [];
      var waitlistId = props.waitlistId;
      var stateIndex = React.useState(0);
      var activeIndex = stateIndex[0];
      var setActiveIndex = stateIndex[1];
      var spotlightRef = React.useRef(null);

      React.useEffect(function () {
        if (window.gsap && spotlightRef.current) {
          window.gsap.fromTo(
            spotlightRef.current,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
          );
        }
      }, [activeIndex]);

      if (!items.length) return null;
      var active = items[activeIndex] || items[0];

      function focusWaitlist() {
        var input = document.getElementById(waitlistId);
        if (input) {
          input.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(function () { input.focus(); }, 350);
        }
      }

      return h('div', { className: 'space-y-6 mb-10' },
        // Interactive 5-Item Selector Grid
        h('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4' },
          items.map(function (item, idx) {
            var isSelected = idx === activeIndex;
            return h('button', {
              key: idx,
              type: 'button',
              onClick: function () { setActiveIndex(idx); },
              className: [
                'text-left p-5 rounded-sm border transition-all duration-200 cursor-pointer flex flex-col justify-between',
                isSelected
                  ? 'bg-white/10 border-amberbrand border-t-4 shadow-lg -translate-y-0.5'
                  : 'bg-white/[0.03] border-offwhite/15 border-t-2 border-t-amberbrand/50 hover:border-amberbrand/80 hover:bg-white/[0.06]'
              ].join(' ')
            },
              h('div', null,
                item.image ? h('div', { className: 'mb-4 aspect-[4/3] overflow-hidden bg-black/30 rounded-sm' },
                  h('img', {
                    src: item.image,
                    alt: item.title,
                    className: 'w-full h-full object-cover'
                  })
                ) : null,
                h('div', { className: 'flex items-center justify-between gap-2 mb-2' },
                  h('span', { className: 'text-sm font-bold tracking-widest text-amberbrand' }, '0' + (idx + 1)),
                  h('span', { className: 'text-[11px] font-semibold uppercase tracking-widest text-deserttan' }, item.tag)
                ),
                h('h3', { className: 'text-lg font-bold uppercase tracking-wide text-offwhite m-0 mb-2 leading-snug' }, item.title),
                h('p', { className: 'text-sm text-offwhite/75 m-0 leading-relaxed' }, item.description)
              ),
              h('div', { className: 'mt-4 pt-3 border-t border-offwhite/10 flex items-center justify-between text-[11px] uppercase tracking-widest font-bold' },
                h('span', { className: isSelected ? 'text-amberbrand' : 'text-offwhite/55' }, isSelected ? 'Inspecting Spec' : 'Inspect Item'),
                h('span', { className: 'text-amberbrand' }, isSelected ? '●' : '→')
              )
            );
          })
        ),

        // Interactive Active Item Spotlight Panel
        h('div', {
          ref: spotlightRef,
          className: 'p-6 md:p-8 rounded-sm border border-deserttan/30 bg-rangergreen/25 grid grid-cols-1 md:grid-cols-12 gap-6 items-center'
        },
          h('div', { className: 'md:col-span-8 space-y-3' },
            h('div', { className: 'flex flex-wrap items-center gap-3' },
              h('span', { className: 'px-3 py-1 text-[11px] font-bold uppercase tracking-widest bg-amberbrand text-white rounded-sm' },
                'ITEM 0' + (activeIndex + 1) + ' OF 0' + items.length
              ),
              h('span', { className: 'px-3 py-1 text-[11px] font-bold uppercase tracking-widest border border-deserttan/50 text-deserttan rounded-sm' },
                active.tag
              ),
              h('span', { className: 'px-3 py-1 text-[11px] font-bold uppercase tracking-widest bg-charcoal/80 text-offwhite/80 rounded-sm' },
                'SOURCING IN PROGRESS'
              )
            ),
            h('h3', { className: 'text-2xl md:text-3xl font-bold uppercase tracking-wide text-offwhite m-0' }, active.title),
            h('p', { className: 'text-base text-offwhite/85 m-0 max-w-2xl leading-relaxed' }, active.description)
          ),
          h('div', { className: 'md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3 md:items-end justify-center' },
            h('button', {
              type: 'button',
              disabled: true,
              className: 'px-5 py-3 text-xs font-bold uppercase tracking-widest bg-charcoal/80 text-deserttan border border-deserttan/40 rounded-sm cursor-not-allowed'
            }, 'Unavailable for Purchase'),
            h('button', {
              type: 'button',
              onClick: focusWaitlist,
              className: 'q-circle-btn px-5 py-3 text-xs font-bold uppercase tracking-widest bg-amberbrand text-white border border-amberbrand rounded-sm cursor-pointer'
            }, 'Get Notified at Launch ↓')
          )
        )
      );
    }

    document.querySelectorAll('[data-outdexo-frontier-root]').forEach(function (rootEl) {
      if (rootEl.dataset.mounted === 'true') return;
      var dataScript = document.getElementById(rootEl.dataset.dataId);
      if (!dataScript) return;
      try {
        var payload = JSON.parse(dataScript.textContent);
        rootEl.dataset.mounted = 'true';
        if (ReactDOM.createRoot) {
          ReactDOM.createRoot(rootEl).render(h(FrontierPackExplorer, payload));
        } else {
          ReactDOM.render(h(FrontierPackExplorer, payload), rootEl);
        }
      } catch (e) {
        // Fallback static Liquid cards remain visible if JSON parse fails
      }
    });
  }

  document.addEventListener('DOMContentLoaded', mountFrontierPacks);
  document.addEventListener('shopify:section:load', function () {
    setTimeout(mountFrontierPacks, 60);
  });
})();
