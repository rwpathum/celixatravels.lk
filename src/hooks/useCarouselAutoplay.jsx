import { useState, useEffect, useRef, useCallback } from "react";

/**
 * Luxury carousel autoplay — mobile only.
 * - Auto-advances every `interval` ms (default 8s).
 * - Pauses immediately on user interaction (swipe, arrow, dot).
 * - Resumes after `resumeDelay` ms of inactivity (default 15s).
 * - Pauses while touching the carousel or hovering (reading).
 * - Pauses while the browser tab is hidden.
 */
export function useCarouselAutoplay(length, { interval = 3500, resumeDelay = 15000 } = {}) {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const pausedRef = useRef(false);
  const resumeTimer = useRef(null);
  const carouselRef = useRef(null);

  const scheduleResume = useCallback(() => {
    pausedRef.current = true;
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      pausedRef.current = false;
    }, resumeDelay);
  }, [resumeDelay]);

  const pauseNow = useCallback(() => {
    pausedRef.current = true;
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);

  const next = useCallback(() => setIndex((p) => (p + 1) % length), [length]);
  const prev = useCallback(() => setIndex((p) => (p - 1 + length) % length), [length]);
  const goTo = useCallback((i) => setIndex(i), []);

  // Any manual interaction pauses, then resumes after inactivity.
  const interactNext = useCallback(() => { scheduleResume(); next(); }, [scheduleResume, next]);
  const interactPrev = useCallback(() => { scheduleResume(); prev(); }, [scheduleResume, prev]);
  const interactGoTo = useCallback((i) => { scheduleResume(); goTo(i); }, [scheduleResume, goTo]);

  // Mobile detection (Tailwind `sm` breakpoint = 640px → mobile is < 640px).
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => {
      setIsMobile(mq.matches);
      if (!mq.matches) {
        pausedRef.current = true;
        if (resumeTimer.current) clearTimeout(resumeTimer.current);
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Autoplay loop — mobile only, respects pause + tab visibility + viewport visibility.
  useEffect(() => {
    if (!isMobile || length <= 1) return;
    const id = setInterval(() => {
      if (!pausedRef.current && !document.hidden && isVisible) {
        setIndex((p) => (p + 1) % length);
      }
    }, interval);
    return () => clearInterval(id);
  }, [isMobile, length, interval, isVisible]);

  // Pause when carousel scrolls off-screen; resume when visible again.
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) scheduleResume();
        else pauseNow();
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pauseNow, scheduleResume]);

  // Pause when tab hidden; resume countdown when visible again.
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) pauseNow();
      else scheduleResume();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [pauseNow, scheduleResume]);

  useEffect(() => () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);

  // Spread onto the mobile carousel container.
  const containerProps = {
    ref: carouselRef,
    onTouchStart: pauseNow,
    onTouchEnd: scheduleResume,
    onMouseEnter: pauseNow,
    onMouseLeave: scheduleResume,
  };

  return { index, prev: interactPrev, next: interactNext, goTo: interactGoTo, isMobile, containerProps };
}