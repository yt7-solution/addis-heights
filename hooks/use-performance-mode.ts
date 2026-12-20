'use client';

import { useEffect, useState } from 'react';

export type PerformanceMode = 'desktop-cinematic' | 'mobile-lite' | 'reduced-motion';

interface NavigatorWithCapabilities extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

export interface PerformanceProfile {
  mode: PerformanceMode;
  isSmallScreen: boolean;
  prefersReducedMotion: boolean;
  saveData: boolean;
  hydrated: boolean;
}

function evaluateProfile(): PerformanceProfile {
  if (typeof window === 'undefined') {
    return {
      mode: 'mobile-lite',
      isSmallScreen: false,
      prefersReducedMotion: false,
      saveData: false,
      hydrated: false,
    };
  }

  const smallQuery = window.matchMedia(
    '(max-width: 820px), (orientation: portrait) and (max-width: 1024px)'
  );
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const nav = navigator as NavigatorWithCapabilities;

  const isSmallScreen = smallQuery.matches;
  const prefersReducedMotion = motionQuery.matches;
  const saveData =
    nav.connection?.saveData === true ||
    nav.connection?.effectiveType === 'slow-2g' ||
    nav.connection?.effectiveType === '2g';

  const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;
  const lowCores =
    typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

  let mode: PerformanceMode = 'desktop-cinematic';
  if (prefersReducedMotion) {
    mode = 'reduced-motion';
  } else if (isSmallScreen || saveData || lowMemory || lowCores) {
    mode = 'mobile-lite';
  }

  return {
    mode,
    isSmallScreen,
    prefersReducedMotion,
    saveData,
    hydrated: true,
  };
}

export function usePerformanceMode(): PerformanceProfile {
  const [profile, setProfile] = useState<PerformanceProfile>(() => ({
    mode: 'mobile-lite',
    isSmallScreen: false,
    prefersReducedMotion: false,
    saveData: false,
    hydrated: false,
  }));

  useEffect(() => {
    const update = () => setProfile(evaluateProfile());
    update();

    const smallQuery = window.matchMedia(
      '(max-width: 820px), (orientation: portrait) and (max-width: 1024px)'
    );
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    smallQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });

    return () => {
      smallQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return profile;
}
