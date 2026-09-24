// src/core/hooks/useViewport.js
import { useEffect, useState } from 'react';

export function useViewport() {
  const [width, setWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );
  const [headerHeight, setHeaderHeight] = useState(84);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);

    // ResizeObserver to measure the rendered .app-header height dynamically
    const headerEl = document.querySelector('.app-header');
    let ro = null;
    if (headerEl && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const h = Math.round(entry.contentRect.height || entry.target.getBoundingClientRect().height);
          if (h > 0) {
            setHeaderHeight(h);
            document.documentElement.style.setProperty('--header-h', `${h}px`);
          }
        }
      });
      ro.observe(headerEl);
    } else {
      // Fallback default
      document.documentElement.style.setProperty('--header-h', '84px');
    }

    return () => {
      window.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
    };
  }, []);

  return {
    width,
    headerHeight,
    isTablet: width >= 768 && width < 1024,
    isDesktop: width >= 1024,
    isMobile: width < 768,
  };
}
