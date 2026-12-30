import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export function ScrollToTop() {
  const location = useLocation();
  const navigation = useNavigationType();
  const previous = useRef(null);

  useEffect(() => {
    const { pathname, hash, key, state } = location;
    const from = previous.current;
    previous.current = location;

    // Picker changes are in-place. A fresh visit or refresh still follows its fragment.
    if (pathname === '/' && from?.pathname === '/' && (
      (navigation === 'PUSH' && state?.roleSelection) ||
      (navigation === 'POP' && from.search !== location.search &&
        (state?.roleSelection || from.state?.roleSelection))
    )) return;

    // Only the matching history entry can restore one of the two internal evidence actions.
    const returning = navigation === 'POP' && pathname === '/' && from?.state?.roleOrigin === key;
    const targetId = returning
      ? (from.state.roleAction === 'walkthrough' ? 'role-walkthrough' : 'role-study')
      : hash.slice(1);

    if (!targetId) {
      window.scrollTo(0, 0);
      return;
    }

    // A lazy route can mount after navigation. Stop following its target as
    // soon as the reader takes control, including during font loading.
    const controller = new AbortController();
    const { signal } = controller;
    let pending;
    let layout;
    function stop() {
      controller.abort();
      pending?.disconnect();
      layout?.disconnect();
    }
    for (const type of ['wheel', 'pointerdown', 'touchstart', 'keydown']) {
      window.addEventListener(type, stop, { signal, passive: true });
    }

    function findTarget() {
      if (signal.aborted || window.location.hash !== hash) return stop();
      const target = document.getElementById(targetId);
      if (!target) return;
      pending.disconnect();
      // Continue keyboard navigation at the study section, even after a lazy route mounts.
      if (returning || (pathname.startsWith('/case-studies/') && target.matches('h2[tabindex="-1"]'))) {
        target.focus({ preventScroll: true });
      }

      let previousTop;
      const align = () => {
        if (signal.aborted || !target.isConnected || window.location.hash !== hash) return;
        const top = target.getBoundingClientRect().top + window.scrollY;
        if (previousTop !== undefined && Math.abs(top - previousTop) < 1) return;
        previousTop = top;
        target.scrollIntoView({
          behavior: returning || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          block: returning ? 'center' : 'start'
        });
      };

      // A prerendered heading may move when the contents links hydrate or
      // web fonts reflow the text. Scroll margins account for the sticky bar.
      align();
      layout = new ResizeObserver(align);
      layout.observe(document.getElementById('main-content'));
      document.fonts.ready.then(align);
    }

    pending = new MutationObserver(findTarget);
    pending.observe(document.getElementById('root'), { childList: true, subtree: true });
    const frame = requestAnimationFrame(findTarget);
    return () => {
      cancelAnimationFrame(frame);
      stop();
    };
  }, [location, navigation]);

  return null;
}
