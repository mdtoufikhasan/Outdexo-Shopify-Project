/* ==========================================================================
   Outdexo Editorial Feature Banner — React 18 + GSAP Carousel
   ========================================================================== */
(function () {
  function mountEditorialBanners() {
    if (typeof window.React === 'undefined' || typeof window.ReactDOM === 'undefined') return;
    var React = window.React;
    var ReactDOM = window.ReactDOM;
    var h = React.createElement;

    function EditorialBannerApp(props) {
      var slides = props.slides || [];
      var st = React.useState(0);
      var idx = st[0];
      var setIdx = st[1];
      var contentRef = React.useRef(null);
      var imgRef = React.useRef(null);

      React.useEffect(function () {
        if (window.gsap) {
          if (imgRef.current) {
            window.gsap.fromTo(
              imgRef.current,
              { opacity: 0.4, scale: 1.04 },
              { opacity: 1, scale: 1, duration: 0.7, ease: 'power2.out' }
            );
          }
          if (contentRef.current) {
            window.gsap.fromTo(
              contentRef.current,
              { opacity: 0, y: 18 },
              { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', clearProps: 'transform,opacity' }
            );
          }
        }
      }, [idx]);

      if (!slides.length) return null;
      var slide = slides[idx] || slides[0];

      function prev() {
        setIdx(function (p) { return (p - 1 + slides.length) % slides.length; });
      }

      function next() {
        setIdx(function (p) { return (p + 1) % slides.length; });
      }

      return h('div', { className: 'outdexo-editorial__outer' },
        h('div', { className: 'outdexo-editorial__frame' },
          h('img', {
            ref: imgRef,
            key: slide.image,
            src: slide.image,
            alt: slide.title,
            className: 'outdexo-editorial__img',
            loading: 'lazy'
          }),
          h('span', { className: 'outdexo-editorial__scrim', 'aria-hidden': 'true' }, '\u00A0'),

          slides.length > 1
            ? h('button', {
                type: 'button',
                onClick: prev,
                className: 'outdexo-editorial__arrow outdexo-editorial__arrow--prev',
                'aria-label': 'Previous collection highlight'
              },
                h('svg', { width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' },
                  h('polyline', { points: '15 18 9 12 15 6' })
                )
              )
            : null,

          h('div', { ref: contentRef, className: 'outdexo-editorial__content' },
            h('h2', { className: 'outdexo-editorial__title' }, slide.title),
            slide.subtitle
              ? h('p', { className: 'outdexo-editorial__subtitle-lockup' }, slide.subtitle)
              : null,
            slide.kicker
              ? h('p', { className: 'outdexo-editorial__kicker' }, slide.kicker)
              : null,
            slide.description
              ? h('p', { className: 'outdexo-editorial__desc' }, slide.description)
              : null,
            slide.buttonLabel
              ? h('a', { href: slide.buttonLink || '/collections/all', className: 'outdexo-editorial__btn' }, slide.buttonLabel)
              : null
          ),

          slides.length > 1
            ? h('button', {
                type: 'button',
                onClick: next,
                className: 'outdexo-editorial__arrow outdexo-editorial__arrow--next',
                'aria-label': 'Next collection highlight'
              },
                h('svg', { width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' },
                  h('polyline', { points: '9 18 15 12 9 6' })
                )
              )
            : null
        )
      );
    }

    document.querySelectorAll('[data-outdexo-editorial-root]').forEach(function (rootEl) {
      if (rootEl.dataset.mounted === 'true') return;
      var dataScript = document.getElementById(rootEl.dataset.dataId);
      if (!dataScript) return;
      try {
        var payload = JSON.parse(dataScript.textContent);
        rootEl.dataset.mounted = 'true';
        if (ReactDOM.createRoot) {
          ReactDOM.createRoot(rootEl).render(h(EditorialBannerApp, payload));
        } else {
          ReactDOM.render(h(EditorialBannerApp, payload), rootEl);
        }
      } catch (e) {}
    });
  }

  document.addEventListener('DOMContentLoaded', mountEditorialBanners);
  document.addEventListener('shopify:section:load', function () {
    setTimeout(mountEditorialBanners, 60);
  });
})();
