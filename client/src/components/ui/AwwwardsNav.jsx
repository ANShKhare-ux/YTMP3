import React, { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import LiquidButton from '../LiquidButton';
import { applyBackdropGlass, applyGlass, removeBackdropGlass, removeGlass } from '../../utils/liquidGlass';

const COLLAPSED_HEIGHT = 60;
const EXPANDED_HEIGHT = 370;

const AwwwardsNav = forwardRef(function AwwwardsNav(
  {
    items = [],
    columns = [],
    activeSection = '',
    moreLabel = 'More',
    onLinkClick,
    onOpenChange,
    className = '',
  },
  forwardedRef
) {
  const navRef = useRef(null);
  const navTopRef = useRef(null);
  const navItemsRef = useRef(null);
  const navHomeRef = useRef(null);
  const glassRimRef = useRef(null);
  const sliderRef = useRef(null);
  const itemRefs = useRef({});
  const prevSectionRef = useRef('');
  const containerWidthRef = useRef(0);
  const sliderGlassSizeRef = useRef({ w: 0, h: 0 });
  const rimGlassSizeRef = useRef({ w: 0, h: 0 });
  const isScrollScrubbingRef = useRef(false);
  const sliderVisibleRef = useRef(false);
  const lastClampedProgressRef = useRef(-1);
  const lastSyncTimeRef = useRef(0);
  const settleTimerRef = useRef(0);
  const bounceLockUntilRef = useRef(0);

  useImperativeHandle(forwardedRef, () => ({
    syncScrollProgress(progress) {
      const slider = sliderRef.current;
      if (!slider || items.length === 0) return;

      if (progress < 0) {
        isScrollScrubbingRef.current = false;
        sliderVisibleRef.current = false;
        lastClampedProgressRef.current = -1;
        prevSectionRef.current = '';
        bounceLockUntilRef.current = 0;
        if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
        gsap.to(slider, {
          opacity: 0,
          scaleX: 0.88,
          scaleY: 0.88,
          duration: 0.24,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        return;
      }

      const maxIdx = items.length - 1;
      const clamped = Math.max(0, Math.min(maxIdx, progress));
      const idxA = Math.floor(clamped);
      const idxB = Math.min(maxIdx, idxA + 1);
      const frac = clamped - idxA;

      const secA = items[idxA]?.section;
      const secB = items[idxB]?.section;
      const elA = secA ? itemRefs.current[secA] : null;
      const elB = secB ? itemRefs.current[secB] : elA;
      if (!elA || !elB) return;

      const x = elA.offsetLeft * (1 - frac) + elB.offsetLeft * frac;
      const width = elA.offsetWidth * (1 - frac) + elB.offsetWidth * frac;
      const height = elA.offsetHeight || 44;

      // Initialize the slider's Liquid Glass lens once per height (never swap SVGs mid-scroll)
      if (sliderGlassSizeRef.current.w === 0 || sliderGlassSizeRef.current.h !== Math.round(height)) {
        sliderGlassSizeRef.current = { w: Math.round(width), h: Math.round(height) };
        applyGlass(slider, {
          lensW: Math.round(width),
          lensH: Math.round(height),
          borderRadius: 14,
          scale: 10,
          curvature: 16,
          chroma: 1.6,
        });
      }

      isScrollScrubbingRef.current = true;
      const nearestSec = items[Math.round(clamped)]?.section || '';
      if (nearestSec) prevSectionRef.current = nearestSec;

      const prevProgress = lastClampedProgressRef.current;
      lastClampedProgressRef.current = clamped;

      const now = performance.now();
      const dt = lastSyncTimeRef.current > 0 ? Math.max(8, now - lastSyncTimeRef.current) : 16;
      lastSyncTimeRef.current = now;
      const deltaProg = prevProgress >= 0 ? Math.abs(clamped - prevProgress) : 0;
      const speed = deltaProg / (dt / 16);

      if (settleTimerRef.current) {
        window.clearTimeout(settleTimerRef.current);
      }

      // Soft entrance when scrolling into the first/last section from outside
      if (!sliderVisibleRef.current) {
        sliderVisibleRef.current = true;
        bounceLockUntilRef.current = now + 450;
        gsap.fromTo(
          slider,
          { x, width, opacity: 0, scaleX: 0.94, scaleY: 0.94 },
          {
            x,
            width,
            opacity: 1,
            scaleX: 1,
            scaleY: 1,
            duration: 0.45,
            ease: 'back.out(0.85)',
            overwrite: 'auto',
          }
        );
        return;
      }

      // Gentle wall-collision cushion when hitting the beginning (Platforms) or end (FAQ)
      const hitStart = clamped === 0 && prevProgress > 0;
      const hitEnd = clamped === maxIdx && prevProgress >= 0 && prevProgress < maxIdx;
      if (hitStart || hitEnd) {
        bounceLockUntilRef.current = now + 520;
        const wallNudge = hitStart ? -4 : 4;
        gsap.fromTo(
          slider,
          { x: x + wallNudge, width, opacity: 1, scaleX: 0.96, scaleY: 1.03 },
          {
            x,
            width,
            opacity: 1,
            scaleX: 1,
            scaleY: 1,
            duration: 0.52,
            ease: 'back.out(1.15)',
            overwrite: 'auto',
          }
        );
        return;
      }

      // Keep collision/entrance bounce uninterrupted while clamped at the boundary
      if (now < bounceLockUntilRef.current && (clamped === 0 || clamped === maxIdx)) {
        return;
      }

      // Soft fast-scroll stretch + gentle settle when scrolling stops
      const fastStretch = Math.min(0.06, speed * 0.65);
      if (fastStretch > 0.012) {
        gsap.set(slider, {
          x,
          width,
          opacity: 1,
          scaleX: 1 + fastStretch,
          scaleY: 1 - fastStretch * 0.4,
        });
        settleTimerRef.current = window.setTimeout(() => {
          gsap.to(slider, {
            scaleX: 1,
            scaleY: 1,
            duration: 0.42,
            ease: 'back.out(0.9)',
            overwrite: false,
          });
        }, 70);
      } else {
        gsap.set(slider, {
          x,
          width,
          opacity: 1,
          scaleX: 1,
          scaleY: 1,
        });
      }
    },
  }), [items]);

  const openRef = useRef(false);
  const [showClose, setShowClose] = useState(false);

  const onOpenChangeRef = useRef(onOpenChange);
  useEffect(() => {
    onOpenChangeRef.current = onOpenChange;
  }, [onOpenChange]);

  useEffect(() => {
    const nav = navRef.current;
    const navTop = navTopRef.current;
    const navItems = navItemsRef.current;
    const navHome = navHomeRef.current;
    if (!nav || !navTop || !navItems || !navHome) return;

    gsap.set(nav, { height: COLLAPSED_HEIGHT });
    gsap.set(navTop, { opacity: 0, scale: 0.9, display: 'none' });
    gsap.set(navItems, { opacity: 1, display: 'flex' });
    gsap.set(navHome, { flexGrow: 0 });

    return () => {
      gsap.killTweensOf([nav, navTop, navItems, navHome, sliderRef.current]);
      if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
      removeBackdropGlass(nav);
      removeGlass(glassRimRef.current);
      removeGlass(sliderRef.current);
    };
  }, []);

  // Apply real lens refraction to the navbar backdrop + specular rim (regenerated only on shape change)
  useEffect(() => {
    const nav = navRef.current;
    const rim = glassRimRef.current;
    if (!nav || !rim) return;

    const syncRimGlass = () => {
      const w = Math.round(nav.clientWidth);
      const h = Math.round(nav.clientHeight);
      if (w <= 0 || h <= 0) return;
      if (rimGlassSizeRef.current.w === w && rimGlassSizeRef.current.h === h) return;
      rimGlassSizeRef.current = { w, h };

      const mapW = Math.min(w, 340);
      const mapH = Math.min(h, 180);
      applyBackdropGlass(nav, {
        lensW: mapW,
        lensH: mapH,
        borderRadius: 22,
        scale: 28,
        curvature: 26,
        chroma: 2.8,
      });
      applyGlass(rim, {
        lensW: mapW,
        lensH: mapH,
        borderRadius: 22,
        scale: 12,
        curvature: 24,
        chroma: 2.0,
      });
    };

    syncRimGlass();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(syncRimGlass);
      ro.observe(nav);
      return () => {
        ro.disconnect();
        removeBackdropGlass(nav);
        removeGlass(rim);
      };
    }
    return () => {
      removeBackdropGlass(nav);
      removeGlass(rim);
    };
  }, []);

  // Slide the shared active pill smoothly across nav items
  useLayoutEffect(() => {
    const slider = sliderRef.current;
    const container = navItemsRef.current;
    if (!slider || !container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateSlider = (immediate = false) => {
      const activeEl = activeSection ? itemRefs.current[activeSection] : null;
      if (!activeEl) {
        prevSectionRef.current = '';
        sliderVisibleRef.current = false;
        gsap.to(slider, {
          opacity: 0,
          scale: 0.92,
          duration: immediate || prefersReducedMotion ? 0 : 0.2,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        return;
      }

      const x = activeEl.offsetLeft;
      const width = activeEl.offsetWidth;
      const height = activeEl.offsetHeight || 44;

      // Regenerate the sliding pill's Liquid Glass map only when its dimensions change
      if (
        sliderGlassSizeRef.current.w !== Math.round(width) ||
        sliderGlassSizeRef.current.h !== Math.round(height)
      ) {
        sliderGlassSizeRef.current = { w: Math.round(width), h: Math.round(height) };
        applyGlass(slider, {
          lensW: Math.round(width),
          lensH: Math.round(height),
          borderRadius: 14,
          scale: 10,
          curvature: 16,
          chroma: 1.6,
        });
      }

      if (immediate || prefersReducedMotion) {
        gsap.set(slider, { x, width, opacity: 1, scale: 1 });
        prevSectionRef.current = activeSection;
        return;
      }

      if (prevSectionRef.current === activeSection || isScrollScrubbingRef.current) {
        isScrollScrubbingRef.current = false;
        return;
      }

      const wasEmpty = !prevSectionRef.current;
      prevSectionRef.current = activeSection;
      sliderVisibleRef.current = true;

      if (wasEmpty) {
        gsap.fromTo(
          slider,
          { x, width, opacity: 0, scale: 0.9 },
          {
            x,
            width,
            opacity: 1,
            scale: 1,
            duration: 0.48,
            ease: 'back.out(0.95)',
            overwrite: 'auto',
          }
        );
      } else {
        gsap.to(slider, {
          x,
          width,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          ease: 'back.out(0.9)',
          overwrite: 'auto',
        });
      }
    };

    updateSlider(false);

    containerWidthRef.current = container.clientWidth;
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => {
        if (container.clientWidth !== containerWidthRef.current) {
          containerWidthRef.current = container.clientWidth;
          updateSlider(true);
        }
      });
      ro.observe(container);
      return () => ro.disconnect();
    }
    const onResize = () => updateSlider(true);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeSection]);

  const closeMenu = () => {
    if (openRef.current) {
      toggle();
    }
  };

  const toggle = () => {
    const nav = navRef.current;
    const navTop = navTopRef.current;
    const navItems = navItemsRef.current;
    const navHome = navHomeRef.current;
    if (!nav || !navTop || !navItems || !navHome) return;

    // Kill active tweens so the gesture is always interruptible mid-flight.
    gsap.killTweensOf([nav, navTop, navItems, navHome]);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const opening = !openRef.current;
    openRef.current = opening;
    setShowClose(opening);
    onOpenChangeRef.current?.(opening);

    if (prefersReducedMotion) {
      if (opening) {
        gsap.set(nav, { height: EXPANDED_HEIGHT });
        gsap.set(navItems, { opacity: 0, display: 'none' });
        gsap.set(navHome, { flexGrow: 1 });
        gsap.set(navTop, { opacity: 1, scale: 1, display: 'block' });
      } else {
        gsap.set(nav, { height: COLLAPSED_HEIGHT });
        gsap.set(navTop, { opacity: 0, scale: 0.96, display: 'none' });
        gsap.set(navHome, { flexGrow: 0 });
        gsap.set(navItems, { opacity: 1, display: 'flex' });
      }
      return;
    }

    if (opening) {
      gsap.to(nav, { height: EXPANDED_HEIGHT, duration: 0.45, ease: 'power3.out' });
      gsap.to(navItems, {
        opacity: 0,
        duration: 0.12,
        ease: 'power2.out',
        onComplete: () => {
          if (openRef.current) gsap.set(navItems, { display: 'none' });
        },
      });
      gsap.to(navHome, {
        flexGrow: 1,
        duration: 0.28,
        ease: 'power3.out',
      });
      gsap.set(navTop, { display: 'block' });
      gsap.to(navTop, {
        opacity: 1,
        scale: 1,
        duration: 0.28,
        delay: 0.14,
        ease: 'power3.out',
      });
    } else {
      gsap.to(navTop, {
        opacity: 0,
        scale: 0.96,
        duration: 0.16,
        ease: 'power2.out',
        onComplete: () => {
          if (!openRef.current) gsap.set(navTop, { display: 'none' });
        },
      });
      gsap.to(nav, { height: COLLAPSED_HEIGHT, duration: 0.42, ease: 'power3.out', delay: 0.06 });
      gsap.to(navHome, {
        flexGrow: 0,
        duration: 0.26,
        ease: 'power3.out',
      });
      gsap.set(navItems, { display: 'flex' });
      gsap.to(navItems, {
        opacity: 1,
        duration: 0.22,
        delay: 0.18,
        ease: 'power2.out',
      });
    }
  };

  const handleNavClick = (e, link) => {
    if (onLinkClick) {
      onLinkClick(e, link);
    }
    if (openRef.current) {
      closeMenu();
    }
  };

  const handlePointerMove = (e) => {
    const nav = navRef.current;
    if (!nav) return;
    const rect = nav.getBoundingClientRect();
    nav.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    nav.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const navElement = (
    <nav
      ref={navRef}
      onPointerMove={handlePointerMove}
      className={`sw-awwwards-nav ${className}`.trim()}
      aria-label="Floating quick navigation"
    >
      {/* Cross-browser Liquid Glass refraction rim & specular highlight layer */}
      <div ref={glassRimRef} className="sw-awwwards-glass-rim" aria-hidden="true" />

      {/* Expanded mega-menu above the bottom pill row */}
      <div ref={navTopRef} className="sw-awwwards-top">
        <div className="sw-awwwards-grid">
          {columns.map((col, ci) => (
            <div
              key={col.title}
              className={`sw-awwwards-col ${ci > 0 ? 'has-divider' : ''}`}
            >
              <div className="sw-awwwards-col-header">
                <span className="sw-awwwards-dot" aria-hidden="true" />
                <p className="sw-awwwards-col-title">{col.title}</p>
              </div>
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="sw-awwwards-col-link"
                  onClick={(e) => handleNavClick(e, link)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Collapsed bottom row: More button + inline navbar items */}
      <div className="sw-awwwards-bottom">
        <div
          ref={navHomeRef}
          role="button"
          tabIndex={0}
          aria-expanded={showClose}
          aria-label={showClose ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={toggle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggle();
            }
          }}
          className={`sw-awwwards-more ${showClose ? 'is-open' : ''}`}
        >
          {showClose ? (
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu size={16} strokeWidth={1.75} aria-hidden="true" />
          )}
          <span>{moreLabel}</span>
        </div>

        <div ref={navItemsRef} className="sw-awwwards-items">
          <span ref={sliderRef} className="sw-awwwards-slider" aria-hidden="true" />
          {items.map((item) => {
            const isActive = Boolean(item.section && activeSection === item.section);
            return (
              <LiquidButton
                key={item.label}
                as="a"
                ref={(el) => {
                  if (item.section) {
                    itemRefs.current[item.section] = el;
                  }
                }}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`sw-awwwards-item-link ${isActive ? 'is-active' : ''}`}
                onClick={(e) => handleNavClick(e, item)}
              >
                <span>{item.label}</span>
              </LiquidButton>
            );
          })}
        </div>
      </div>
    </nav>
  );

  // Portal to document.body so parent route-transition transforms never break position: fixed.
  if (typeof document !== 'undefined') {
    return createPortal(navElement, document.body);
  }
  return navElement;
});

export default AwwwardsNav;
