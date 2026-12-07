/* ==========================================================================
   Outdexo Universal Cursor-Tracking Circle-Wipe Button Hover Effect
   Works on static Liquid, Dawn buttons, and dynamic React slides/tabs!
   ========================================================================== */
(function () {
  var SELECTOR = [
    '.outdexo-hero__btn-primary',
    '.outdexo-hero__btn-secondary',
    '.outdexo-cat-card__btn',
    '.outdexo-cat-leaders__arrow',
    '.outdexo-editorial__btn',
    '.outdexo-editorial__arrow',
    '.frontier-pack__submit',
    'a.button',
    'button.button',
    'a.q-circle-btn',
    'button.q-circle-btn',
    '.customer button'
  ].join(', ');

  function isEligible(btn) {
    if (!btn || btn.nodeType !== 1) return false;
    if (btn.classList.contains('skip-to-content-link') || btn.classList.contains('visually-hidden')) return false;
    if (btn.disabled || btn.getAttribute('aria-disabled') === 'true') return false;
    var hasText = btn.textContent && btn.textContent.trim().length > 0;
    var hasSvg = !!btn.querySelector('svg');
    if (!hasText && !hasSvg) return false;
    return true;
  }

  function syncOverlayContent(btn, overlay) {
    var htmlParts = [];
    Array.prototype.slice.call(btn.childNodes).forEach(function (node) {
      if (node.nodeType === 1 && node.classList.contains('q-btn-overlay')) return;
      if (node.nodeType === 3) {
        if (node.textContent) htmlParts.push(document.createTextNode(node.textContent));
      } else if (node.nodeType === 1) {
        htmlParts.push(node.cloneNode(true));
      }
    });
    overlay.innerHTML = '';
    htmlParts.forEach(function (n) { overlay.appendChild(n); });
  }

  function ensureOverlay(btn) {
    if (!isEligible(btn)) return null;
    btn.classList.add('q-circle-btn-el');

    var overlay = btn.querySelector(':scope > .q-btn-overlay');
    if (!overlay) {
      overlay = document.createElement('span');
      overlay.className = 'q-btn-overlay';
      overlay.setAttribute('aria-hidden', 'true');
      btn.appendChild(overlay);
    }
    syncOverlayContent(btn, overlay);
    return overlay;
  }

  function updateCoords(btn, overlay, e) {
    var rect = btn.getBoundingClientRect();
    overlay.style.setProperty('--x', (e.clientX - rect.left) + 'px');
    overlay.style.setProperty('--y', (e.clientY - rect.top) + 'px');
  }

  function initAll(root) {
    var scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll(SELECTOR).forEach(ensureOverlay);
  }

  // Delegated capture listeners: guaranteed to work even when React reuses/swaps DOM nodes
  document.addEventListener('pointerenter', function (e) {
    var target = e.target;
    if (!target || target.nodeType !== 1 || !target.matches) return;
    if (!target.matches(SELECTOR)) return;
    var overlay = ensureOverlay(target);
    if (overlay) updateCoords(target, overlay, e);
  }, true);

  document.addEventListener('pointermove', function (e) {
    var target = e.target && e.target.closest ? e.target.closest(SELECTOR) : null;
    if (!target || !isEligible(target)) return;
    var overlay = target.querySelector(':scope > .q-btn-overlay') || ensureOverlay(target);
    if (overlay) updateCoords(target, overlay, e);
  }, { passive: true });

  document.addEventListener('pointerleave', function (e) {
    var target = e.target;
    if (!target || target.nodeType !== 1 || !target.matches) return;
    if (!target.matches(SELECTOR)) return;
    var overlay = target.querySelector(':scope > .q-btn-overlay');
    if (overlay) updateCoords(target, overlay, e);
  }, true);

  document.addEventListener('DOMContentLoaded', function () {
    initAll(document);
  });

  document.addEventListener('shopify:section:load', function (e) {
    setTimeout(function () { initAll(e.target || document); }, 80);
  });
})();
