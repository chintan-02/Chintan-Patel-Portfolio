import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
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
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      pending.disconnect();

      let previousTop;
      const align = () => {
        if (signal.aborted || !target.isConnected || window.location.hash !== hash) return;
        const top = target.getBoundingClientRect().top + window.scrollY;
        if (previousTop !== undefined && Math.abs(top - previousTop) < 1) return;
        previousTop = top;
        target.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          block: 'start'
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
  }, [pathname, hash, key]);

  return null;
}
