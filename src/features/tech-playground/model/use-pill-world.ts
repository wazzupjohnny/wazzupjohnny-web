import { useCallback, useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from 'react-stateful-hooks';

import type { PillWorld } from './create-pill-world';

const RESIZE_DEBOUNCE_MS = 200;

/**
 * Запускает физику, когда блок впервые появился на экране, и ставит на паузу, когда
 * он скрылся. Matter.js загружается только в этот момент.
 */
export function usePillWorld() {
  const containerRef = useRef<HTMLUListElement>(null);
  const worldRef = useRef<PillWorld | null>(null);
  const isMotionReduced = usePrefersReducedMotion();
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || isMotionReduced) return;

    let isVisible = false;
    let isCancelled = false;
    let builtWidth = 0;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    const build = async () => {
      builtWidth = container.clientWidth;
      const { createPillWorld } = await import('./create-pill-world');
      if (isCancelled) return;

      worldRef.current?.destroy();
      container.dataset.active = 'true';
      worldRef.current = createPillWorld(container, [
        ...container.querySelectorAll<HTMLElement>('li'),
      ]);
      worldRef.current.setPaused(!isVisible);
      setIsActive(true);
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? false;

      if (worldRef.current) worldRef.current.setPaused(!isVisible);
      else if (isVisible && builtWidth === 0) void build();
    });

    const resizeObserver = new ResizeObserver(() => {
      if (!worldRef.current || container.clientWidth === builtWidth) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => void build(), RESIZE_DEBOUNCE_MS);
    });

    visibilityObserver.observe(container);
    resizeObserver.observe(container);

    return () => {
      isCancelled = true;
      clearTimeout(resizeTimer);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      worldRef.current?.destroy();
      worldRef.current = null;
      delete container.dataset.active;
      setIsActive(false);
    };
  }, [isMotionReduced]);

  const shuffle = useCallback(() => worldRef.current?.shuffle(), []);
  const reset = useCallback(() => worldRef.current?.reset(), []);

  return { containerRef, isActive, shuffle, reset };
}
