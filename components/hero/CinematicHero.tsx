'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Building2, ChevronLeft } from 'lucide-react';
import {
  IMG_AR,
  LAYER_KEYS,
  SCENE_ALTS,
  SCENE_NAMES,
  SCENE_TAGS,
  T_END,
  getSceneImageUrl,
  type LayerKey,
} from '@/config/assets';
import { useLanguage } from '@/context/LanguageContext';
import { usePerformanceMode } from '@/hooks/use-performance-mode';

interface CinematicHeroProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenFloorPlans: () => void;
  onRegisterJumpToTime?: (fn: (t: number) => void) => void;
}

interface LayerComputed {
  op: number;
  sc: number;
  panX: number;
  panY: number;
}

const SCENE_COUNT = LAYER_KEYS.length;

// Timeline windows [startT, endT] for each scene layer used by proximity preloading
const LAYER_BOUNDS: readonly [number, number][] = LAYER_KEYS.map((keys) => [
  keys[0][0],
  keys[keys.length - 1][0],
]);

const FLOOR_STEPS: readonly [number, string][] = [
  [4.35, '01'],
  [4.6, '02'],
  [4.85, '03'],
  [5.0, '08'],
  [5.12, '14'],
  [5.24, '21'],
  [5.36, '27'],
  [5.46, '33'],
  [5.56, '34'],
  [5.66, '36'],
  [5.76, '32'],
];

function clamp(v: number, lo = 0, hi = 1): number {
  return Math.max(lo, Math.min(hi, v));
}

function easeInOutQuad(x: number): number {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function evalLayer(
  k: number,
  t: number,
  W: number,
  H: number,
  iw: number,
  ih: number
): LayerComputed {
  const keys = LAYER_KEYS[k];
  const first = keys[0];
  const last = keys[keys.length - 1];

  let op = 0;
  let sc = first[2];
  let panX = first[3];
  let panY = first[4];

  if (t <= first[0]) {
    op = first[0] === 0 ? first[1] : 0;
    sc = first[2];
    panX = first[3];
    panY = first[4];
  } else if (t >= last[0]) {
    op = last[0] === T_END ? last[1] : 0;
    sc = last[2];
    panX = last[3];
    panY = last[4];
  } else {
    for (let i = 0; i < keys.length - 1; i++) {
      const a: LayerKey = keys[i];
      const b: LayerKey = keys[i + 1];
      if (t >= a[0] && t <= b[0]) {
        const span = Math.max(1e-6, b[0] - a[0]);
        const p = easeInOutQuad(clamp((t - a[0]) / span, 0, 1));
        op = a[1] + (b[1] - a[1]) * p;
        sc = a[2] + (b[2] - a[2]) * p;
        panX = a[3] + (b[3] - a[3]) * p;
        panY = a[4] + (b[4] - a[4]) * p;
        break;
      }
    }
  }

  // Clamp pan strictly within overscan bounds so image edges are never exposed
  const maxPanX = Math.max(0, (iw * sc - W) / 2 / Math.max(1, W));
  const maxPanY = Math.max(0, (ih * sc - H) / 2 / Math.max(1, H));
  panX = clamp(panX, -maxPanX, maxPanX);
  panY = clamp(panY, -maxPanY, maxPanY);

  return { op, sc, panX, panY };
}

function rollSlot(
  container: HTMLElement | null,
  nextText: string,
  dir: number,
  small = false
) {
  if (!container) return;
  const prevText = container.dataset.val ?? '';
  const prevSmall = container.dataset.small === '1';
  if (prevText === nextText && prevSmall === small) return;

  container.dataset.val = nextText;
  container.dataset.small = small ? '1' : '0';

  const existing = Array.from(container.children) as HTMLElement[];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const span = document.createElement('span');
  span.textContent = nextText;
  if (small) span.className = 'small';

  if (reduced || existing.length === 0) {
    container.innerHTML = '';
    span.style.transform = 'none';
    span.style.opacity = '1';
    container.appendChild(span);
    return;
  }

  const enterFrom = dir >= 0 ? '100%' : '-100%';
  const leaveTo = dir >= 0 ? '-100%' : '100%';

  span.style.transform = `translateY(${enterFrom})`;
  span.style.opacity = '0';
  container.appendChild(span);

  existing.forEach((oldEl) => {
    oldEl.style.transform = `translateY(${leaveTo})`;
    oldEl.style.opacity = '0';
    window.setTimeout(() => {
      if (oldEl.parentElement === container) {
        container.removeChild(oldEl);
      }
    }, 320);
  });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      span.style.transform = 'none';
      span.style.opacity = '1';
    });
  });
}

