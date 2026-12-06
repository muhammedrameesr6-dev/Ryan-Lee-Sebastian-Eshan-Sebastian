import { useEffect } from 'react';

interface AutoScrollOptions {
  /** Scroll speed in pixels per second (default: 36) */
  speedPxPerSec?: number;
  /** Inactivity delay before resuming in milliseconds (default: 3000) */
  inactivityDelayMs?: number;
}

/**
 * Lightweight, frame-rate-independent automatic vertical smooth scrolling.
 * - Starts automatically on mount.
 * - Pauses immediately on manual scroll, touch, pointer, or keyboard interaction.
 * - Resumes after 3 seconds of inactivity unless at the bottom of the page.
 * - Stops automatically at the bottom of the page.
 */
export function useAutoScroll({
  speedPxPerSec = 36,
  inactivityDelayMs = 3000,
}: AutoScrollOptions = {}) {
  useEffect(() => {
    let rafId: number | null = null;
    let resumeTimerId: number | null = null;
    let isPaused = false;
    let lastTimestamp: number | null = null;
    let virtualY = window.scrollY;
    let isProgrammaticStep = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const isAtBottom = () => window.scrollY >= getMaxScroll() - 2;

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTimestamp = null;
    };

    const step = (timestamp: number) => {
      if (isPaused) {
        stopLoop();
        return;
      }

      const maxScroll = getMaxScroll();
      if (maxScroll <= 0 || window.scrollY >= maxScroll - 1) {
        stopLoop();
        return;
      }

      if (lastTimestamp === null) {
        lastTimestamp = timestamp;
        virtualY = window.scrollY;
      }

      // Clamp delta to prevent jumps after tab switches
      const deltaMs = Math.min(timestamp - lastTimestamp, 100);
      lastTimestamp = timestamp;

      virtualY = Math.min(maxScroll, virtualY + (speedPxPerSec * deltaMs) / 1000);

      isProgrammaticStep = true;
      window.scrollTo({
        top: virtualY,
        behavior: 'instant' as ScrollBehavior,
      });
      // Release guard on next microtask/frame
      window.requestAnimationFrame(() => {
        isProgrammaticStep = false;
      });

      if (virtualY >= maxScroll - 1) {
        stopLoop();
        return;
      }

      rafId = window.requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (rafId !== null || isPaused || isAtBottom()) return;
      lastTimestamp = null;
      virtualY = window.scrollY;
      rafId = window.requestAnimationFrame(step);
    };

    const pauseAndScheduleResume = () => {
      isPaused = true;
      stopLoop();

      if (resumeTimerId !== null) {
        window.clearTimeout(resumeTimerId);
      }

      resumeTimerId = window.setTimeout(() => {
        isPaused = false;
        virtualY = window.scrollY;
        if (!isAtBottom()) {
          startLoop();
        }
      }, inactivityDelayMs);
    };

    const handleUserInteraction = () => {
      pauseAndScheduleResume();
    };

    const handleScroll = () => {
      // If scroll wasn't triggered by our rAF step (e.g. scrollbar drag or anchor link)
      if (!isProgrammaticStep && Math.abs(window.scrollY - virtualY) > 3) {
        pauseAndScheduleResume();
      }
    };

    window.addEventListener('wheel', handleUserInteraction, { passive: true });
    window.addEventListener('touchstart', handleUserInteraction, { passive: true });
    window.addEventListener('touchmove', handleUserInteraction, { passive: true });
    window.addEventListener('pointerdown', handleUserInteraction, { passive: true });
    window.addEventListener('keydown', handleUserInteraction, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Start auto-scrolling automatically on load
    const initialStartId = window.setTimeout(() => {
      startLoop();
    }, 300);

    return () => {
      window.clearTimeout(initialStartId);
      if (resumeTimerId !== null) {
        window.clearTimeout(resumeTimerId);
      }
      stopLoop();
      window.removeEventListener('wheel', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
      window.removeEventListener('touchmove', handleUserInteraction);
      window.removeEventListener('pointerdown', handleUserInteraction);
      window.removeEventListener('keydown', handleUserInteraction);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [speedPxPerSec, inactivityDelayMs]);
}
