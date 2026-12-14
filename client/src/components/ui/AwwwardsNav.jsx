import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';

const COLLAPSED_HEIGHT = 60;
const EXPANDED_HEIGHT = 370;

export default function AwwwardsNav({
  items = [],
  columns = [],
  activeSection = '',
  moreLabel = 'More',
  onLinkClick,
  onOpenChange,
  className = '',
}) {
  const navRef = useRef(null);
  const navTopRef = useRef(null);
  const navItemsRef = useRef(null);
  const navHomeRef = useRef(null);
  const sliderRef = useRef(null);
  const itemRefs = useRef({});
  const prevSectionRef = useRef('');
  const containerWidthRef = useRef(0);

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

      if (immediate || prefersReducedMotion) {
        gsap.set(slider, { x, width, opacity: 1, scale: 1 });
        prevSectionRef.current = activeSection;
        return;
      }

      if (prevSectionRef.current === activeSection) {
        return;
      }

      const wasEmpty = !prevSectionRef.current;
      prevSectionRef.current = activeSection;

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
              <a
                key={item.label}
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
              </a>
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
}