export default function CinematicHero({
  onNavigateSection,
  onOpenFloorPlans,
  onRegisterJumpToTime,
}: CinematicHeroProps) {
  const { locale, t: copy } = useLanguage();
  const perf = usePerformanceMode();

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const traceRef = useRef<HTMLDivElement | null>(null);

  const heroBoxRef = useRef<HTMLDivElement | null>(null);
  const heroInRef = useRef<HTMLDivElement | null>(null);
  const dotsRef = useRef<HTMLDivElement | null>(null);
  const exploreRef = useRef<HTMLAnchorElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLDivElement | null>(null);
  const roundRef = useRef<HTMLButtonElement | null>(null);

  const railLabRef = useRef<HTMLDivElement | null>(null);
  const statRef = useRef<HTMLDivElement | null>(null);
  const cSmRef = useRef<HTMLDivElement | null>(null);
  const cWordRef = useRef<HTMLSpanElement | null>(null);
  const cNumRef = useRef<HTMLDivElement | null>(null);

  const infoRef = useRef<HTMLButtonElement | null>(null);
  const infoTextRef = useRef<HTMLSpanElement | null>(null);
  const dashesRef = useRef<HTMLDivElement | null>(null);
  const resiRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<HTMLDivElement | null>(null);
  const scrubRef = useRef<HTMLDivElement | null>(null);
  const nowRef = useRef<HTMLDivElement | null>(null);
  const finaleRef = useRef<HTMLDivElement | null>(null);
  const tagRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [isReady, setIsReady] = useState(false);
  const [activeDot, setActiveDot] = useState(0);

  // Staged scene image loading: only Hero Exterior (k=0) loads immediately on mount;
  // later scenes load progressively as timeline t approaches them, and remain cached once loaded.
  const [enabledLayers, setEnabledLayers] = useState<boolean[]>(() =>
    Array.from({ length: SCENE_COUNT }, (_, i) => i === 0)
  );
  const [failedLayers, setFailedLayers] = useState<boolean[]>(() =>
    Array.from({ length: SCENE_COUNT }, () => false)
  );

  const enabledRef = useRef<boolean[]>(Array.from({ length: SCENE_COUNT }, (_, i) => i === 0));
  const loadedRef = useRef<boolean[]>(Array.from({ length: SCENE_COUNT }, () => false));
  const failedRef = useRef<boolean[]>(Array.from({ length: SCENE_COUNT }, () => false));
  const activeDotRef = useRef(0);
  const ensureTickRef = useRef<(() => void) | null>(null);

  const copyRef = useRef(copy);
  useEffect(() => {
    copyRef.current = copy;
  }, [copy]);

  const stateRef = useRef({
    cur: 0,
    target: 0,
    prevT: 0,
    introAt: 0,
    introPlayed: false,
    W: 1440,
    H: 900,
    iw: 1440,
    ih: 900,
    activeInfoText: '',
  });

  // Ensure nearby scene layers are enabled cleanly without triggering redundant renders
  const enableScenesNear = useCallback((t: number, lookahead = 1.45) => {
    let changed = false;
    const next = [...enabledRef.current];
    for (let k = 0; k < SCENE_COUNT; k++) {
      if (next[k]) continue;
      const [startT, endT] = LAYER_BOUNDS[k];
      if (t >= startT - lookahead && t <= endT + 0.8) {
        next[k] = true;
        changed = true;
      }
    }
    if (changed) {
      enabledRef.current = next;
      setEnabledLayers(next);
    }
  }, []);

  // Scroll height adapts smoothly to device profile
  const sectionHeight =
    perf.mode === 'desktop-cinematic'
      ? '920vh'
      : perf.mode === 'mobile-lite'
        ? '480vh'
        : '240vh';

  const jumpToTime = useCallback(
    (targetTime: number) => {
      const clampedT = clamp(targetTime, 0, T_END);
      // Pre-enable target and adjacent layers before jumping so fast scroll never stalls
      enableScenesNear(clampedT, 1.8);

      const heroEl = heroSectionRef.current;
      if (!heroEl) return;
      const maxScroll = Math.max(1, (heroEl.offsetHeight - window.innerHeight) * 0.96);
      const y = (clampedT / T_END) * maxScroll;
      window.scrollTo({
        top: y,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      });
    },
    [enableScenesNear]
  );

  useEffect(() => {
    onRegisterJumpToTime?.(jumpToTime);
  }, [jumpToTime, onRegisterJumpToTime]);

  // Entrance trigger once hero image decodes (with 2s & 3.5s failsafes)
  useEffect(() => {
    let settled = false;
    const triggerReady = () => {
      if (settled) return;
      settled = true;
      setIsReady(true);

      // Warm up Scene 1 (Main Entrance) once initial hero visual is painted & decoded
      if (!enabledRef.current[1]) {
        const next = [...enabledRef.current];
        next[1] = true;
        enabledRef.current = next;
        setEnabledLayers(next);
      }

      const st = stateRef.current;
      st.introAt = performance.now();

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        st.introPlayed = true;
        return;
      }

      if (st.introPlayed) return;
      st.introPlayed = true;

      const anims: Array<{ el: HTMLElement | null; delay: number; y: number; blur?: boolean }> = [
        { el: heroInRef.current, delay: 140, y: 26, blur: true },
        { el: railRef.current, delay: 280, y: 0 },
        { el: counterRef.current, delay: 440, y: 16 },
        { el: roundRef.current, delay: 500, y: 16 },
      ];

      anims.forEach(({ el, delay, y, blur }) => {
        if (!el || typeof el.animate !== 'function') return;
        const fromTransform = y === 0 ? 'none' : `translateY(${y}px)`;
        const fromFilter = blur ? 'blur(10px)' : 'blur(0px)';
        el.animate(
          [
            { opacity: 0, transform: fromTransform, filter: fromFilter },
            { opacity: 1, transform: 'none', filter: 'blur(0px)' },
          ],
          {
            duration: 900,
            delay,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'backwards',
          }
        );
      });
    };

    const heroImg = layerRefs.current[0]?.querySelector('img');
    if (heroImg) {
      if (heroImg.complete && heroImg.naturalWidth > 0) {
        loadedRef.current[0] = true;
        triggerReady();
      } else {
        heroImg.decode?.()
          .then(() => {
            loadedRef.current[0] = true;
            triggerReady();
          })
          .catch(() => {});
        heroImg.addEventListener(
          'load',
          () => {
            loadedRef.current[0] = true;
            triggerReady();
          },
          { once: true }
        );
      }
    }

    const t1 = window.setTimeout(triggerReady, 2000);
    const t2 = window.setTimeout(triggerReady, 3500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  // Main Image-Only Cinematic Scroll Engine
  useEffect(() => {
    if (!perf.hydrated) return;

    const heroEl = heroSectionRef.current;
    const stageEl = stageRef.current;
    if (!heroEl || !stageEl) return;

    const st = stateRef.current;

    const updateStageMetrics = () => {
      const W = stageEl.clientWidth || window.innerWidth;
      const H = stageEl.clientHeight || window.innerHeight;
      let iw = W;
      let ih = H;
      if (W / Math.max(1, H) > IMG_AR) {
        iw = W;
        ih = W / IMG_AR;
      } else {
        ih = H;
        iw = H * IMG_AR;
      }
      st.W = W;
      st.H = H;
      // +2px overscan eliminates subpixel edge gaps across fractional DPR/zoom scaling
      st.iw = Math.ceil(iw) + 2;
      st.ih = Math.ceil(ih) + 2;
      stageEl.style.setProperty('--iw', `${st.iw}px`);
      stageEl.style.setProperty('--ih', `${st.ih}px`);
    };

    updateStageMetrics();

    function render(t: number, now: number) {
      const { W, H, iw, ih } = st;
      const reduced = perf.mode === 'reduced-motion';
      const lite = perf.mode !== 'desktop-cinematic';
      const activeCopy = copyRef.current;

      // Trigger progressive preloading of upcoming/nearby scenes
      enableScenesNear(t, 1.45);

      // 1. Evaluate layer geometry & prevent blank frames if an upcoming image is still decoding
      const layerStates: LayerComputed[] = [];
      for (let k = 0; k < SCENE_COUNT; k++) {
        layerStates.push(evalLayer(k, t, W, H, iw, ih));
      }

      // If any incoming layer has op > 0 but isn't decoded/failed yet, hold the highest ready lower layer visible
      let fallbackHoldIdx = -1;
      for (let k = SCENE_COUNT - 1; k >= 0; k--) {
        if (layerStates[k].op > 0.01 && !loadedRef.current[k] && !failedRef.current[k]) {
          for (let prev = k - 1; prev >= 0; prev--) {
            if (loadedRef.current[prev] || failedRef.current[prev]) {
              fallbackHoldIdx = prev;
              break;
            }
          }
          break;
        }
      }

      for (let k = 0; k < SCENE_COUNT; k++) {
        const ls = layerStates[k];
        const el = layerRefs.current[k];
        if (!el) continue;

        let effectiveOp = ls.op;
        if (k > 0 && effectiveOp > 0.001 && !loadedRef.current[k] && !failedRef.current[k]) {
          effectiveOp = 0;
        } else if (k === fallbackHoldIdx && effectiveOp < 1) {
          effectiveOp = 1;
        }

        if (effectiveOp <= 0.001) {
          el.style.opacity = '0';
          el.style.visibility = 'hidden';
          el.classList.remove('active-layer');
        } else {
          el.style.visibility = 'visible';
          el.style.opacity = effectiveOp.toFixed(4);
          el.style.transform = `translate3d(${(ls.panX * W).toFixed(2)}px, ${(ls.panY * H).toFixed(2)}px, 0) scale(${ls.sc.toFixed(5)})`;
          el.classList.add('active-layer');
        }
      }

      // 2. Entrance factor for dots & Explore CTA
      let ie = 1;
      if (!reduced && st.introAt > 0) {
        const ik = clamp((now - st.introAt - 450) / 900, 0, 1);
        ie = 1 - Math.pow(1 - ik, 3);
      } else if (st.introAt === 0) {
        ie = 0;
      }

      // 3. Hero copy fade (omit expensive blur on mobile-lite / reduced-motion)
      const hk = clamp((t - 1.2) / 0.45, 0, 1);
      if (heroBoxRef.current) {
        heroBoxRef.current.style.opacity = (1 - hk).toFixed(4);
        heroBoxRef.current.style.filter = lite ? 'none' : `blur(${(8 * hk).toFixed(2)}px)`;
        heroBoxRef.current.style.transform = reduced
          ? 'none'
          : `translateY(${(-30 * hk).toFixed(2)}px)`;
        heroBoxRef.current.style.pointerEvents = hk > 0.5 ? 'none' : '';
      }

      const drift = reduced ? 0 : (1 - ie) * 16;
      const heroAuxOp = (1 - hk) * ie;
      if (dotsRef.current) {
        dotsRef.current.style.opacity = heroAuxOp.toFixed(4);
        dotsRef.current.style.transform = reduced
          ? 'none'
          : `translateY(${(-30 * hk + drift).toFixed(2)}px)`;
        dotsRef.current.style.pointerEvents = hk > 0.5 ? 'none' : '';
      }
      if (exploreRef.current) {
        exploreRef.current.style.opacity = heroAuxOp.toFixed(4);
        exploreRef.current.style.transform = reduced
          ? 'none'
          : `translateY(${(-30 * hk + drift).toFixed(2)}px)`;
        exploreRef.current.style.pointerEvents = hk > 0.5 ? 'none' : '';
      }

      // Sync active elevation dot only when stop changes
      const nextDot = t < 4.5 ? 0 : t < 8.1 ? 1 : 2;
      if (nextDot !== activeDotRef.current) {
        activeDotRef.current = nextDot;
        setActiveDot(nextDot);
      }

      // 4. Scroll direction for rolling slots
      const dir = t >= st.prevT ? 1 : -1;
      st.prevT = t;

      // 5. Floor counter
      const smText = t < 8.1 ? activeCopy.hero.valleyLevel : activeCopy.hero.summitLevel;
      rollSlot(cSmRef.current, smText, dir, false);

      if (counterRef.current) {
        if (t >= 1.7) counterRef.current.classList.add('big-on');
        else counterRef.current.classList.remove('big-on');
      }

      if (cWordRef.current && cNumRef.current) {
        if (t < 4.35) {
          cWordRef.current.textContent = activeCopy.hero.groundFloor;
          cNumRef.current.style.display = 'none';
        } else {
          cWordRef.current.textContent = activeCopy.hero.levelWord;
          cNumRef.current.style.display = 'block';
          let lvlNum = '01';
          if (t < 6.45) {
            for (let i = 0; i < FLOOR_STEPS.length; i++) {
              if (t >= FLOOR_STEPS[i][0]) lvlNum = FLOOR_STEPS[i][1];
            }
          } else if (t < 7.5) {
            const n = Math.min(48, 32 + Math.floor(((t - 6.45) / 1.05) * 16));
            lvlNum = String(n).padStart(2, '0');
          } else {
            lvlNum = '48';
          }
          rollSlot(cNumRef.current, lvlNum, dir, false);
        }
      }

      // 6. Info caption
      if (infoRef.current && infoTextRef.current) {
        const showInfo = t >= 1.7 && t < 9.25;
        infoRef.current.classList.toggle('show', showInfo);
        infoRef.current.style.pointerEvents = showInfo ? 'auto' : 'none';
        const nextInfo = t < 5.5 ? activeCopy.hero.infoEarly : activeCopy.hero.infoLate;
        if (st.activeInfoText !== nextInfo) {
          st.activeInfoText = nextInfo;
          infoTextRef.current.textContent = nextInfo;
        }
      }

      // 7. Dashes
      if (dashesRef.current) {
        dashesRef.current.classList.toggle('show', t >= 1.7 && t < 5.55);
        const activeDash = t < 3.3 ? 0 : t < 4.35 ? 1 : t < 6.6 ? 2 : t < 8.1 ? 3 : 4;
        const bars = dashesRef.current.children;
        for (let i = 0; i < bars.length; i++) {
          bars[i].classList.toggle('on', i === activeDash);
        }
      }

      // 8. Rail label & stat
      let rText = '01';
      let rSmall = false;
      if (t >= 1.7 && t < 3.4) {
        rText = activeCopy.hero.railLabels.arrival;
        rSmall = true;
      } else if (t >= 3.4 && t < 4.35) {
        rText = activeCopy.hero.railLabels.lounge;
        rSmall = true;
      } else if (t >= 4.35 && t < 5.6) {
        rText = activeCopy.hero.railLabels.facade;
        rSmall = true;
      } else if (t >= 5.6 && t < 6.9) {
        rText = activeCopy.hero.railLabels.residence;
        rSmall = true;
      } else if (t >= 6.9 && t < 8.3) {
        rText = activeCopy.hero.railLabels.panoramic;
        rSmall = true;
      } else if (t >= 8.3 && t < 9.25) {
        rText = activeCopy.hero.railLabels.rooftop;
        rSmall = true;
      }
      rollSlot(railLabRef.current, rText, dir, rSmall);

      if (statRef.current) {
        statRef.current.classList.toggle('show', t >= 4.75 && t < 5.6);
      }

      // 9. Residence caption
      if (resiRef.current) {
        resiRef.current.classList.toggle('show', t >= 5.6 && t < 8.1);
      }

      // 10. Golden hour timeline
      if (tlRef.current && scrubRef.current && nowRef.current) {
        const showTl = t >= 5.6 && t < 9.25;
        tlRef.current.classList.toggle('show', showTl);
        const f = clamp((t - 5.6) / 3.65, 0, 1);
        const pct = `${(f * 100).toFixed(2)}%`;
        scrubRef.current.style.left = pct;
        nowRef.current.style.left = pct;
        const mins = 16 * 60 + Math.round(f * 270);
        const hh = String(Math.floor(mins / 60)).padStart(2, '0');
        const mm = String(mins % 60).padStart(2, '0');
        const phase =
          t < 7.0
            ? activeCopy.hero.phases.golden
            : t < 8.2
              ? activeCopy.hero.phases.sunset
              : activeCopy.hero.phases.dining;
        nowRef.current.textContent = `${hh}:${mm} · ${phase}`;
      }

      // 11. Scene tags pinned to architectural coordinates
      for (let i = 0; i < SCENE_TAGS.length; i++) {
        const tag = SCENE_TAGS[i];
        const tagEl = tagRefs.current[i];
        if (!tagEl) continue;

        const ls = layerStates[tag.k];
        const x0 = (W - iw) / 2 + tag.u * iw;
        const y0 = (H - ih) / 2 + tag.v * ih;
        const rawX = W / 2 + (x0 - W / 2) * ls.sc + ls.panX * W;
        const rawY = H / 2 + (y0 - H / 2) * ls.sc + ls.panY * H;

        const tagW = tagEl.offsetWidth || 130;
        const x = clamp(rawX, tagW / 2 + 12, W - tagW / 2 - 12);
        const y = clamp(rawY, 96, H - 145);

        tagEl.style.left = `${x.toFixed(1)}px`;
        tagEl.style.top = `${y.toFixed(1)}px`;

        const inWin =
          t >= tag.inT &&
          t <= tag.outT &&
          ls.op > 0.4 &&
          (loadedRef.current[tag.k] || failedRef.current[tag.k]);
        tagEl.classList.toggle('show', inWin);
      }

      // 12. Finale
      if (finaleRef.current) {
        finaleRef.current.classList.toggle('fin-on', t >= 9.25);
      }

      // 13. Night still light trace along right architectural edge of centered tower (Scene 6: Finale.webp)
      if (traceRef.current) {
        const ls6 = layerStates[6];
        if (ls6.op > 0.05) {
          const x0 = (W - iw) / 2 + 0.66 * iw;
          const yTop0 = (H - ih) / 2 + 0.06 * ih;
          const yBot0 = (H - ih) / 2 + 0.9 * ih;

          const tx = W / 2 + (x0 - W / 2) * ls6.sc + ls6.panX * W;
          const tyTop = H / 2 + (yTop0 - H / 2) * ls6.sc + ls6.panY * H;
          const tyBot = H / 2 + (yBot0 - H / 2) * ls6.sc + ls6.panY * H;
          const h = Math.max(0, tyBot - tyTop);

          const tk = clamp((t - 9.48) / 0.52, 0, 1);
          traceRef.current.style.left = `${tx.toFixed(1)}px`;
          traceRef.current.style.top = `${tyTop.toFixed(1)}px`;
          traceRef.current.style.height = `${h.toFixed(1)}px`;
          traceRef.current.style.transform = `scaleY(${easeInOutQuad(tk).toFixed(4)})`;
          traceRef.current.style.opacity = Math.min(1, 3 * tk).toFixed(4);
        } else {
          traceRef.current.style.opacity = '0';
        }
      }
    }

    let rafId = 0;
    let running = false;

    const updateTargetFromScroll = () => {
      const maxHeroScroll = Math.max(1, (heroEl.offsetHeight - window.innerHeight) * 0.96);
      st.target = clamp((window.scrollY / maxHeroScroll) * T_END, 0, T_END);
    };

    const tick = (now: number) => {
      if (document.hidden) {
        running = false;
        return;
      }

      const heroBottom = heroEl.offsetTop + heroEl.offsetHeight;
      if (window.scrollY > heroBottom + 160 && Math.abs(st.cur - st.target) < 0.001) {
        running = false;
        return;
      }

      if (perf.mode === 'reduced-motion') {
        st.cur = st.target;
      } else {
        const alpha = perf.mode === 'desktop-cinematic' ? 0.085 : 0.14;
        st.cur += (st.target - st.cur) * alpha;
        if (Math.abs(st.target - st.cur) < 0.0005) {
          st.cur = st.target;
        }
      }

      render(st.cur, now);

      // Stop RAF cleanly once resting still after scroll & intro settle
      if (
        Math.abs(st.target - st.cur) === 0 &&
        (perf.mode === 'reduced-motion' || (st.introAt > 0 && now - st.introAt > 1600))
      ) {
        running = false;
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const ensureTick = () => {
      if (!running && !document.hidden) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };
    ensureTickRef.current = ensureTick;

    const onScroll = () => {
      updateTargetFromScroll();
      ensureTick();
    };

    const onResize = () => {
      updateStageMetrics();
      updateTargetFromScroll();
      render(st.cur, performance.now());
    };

    const onVisibilityChange = () => {
      if (!document.hidden) {
        updateTargetFromScroll();
        ensureTick();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        running = false;
      }
    };

    updateTargetFromScroll();
    st.cur = st.target;
    render(st.cur, performance.now());
    ensureTick();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      ensureTickRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [enableScenesNear, perf.hydrated, perf.mode]);

  // Trigger an immediate label refresh when switching Amharic <-> English
  useEffect(() => {
    const heroEl = heroSectionRef.current;
    if (!heroEl) return;
    ensureTickRef.current?.();
    window.dispatchEvent(new Event('scroll'));
  }, [locale]);

  const alts = SCENE_ALTS[locale];
  const sceneNames = SCENE_NAMES[locale];

  return (
    <section
      id="hero-ride"
      ref={heroSectionRef}
      aria-label={copy.hero.eyebrow}
      className={isReady ? 'ready' : ''}
      style={{ height: sectionHeight }}
    >
      <div id="hero-sticky">
        {/* Image-Only Cinematic Stage Layers (0..6) */}
        <div id="stage" ref={stageRef}>
          {alts.map((altText, k) => {
            const shouldMountImage = enabledLayers[k];
            const hasFailed = failedLayers[k];

            return (
              <div
                key={k}
                className="layer"
                data-k={k}
                ref={(el) => {
                  layerRefs.current[k] = el;
                }}
              >
                {hasFailed ? (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#294477] via-[#1d2f57] to-[#162344] text-white/85 px-6 text-center select-none"
                    role="img"
                    aria-label={altText}
                  >
                    <Building2 className="w-10 h-10 text-[#b9acd8]/80 mb-3" strokeWidth={1.3} />
                    <span className="font-serif-display text-lg tracking-wide">
                      {sceneNames[k]}
                    </span>
                  </div>
                ) : shouldMountImage ? (
                  /* Native <img> required inside #stage for exact --iw/--ih cover-fit math & async decode() */
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={getSceneImageUrl(k)}
                    alt={altText}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    fetchPriority={k === 0 ? 'high' : 'auto'}
                    onLoad={(e) => {
                      const imgEl = e.currentTarget;
                      const markLoaded = () => {
                        loadedRef.current[k] = true;
                        ensureTickRef.current?.();
                      };
                      if (typeof imgEl.decode === 'function') {
                        imgEl.decode().then(markLoaded).catch(markLoaded);
                      } else {
                        markLoaded();
                      }
                    }}
                    onError={() => {
                      failedRef.current[k] = true;
                      loadedRef.current[k] = true;
                      setFailedLayers((prev) => {
                        if (prev[k]) return prev;
                        const next = [...prev];
                        next[k] = true;
                        return next;
                      });
                      ensureTickRef.current?.();
                    }}
                  />
                ) : null}
              </div>
            );
          })}

          <div id="trace" ref={traceRef} />
          <div id="shade" />
        </div>

        {/* Overlay HUD inside sticky hero stage (SiteHeader sits cleanly at top) */}
        <div id="ui">
          {/* Hero Copy */}
          <div className="hero" ref={heroBoxRef}>
            <div id="heroIn" className="ld" ref={heroInRef}>
              <div className="eyebrow">{copy.hero.eyebrow}</div>
              <h1 className="h1 whitespace-pre-line">{copy.hero.headline}</h1>
              <p className="hero-sub">{copy.hero.subheadline}</p>
            </div>
          </div>

          {/* Left Dots (Jump to key elevation stops) */}
          <div className="dots" ref={dotsRef} aria-label="Elevation waypoints">
            {[
              { label: copy.hero.dotsLabels[0], time: 0 },
              { label: copy.hero.dotsLabels[1], time: 6.1 },
              { label: copy.hero.dotsLabels[2], time: 8.85 },
            ].map((dot, idx) => (
              <button
                key={dot.time}
                type="button"
                className={activeDot === idx ? 'on' : undefined}
                aria-label={dot.label}
                onClick={() => {
                  setActiveDot(idx);
                  jumpToTime(dot.time);
                }}
              />
            ))}
          </div>

          {/* Explore CTA */}
          <a
            href="#properties"
            className="explore"
            ref={exploreRef}
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('properties');
            }}
          >
            {copy.hero.exploreCta}
          </a>

          {/* Round Floor Plans Button */}
          <button
            type="button"
            className="round ld"
            ref={roundRef}
            aria-label={copy.hero.floorPlansAria}
            onClick={onOpenFloorPlans}
          >
            <i />
            <i />
            <i />
          </button>

          {/* Altitude Rail */}
          <div className="rail ld" id="rail" ref={railRef}>
            <div className="top">02</div>
            <div className="line" />
            <div className="word">{copy.hero.altitudeWord}</div>
            <div className="dot" />
            <div className="lab" id="railLab" ref={railLabRef} data-val="01" data-small="0">
              <span>01</span>
            </div>
            <div className="stat" id="stat" ref={statRef}>
              245 m²
              <small>{copy.hero.interiorLabel}</small>
            </div>
          </div>

          {/* Floor Counter */}
          <div className="counter ld" id="counter" ref={counterRef}>
            <div
              className="sm"
              id="cSm"
              ref={cSmRef}
              data-val={copy.hero.valleyLevel}
              data-small="0"
            >
              <span>{copy.hero.valleyLevel}</span>
            </div>
            <div className="big">
              <span className="bigword" id="cWord" ref={cWordRef}>
                {copy.hero.groundFloor}
              </span>
              <div className="num" id="cNum" ref={cNumRef} data-val="01" data-small="0">
                <span>01</span>
              </div>
            </div>
          </div>

          {/* Bottom Info Caption */}
          <button
            type="button"
            className="info"
            id="info"
            ref={infoRef}
            onClick={() => onNavigateSection('amenities')}
          >
            <ChevronLeft strokeWidth={2} />
            <span id="infoT" ref={infoTextRef}>
              {copy.hero.infoEarly}
            </span>
          </button>

          {/* Bottom Dashes */}
          <div className="dashes" id="dashes" ref={dashesRef} aria-hidden="true">
            <span className="on" />
            <span />
            <span />
            <span />
            <span />
          </div>

          {/* Residence Caption */}
          <div className="resi" id="resi" ref={resiRef}>
            {copy.hero.resiCaption}
          </div>

          {/* Golden Hour Timeline */}
          <div className="tl" id="tl" ref={tlRef}>
            <div className="ln" />
            <div className="tk" style={{ left: '0%' }} />
            <div className="tt" style={{ left: '0%' }}>
              16:00
            </div>
            <div className="tk" style={{ left: '33.3%' }} />
            <div className="tt" style={{ left: '33.3%' }}>
              17:30
            </div>
            <div className="tk" style={{ left: '66.7%' }} />
            <div className="tt" style={{ left: '66.7%' }}>
              19:00
            </div>
            <div className="tk" style={{ left: '100%' }} />
            <div className="tt" style={{ left: '100%' }}>
              20:30
            </div>
            <div id="scrub" ref={scrubRef} style={{ left: '0%' }} />
            <div id="now" ref={nowRef} style={{ left: '0%' }}>
              16:00 · {copy.hero.phases.golden}
            </div>
          </div>

          {/* Localized Scene Tags */}
          {SCENE_TAGS.map((tag, idx) => (
            <div
              key={tag.id}
              className="tag"
              ref={(el) => {
                tagRefs.current[idx] = el;
              }}
            >
              <span>{tag.label[locale]}</span>
              <i />
              <b />
            </div>
          ))}

          {/* Night Finale */}
          <div id="finale" ref={finaleRef}>
            <div className="fin">
              <div className="eyebrow fx">{copy.hero.finaleEyebrow}</div>
              <h2 className="h1 fx whitespace-pre-line">{copy.hero.finaleHeadline}</h2>
              <p className="fx">{copy.hero.finaleDesc}</p>
              <a
                href="#contact"
                className="pv fx"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('contact');
                }}
              >
                {copy.hero.finaleBookLink}
              </a>
            </div>
            <div className="fcta fx">
              <a
                href="#properties"
                className="solid"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('properties');
                }}
              >
                {copy.hero.finaleCtaPrimary}
              </a>
              <button type="button" className="ghost" onClick={onOpenFloorPlans}>
                {copy.hero.finaleCtaSecondary}
              </button>
            </div>
          </div>

          {/* Mobile Lite / Reduced Motion Quick Skip */}
          {perf.hydrated && perf.mode !== 'desktop-cinematic' && (
            <button
              type="button"
              onClick={() => onNavigateSection('properties')}
              className="pointer-events-auto absolute left-1/2 -translate-x-1/2 z-10 px-4 py-2 text-[11px] font-semibold bg-[#162447]/85 border border-white/30 text-white whitespace-nowrap"
              style={{ bottom: '68px' }}
            >
              {copy.header.skipToProperties}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
