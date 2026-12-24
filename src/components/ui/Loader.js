'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import styles from './Loader.module.css';

const EXTERNAL_PROGRESS_ROUTES = new Set(['/gallery']);

export default function Loader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams.toString()}`;
  const isExternalRoute = EXTERNAL_PROGRESS_ROUTES.has(pathname);

  const [prevRouteKey, setPrevRouteKey] = useState(routeKey);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const isInitialLoad = useRef(true);
  const intervalRef = useRef(null);
  const hideTimeoutRef = useRef(null);
  const fallbackTimeoutRef = useRef(null);
  const routeCompletedRef = useRef(false);

  // Immediately reset loader state on route change without a 1-frame flash
  if (prevRouteKey !== routeKey) {
    setPrevRouteKey(routeKey);
    setProgress(0);
    setIsVisible(true);
  }

  const clearTimers = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    if (fallbackTimeoutRef.current) {
      clearTimeout(fallbackTimeoutRef.current);
      fallbackTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    clearTimers();
    routeCompletedRef.current = false;

    const finishLoading = () => {
      if (routeCompletedRef.current) return;
      routeCompletedRef.current = true;
      clearTimers();
      setProgress(100);
      hideTimeoutRef.current = setTimeout(() => {
        setIsVisible(false);
        hideTimeoutRef.current = null;
      }, 300);
    };

    const handleExternalProgress = (event) => {
      if (routeCompletedRef.current) return;
      const { progress: externalProgress, isComplete } = event.detail ?? {};
      if (typeof externalProgress !== 'number') return;

      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      const clamped = Math.max(0, Math.min(100, Math.round(externalProgress)));
      setProgress((prev) => Math.max(prev, clamped));

      if (isComplete || clamped >= 100) {
        finishLoading();
      }
    };

    window.addEventListener('updateLoadingProgress', handleExternalProgress);

    if (isExternalRoute) {
      // Wait for real page progress (e.g. Gallery images), with a safety fallback
      fallbackTimeoutRef.current = setTimeout(() => {
        finishLoading();
      }, 6000);
    } else {
      let currentProgress = 0;
      intervalRef.current = setInterval(() => {
        if (routeCompletedRef.current) {
          clearTimers();
          return;
        }

        let maxProgress = 100;
        if (isInitialLoad.current) {
          if (typeof document !== 'undefined' && document.readyState !== 'complete') {
            maxProgress = 99;
          } else {
            isInitialLoad.current = false;
          }
        }

        const increment = Math.floor(Math.random() * 12) + 8;
        currentProgress = Math.min(currentProgress + increment, maxProgress);
        setProgress((prev) => Math.max(prev, currentProgress));

        if (currentProgress >= 100) {
          finishLoading();
        }
      }, 60);
    }

    return () => {
      window.removeEventListener('updateLoadingProgress', handleExternalProgress);
      clearTimers();
    };
  }, [routeKey, isExternalRoute]);

  // 滾動鎖定：當 Loader 顯示時禁止滾動
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
    };
  }, [isVisible]);

  return (
    <div
      id="loader_container"
      className={`${styles.loaderContainer} ${!isVisible ? styles.hidden : ''}`}
      aria-hidden={!isVisible}
    >
      <div className={styles.progressContainer}>
        <div className={styles.percentage}>{progress}</div>
      </div>
    </div>
  );
}
