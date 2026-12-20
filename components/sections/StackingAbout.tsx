'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Building2 } from 'lucide-react';
import { ABOUT_STACK_CONTENT } from '@/data/about';
import { useLanguage } from '@/context/LanguageContext';
import { usePerformanceMode } from '@/hooks/use-performance-mode';

interface StackingAboutProps {
  onContactClick?: () => void;
}

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function StackingAbout({ onContactClick }: StackingAboutProps) {
  const { locale } = useLanguage();
  const perf = usePerformanceMode();

  const containerRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const introHeadingRef = useRef<HTMLDivElement>(null);
  const cardsWrapRef = useRef<HTMLDivElement>(null);
  const cardElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardInnerRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardDimRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardImgMotionRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardContentRef = useRef<(HTMLDivElement | null)[]>([]);
  const outroRef = useRef<HTMLDivElement>(null);
  const outroContentRef = useRef<HTMLDivElement>(null);
  const refreshTimerRef = useRef<number | null>(null);

  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [isProgressVisible, setIsProgressVisible] = useState<boolean>(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const scheduleRefresh = useCallback(() => {
    if (typeof window === 'undefined' || document.hidden) return;
    if (refreshTimerRef.current !== null) {
      window.clearTimeout(refreshTimerRef.current);
    }
    refreshTimerRef.current = window.setTimeout(() => {
      refreshTimerRef.current = null;
      ScrollTrigger.refresh();
    }, 150);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined' || !perf.hydrated) return;

    const container = containerRef.current;
    const cardsWrap = cardsWrapRef.current;
    const intro = introRef.current;
    const introHeading = introHeadingRef.current;
    const outro = outroRef.current;
    const outroContent = outroContentRef.current;

    if (!container || !cardsWrap || !intro || !outro) return;

    const cards = cardElementsRef.current.filter(
      (el): el is HTMLDivElement => el !== null
    );

    // Accessibility: reduced motion displays accessible vertical document flow with zero pinning/scrub
    if (perf.mode === 'reduced-motion') {
      return;
    }

    // Mobile-lite mode: disable expensive ScrollTrigger pinning and scrub filters;
    // rely on a single passive IntersectionObserver for progress & clean reveals.
    if (perf.mode === 'mobile-lite') {
      const wrapObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            setIsProgressVisible(entry.isIntersecting);
          });
        },
        { threshold: 0.08 }
      );
      wrapObserver.observe(cardsWrap);

      const cardObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const idxStr = (entry.target as HTMLElement).dataset.cardIndex;
            const idx = idxStr ? Number(idxStr) : 0;
            setActiveCardIndex(idx);
            entry.target.classList.add('is-revealed');
          });
        },
        { threshold: 0.35 }
      );

      cards.forEach((card) => cardObserver.observe(card));

      return () => {
        wrapObserver.disconnect();
        cardObserver.disconnect();
      };
    }

    // Desktop-cinematic mode: full GSAP ScrollTrigger stacking deck with GPU-only transforms & opacity
    gsap.registerPlugin(ScrollTrigger);

    const cardInners = cardInnerRef.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    const cardDims = cardDimRef.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    const cardImgMotions = cardImgMotionRef.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    const cardContents = cardContentRef.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    const totalCards = cards.length;
    if (totalCards === 0) return;

    const ctx = gsap.context(() => {
      // 1. Intro heading subtle lift & fade as cards enter
      if (introHeading) {
        gsap.to(introHeading, {
          opacity: 0,
          y: -36,
          scale: 0.97,
          ease: 'none',
          scrollTrigger: {
            trigger: intro,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      }

      // 2. Pin each full-screen architectural card until Outro curtain slides over
      cards.forEach((card, i) => {
        ScrollTrigger.create({
          id: `sa-pin-${i}`,
          trigger: card,
          start: 'top top',
          endTrigger: outro,
          end: 'top top',
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        });
      });

      // 3. Initial zoom settle on Card 0
      if (cardImgMotions[0]) {
        gsap.fromTo(
          cardImgMotions[0],
          { scale: 1.07 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: cards[0],
              start: 'top bottom',
              end: 'top top',
              scrub: 0.8,
            },
          }
        );
      }

      // 4. Layered deck transitions: scale + compositor-only dim overlay opacity (zero filter repaints)
      for (let i = 1; i < totalCards; i++) {
        const incomingCard = cards[i];
        const incomingImgMotion = cardImgMotions[i];
        const incomingContent = cardContents[i];

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: incomingCard,
            start: 'top bottom',
            end: 'top top',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        if (cardInners[i - 1]) {
          tl.to(
            cardInners[i - 1],
            {
              scale: 0.92,
              yPercent: -3.2,
              ease: 'none',
            },
            0
          );
        }
        if (cardDims[i - 1]) {
          tl.to(cardDims[i - 1], { opacity: 0.34, ease: 'none' }, 0);
        }

        for (let j = 0; j < i - 1; j++) {
          const depth = i - 1 - j;
          if (cardInners[j]) {
            tl.to(
              cardInners[j],
              {
                scale: Math.max(0.84, 0.92 - depth * 0.038),
                yPercent: -3.2 - depth * 1.4,
                ease: 'none',
              },
              0
            );
          }
          if (cardDims[j]) {
            tl.to(
              cardDims[j],
              { opacity: Math.min(0.62, 0.34 + depth * 0.14), ease: 'none' },
              0
            );
          }
        }

        if (incomingImgMotion) {
          tl.fromTo(
            incomingImgMotion,
            { scale: 1.1 },
            { scale: 1.0, ease: 'none' },
            0
          );
        }

        if (incomingContent) {
          tl.fromTo(
            incomingContent,
            { opacity: 0.15, y: 30 },
            { opacity: 1, y: 0, ease: 'none' },
            0
          );
        }
      }

      // 5. Compact Outro curtain slide-over transition
      const lastCardInner = cardInners[totalCards - 1];
      const lastCardDim = cardDims[totalCards - 1];
      if (lastCardInner && outro) {
        const outroTl = gsap.timeline({
          scrollTrigger: {
            trigger: outro,
            start: 'top bottom',
            end: 'top center',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        outroTl.to(
          lastCardInner,
          {
            scale: 0.93,
            yPercent: -2.5,
            ease: 'none',
          },
          0
        );
        if (lastCardDim) {
          outroTl.to(lastCardDim, { opacity: 0.38, ease: 'none' }, 0);
        }

        if (outroContent) {
          outroTl.fromTo(
            outroContent,
            { opacity: 0.25, y: 28 },
            { opacity: 1, y: 0, ease: 'none' },
            0
          );
        }
      }

      // 6. Active card & progress indicator tracking
      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveCardIndex(index),
          onEnterBack: () => setActiveCardIndex(index),
        });
      });

      ScrollTrigger.create({
        trigger: cardsWrap,
        start: 'top center',
        endTrigger: outro,
        end: 'top center',
        onEnter: () => setIsProgressVisible(true),
        onLeave: () => setIsProgressVisible(false),
        onEnterBack: () => setIsProgressVisible(true),
        onLeaveBack: () => setIsProgressVisible(false),
      });
    }, container);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (refreshTimerRef.current !== null) {
          window.clearTimeout(refreshTimerRef.current);
          refreshTimerRef.current = null;
        }
      } else {
        scheduleRefresh();
      }
    };

    window.addEventListener('resize', scheduleRefresh, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current);
        refreshTimerRef.current = null;
      }
      window.removeEventListener('resize', scheduleRefresh);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      ctx.revert();
    };
  }, [perf.hydrated, perf.mode, scheduleRefresh]);

  // Recalculate trigger offsets cleanly after Amharic <-> English font reflow
  useEffect(() => {
    if (perf.mode === 'desktop-cinematic') {
      scheduleRefresh();
    }
  }, [locale, perf.mode, scheduleRefresh]);

  const cards = ABOUT_STACK_CONTENT.cards;
  const totalCards = cards.length;
  const isLiteMode = !perf.hydrated || perf.mode !== 'desktop-cinematic';

  const handleDotClick = (index: number) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';

    if (perf.mode === 'desktop-cinematic') {
      const targetPin = ScrollTrigger.getById(`sa-pin-${index}`);
      if (targetPin) {
        window.scrollTo({ top: targetPin.start, behavior });
        return;
      }
    }
    cardElementsRef.current[index]?.scrollIntoView({ behavior, block: 'start' });
  };

  return (
    <section
      id="about"
      ref={containerRef}
      className={`sa-section ${isLiteMode ? 'sa-lite' : ''}`}
      aria-label={ABOUT_STACK_CONTENT.a11y.sectionAria[locale]}
    >
      <style>{`
        .sa-section {
          --sa-bg: #1d2f57;
          --sa-bg-deep: #162447;
          --sa-card-bg: #162447;
          --sa-text: #ffffff;
          --sa-text-muted: rgba(232, 231, 238, 0.86);
          --sa-accent: #b9acd8;
          --sa-accent-hover: #c8bde4;
          --sa-ink-accent: #1f2f5c;
          --sa-border: rgba(255, 255, 255, 0.14);
          --sa-font-heading: var(--serif);
          --sa-font-body: var(--sans);
          --sa-radius: clamp(6px, 0.8vw, 10px);
          --sa-shadow: 0 28px 64px -18px rgba(10, 18, 40, 0.72), 0 0 0 1px var(--sa-border);

          position: relative;
          width: 100%;
          background-color: var(--sa-bg);
          color: var(--sa-text);
          font-family: var(--sa-font-body);
          overflow-x: clip;
          box-sizing: border-box;
          scroll-margin-top: 64px;
        }

        .sa-section *,
        .sa-section *::before,
        .sa-section *::after {
          box-sizing: border-box;
        }

        /* Editorial Intro Lead-In */
        .sa-intro {
          position: relative;
          min-height: 54vh;
          min-height: 54svh;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: clamp(5.5rem, 11vh, 7.5rem) clamp(1.25rem, 4vw, 3rem) clamp(2.5rem, 6vh, 4rem);
          background: linear-gradient(180deg, #162447 0%, #1d2f57 100%);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 1;
        }

        .sa-intro-content {
          max-width: min(92vw, 940px);
          margin: 0 auto;
        }

        .sa-intro-eyebrow {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--sa-accent);
          margin-bottom: clamp(0.85rem, 2vh, 1.35rem);
        }

        html[lang="am"] .sa-intro-eyebrow,
        html[lang="am"] .sa-card-eyebrow,
        html[lang="am"] .sa-outro-eyebrow {
          letter-spacing: 0.03em;
          line-height: 1.4;
        }

        .sa-intro-heading {
          font-family: var(--sa-font-heading);
          font-size: clamp(2rem, 4.4vw, 3.65rem);
          font-weight: 400;
          line-height: 1.16;
          color: var(--sa-text);
          margin: 0;
          white-space: pre-line;
          text-wrap: balance;
        }

        html[lang="am"] .sa-intro-heading {
          font-size: clamp(1.75rem, 3.8vw, 3.1rem);
          line-height: 1.28;
        }

        .sa-intro-prompt {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--sa-text-muted);
          opacity: 0.85;
          margin-top: clamp(1.5rem, 3vh, 2.25rem);
        }

        html[lang="am"] .sa-intro-prompt {
          letter-spacing: 0.02em;
        }

        .sa-intro-prompt svg {
          width: 14px;
          height: 14px;
          animation: sa-bounce 2.2s infinite ease-in-out;
        }

        @keyframes sa-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(4px); }
        }

        /* Stacking Cards Stage */
        .sa-cards-wrap {
          position: relative;
          width: 100%;
        }

        .sa-card {
          position: relative;
          height: 100vh;
          height: 100svh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: clamp(5.25rem, 9vh, 6rem) clamp(1.25rem, 4vw, 3rem) clamp(1.75rem, 4vh, 2.75rem);
          overflow: hidden;
        }

        .sa-card-inner {
          position: relative;
          width: 100%;
          max-width: min(92vw, 1280px);
          height: clamp(460px, 76svh, 710px);
          border-radius: var(--sa-radius);
          overflow: hidden;
          background-color: var(--sa-card-bg);
          box-shadow: var(--sa-shadow);
          transform-origin: center top;
        }

        .sa-card-img-wrap {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background-color: #162447;
        }

        .sa-card-img-motion {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .sa-card-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(17, 29, 58, 0.45) 0%,
            rgba(17, 29, 58, 0.16) 34%,
            rgba(17, 29, 58, 0.72) 68%,
            rgba(17, 29, 58, 0.94) 100%
          );
          pointer-events: none;
          z-index: 1;
        }

        /* GPU-composited darken veil for previous cards in stack (replaces expensive CSS filter repaints) */
        .sa-card-dim {
          position: absolute;
          inset: 0;
          background-color: #0d1731;
          opacity: 0;
          pointer-events: none;
          z-index: 4;
        }

        .sa-card-header {
          position: absolute;
          top: clamp(1.25rem, 3.2vh, 2.25rem);
          left: clamp(1.25rem, 3.5vw, 2.75rem);
          right: clamp(1.25rem, 3.5vw, 2.75rem);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          z-index: 2;
        }

        .sa-card-eyebrow {
          font-size: clamp(0.72rem, 0.85vw, 0.82rem);
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--sa-accent);
        }

        .sa-card-number {
          font-size: clamp(0.75rem, 0.85vw, 0.85rem);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          letter-spacing: 0.14em;
          color: rgba(232, 231, 238, 0.82);
        }

        .sa-card-content {
          position: absolute;
          bottom: clamp(1.5rem, 4.5vh, 3rem);
          left: clamp(1.25rem, 3.5vw, 2.75rem);
          right: clamp(1.25rem, 3.5vw, 2.75rem);
          max-width: min(92%, 680px);
          z-index: 2;
        }

        .sa-card-title {
          font-family: var(--sa-font-heading);
          font-size: clamp(1.6rem, 3vw, 2.65rem);
          font-weight: 400;
          line-height: 1.18;
          color: var(--sa-text);
          margin: 0 0 clamp(0.65rem, 1.5vh, 1rem) 0;
          text-wrap: balance;
        }

        html[lang="am"] .sa-card-title {
          font-size: clamp(1.45rem, 2.6vw, 2.35rem);
          line-height: 1.3;
        }

        .sa-card-text {
          font-size: clamp(0.92rem, 1.05vw, 1.05rem);
          line-height: 1.68;
          color: var(--sa-text-muted);
          margin: 0;
          text-wrap: pretty;
        }

        html[lang="am"] .sa-card-text {
          line-height: 1.78;
        }

        /* Progress Indicator (Fixed right edge only while scrolling inside About cards) */
        .sa-progress {
          position: fixed;
          right: clamp(0.75rem, 2vw, 1.75rem);
          top: 50%;
          transform: translateY(-50%);
          z-index: 30;
          display: flex;
          flex-direction: column;
          gap: 10px;
          align-items: center;
          padding: 10px 6px;
          background: rgba(22, 36, 71, 0.78);
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 4px;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }

        .sa-progress.is-visible {
          opacity: 1;
          pointer-events: auto;
        }

        .sa-progress-dot {
          width: 6px;
          height: 6px;
          border-radius: 2px;
          border: none;
          padding: 0;
          background: rgba(255, 255, 255, 0.32);
          cursor: pointer;
          transition: height 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease;
        }

        .sa-progress-dot:hover {
          background: rgba(255, 255, 255, 0.75);
        }

        .sa-progress-dot.is-active {
          height: 22px;
          background: var(--sa-accent);
        }

        /* Compact Outro Transition Curtain into Services Section */
        .sa-outro {
          position: relative;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: clamp(4.5rem, 9vh, 6.5rem) clamp(1.25rem, 4vw, 3rem);
          background: linear-gradient(180deg, #1d2f57 0%, #162447 100%);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 20;
        }

        .sa-outro-content {
          max-width: min(92vw, 760px);
          margin: 0 auto;
        }

        .sa-outro-eyebrow {
          display: block;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--sa-accent);
          margin-bottom: 0.85rem;
        }

        .sa-outro-heading {
          font-family: var(--sa-font-heading);
          font-size: clamp(1.9rem, 3.8vw, 3.1rem);
          font-weight: 400;
          line-height: 1.18;
          color: var(--sa-text);
          margin: 0 0 2rem 0;
          text-wrap: balance;
        }

        html[lang="am"] .sa-outro-heading {
          font-size: clamp(1.7rem, 3.2vw, 2.65rem);
          line-height: 1.3;
        }

        .sa-outro-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          min-height: 48px;
          padding: 0 2rem;
          background: var(--sa-accent);
          color: var(--sa-ink-accent);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }

        html[lang="am"] .sa-outro-btn {
          letter-spacing: 0.03em;
          font-size: 0.8125rem;
        }

        .sa-outro-btn:hover {
          background: var(--sa-accent-hover);
          transform: translateY(-1px);
        }

        /* Mobile Lite Layout: No GSAP pinning, lightweight reveal, generous breathing room */
        .sa-section.sa-lite .sa-intro {
          min-height: auto;
          padding: 4.5rem 1.25rem 2.25rem;
        }

        .sa-section.sa-lite .sa-cards-wrap {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          padding: 0.5rem 1rem 1.5rem;
        }

        .sa-section.sa-lite .sa-card {
          height: auto;
          min-height: 0;
          padding: 0;
          overflow: visible;
          opacity: 0.96;
          transform: translateY(10px);
          transition: opacity 0.45s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .sa-section.sa-lite .sa-card.is-revealed {
          opacity: 1;
          transform: none;
        }

        .sa-section.sa-lite .sa-card-inner {
          max-width: 100%;
          height: clamp(410px, 64svh, 520px);
          border-radius: 6px;
        }

        .sa-section.sa-lite .sa-card-content {
          max-width: 100%;
          bottom: 1.35rem;
          left: 1.25rem;
          right: 1.25rem;
        }

        .sa-section.sa-lite .sa-card-header {
          top: 1.15rem;
          left: 1.25rem;
          right: 1.25rem;
        }

        @media (max-width: 640px) {
          .sa-progress {
            display: none;
          }
        }

        /* Accessibility: Reduced Motion renders full static document flow with everything immediately visible */
        @media (prefers-reduced-motion: reduce) {
          .sa-section.sa-lite .sa-card,
          .sa-card {
            position: relative !important;
            height: auto !important;
            min-height: 0 !important;
            padding: 0 !important;
            margin-bottom: 1.5rem !important;
            transform: none !important;
            opacity: 1 !important;
            transition: none !important;
          }

          .sa-card-inner,
          .sa-card-img-motion,
          .sa-card-content,
          .sa-intro-content,
          .sa-outro-content {
            transform: none !important;
            opacity: 1 !important;
          }

          .sa-intro-prompt svg {
            animation: none !important;
          }

          .sa-progress {
            display: none !important;
          }
        }
      `}</style>

      {/* 1. Editorial Intro Lead-In */}
      <div ref={introRef} className="sa-intro">
        <div ref={introHeadingRef} className="sa-intro-content">
          <span className="sa-intro-eyebrow">
            {ABOUT_STACK_CONTENT.intro.eyebrow[locale]}
          </span>
          <h2 className="sa-intro-heading">
            {ABOUT_STACK_CONTENT.intro.heading[locale]}
          </h2>
          <div className="sa-intro-prompt" aria-hidden="true">
            <span>{ABOUT_STACK_CONTENT.intro.scrollPrompt[locale]}</span>
            <ArrowDown strokeWidth={1.8} />
          </div>
        </div>
      </div>

      {/* 2. Four-Card Stacking Architectural Narrative */}
      <div ref={cardsWrapRef} className="sa-cards-wrap">
        {cards.map((card, idx) => {
          const cardNumber = `${String(idx + 1).padStart(2, '0')} / ${String(totalCards).padStart(2, '0')}`;
          const imageFailed = Boolean(failedImages[card.id]);

          return (
            <div
              key={card.id}
              ref={(el) => {
                cardElementsRef.current[idx] = el;
              }}
              className="sa-card"
              style={{ zIndex: idx + 1 }}
              data-card-index={idx}
            >
              <div
                ref={(el) => {
                  cardInnerRef.current[idx] = el;
                }}
                className="sa-card-inner"
              >
                {/* Background Optimized Real Estate Image */}
                <div className="sa-card-img-wrap">
                  <div
                    ref={(el) => {
                      cardImgMotionRef.current[idx] = el;
                    }}
                    className="sa-card-img-motion"
                  >
                    {imageFailed ? (
                      <div
                        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#294477] via-[#1d2f57] to-[#162447] text-white/85 px-6 text-center"
                        role="img"
                        aria-label={card.alt[locale]}
                      >
                        <Building2
                          className="w-10 h-10 text-[#b9acd8]/75 mb-3"
                          strokeWidth={1.3}
                        />
                        <span className="font-serif-display text-lg">
                          {card.eyebrow[locale]}
                        </span>
                      </div>
                    ) : (
                      <Image
                        src={card.image}
                        alt={card.alt[locale]}
                        fill
                        sizes="(max-width: 768px) 95vw, 1280px"
                        loading="lazy"
                        fetchPriority={idx === 0 ? 'auto' : 'low'}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onLoad={scheduleRefresh}
                        onError={() => {
                          setFailedImages((prev) =>
                            prev[card.id] ? prev : { ...prev, [card.id]: true }
                          );
                          scheduleRefresh();
                        }}
                        className="object-cover object-center"
                      />
                    )}
                  </div>
                  <div className="sa-card-scrim" aria-hidden="true" />
                </div>

                {/* Card Top Meta */}
                <div className="sa-card-header">
                  <span className="sa-card-eyebrow">{card.eyebrow[locale]}</span>
                  <span className="sa-card-number">{cardNumber}</span>
                </div>

                {/* Card Narrative Copy */}
                <div
                  ref={(el) => {
                    cardContentRef.current[idx] = el;
                  }}
                  className="sa-card-content"
                >
                  <h3 className="sa-card-title">{card.title[locale]}</h3>
                  <p className="sa-card-text">{card.text[locale]}</p>
                </div>

                {/* GPU-only Dim Overlay */}
                <div
                  ref={(el) => {
                    cardDimRef.current[idx] = el;
                  }}
                  className="sa-card-dim"
                  aria-hidden="true"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Scoped Progress Indicator */}
      <nav
        className={`sa-progress ${isProgressVisible ? 'is-visible' : ''}`}
        aria-label={ABOUT_STACK_CONTENT.a11y.progressAria[locale]}
      >
        {cards.map((card, dotIdx) => (
          <button
            key={card.id}
            type="button"
            className={`sa-progress-dot ${activeCardIndex === dotIdx ? 'is-active' : ''}`}
            aria-label={`${ABOUT_STACK_CONTENT.a11y.jumpPrefix[locale]} ${dotIdx + 1} ${ABOUT_STACK_CONTENT.a11y.cardConnector[locale]} ${totalCards}`}
            aria-current={activeCardIndex === dotIdx ? 'step' : undefined}
            onClick={() => handleDotClick(dotIdx)}
          />
        ))}
      </nav>

      {/* 4. Compact Outro Bridge into Services */}
      <div ref={outroRef} className="sa-outro">
        <div ref={outroContentRef} className="sa-outro-content">
          <span className="sa-outro-eyebrow">
            {ABOUT_STACK_CONTENT.outro.eyebrow[locale]}
          </span>
          <h2 className="sa-outro-heading">
            {ABOUT_STACK_CONTENT.outro.heading[locale]}
          </h2>
          <a
            href={ABOUT_STACK_CONTENT.outro.buttonHref}
            onClick={(e) => {
              if (onContactClick) {
                e.preventDefault();
                onContactClick();
              }
            }}
            className="sa-outro-btn focus-visible:outline-2 focus-visible:outline-white"
          >
            <span>{ABOUT_STACK_CONTENT.outro.buttonLabel[locale]}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
