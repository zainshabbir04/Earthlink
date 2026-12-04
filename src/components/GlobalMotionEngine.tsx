"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function GlobalMotionEngine() {
  const pathname = usePathname();
  const [scrollProgress, setScrollProgress] = useState(0);

  // Live Optical Scroll Progress Bar
  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Site-Wide Staggered Scroll-Reveal & Hero Entrance Engine
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const mainEl = document.querySelector("main");
    if (!mainEl) return;

    // Trigger subtle page entrance on route change
    mainEl.classList.remove("site-page-enter");
    void mainEl.offsetWidth;
    mainEl.classList.add("site-page-enter");

    const sections = Array.from(mainEl.querySelectorAll("section"));

    // 1. Hero section (first section): staggered immediate cascade + subtle background drift
    const heroSection = sections[0];
    if (heroSection) {
      const heroBgImg = heroSection.querySelector<HTMLImageElement>(
        "img.object-cover"
      );
      if (heroBgImg && !heroBgImg.classList.contains("hero-ken-burns")) {
        heroBgImg.classList.add("hero-ken-burns");
      }

      const heroItems = heroSection.querySelectorAll<HTMLElement>(
        "h1, .inline-flex, p, a"
      );
      let heroStep = 0;
      heroItems.forEach((el) => {
        if (el.closest("header")) return;
        if (el.dataset.heroAnimated) return;
        el.dataset.heroAnimated = "1";
        el.style.animationDelay = `${Math.min(heroStep * 90, 360)}ms`;
        el.classList.add("hero-cascade-in");
        heroStep += 1;
      });
    }

    // 2. Scroll-triggered reveals for all subsequent sections, cards, and footer
    const revealTargets: HTMLElement[] = [];

    sections.slice(1).forEach((sec) => {
      // Skip sections that manage their own opacity transitions on articles
      const headers = sec.querySelectorAll<HTMLElement>(
        ":scope > div > div:first-child, :scope > div > h2"
      );
      headers.forEach((h) => {
        if (!h.classList.contains("sr-visible") && !h.closest(".animate-marquee")) {
          revealTargets.push(h);
        }
      });

      // Stagger grid cards & comparison rows inside each section
      const grids = sec.querySelectorAll<HTMLElement>(
        ".grid, .space-y-3\\.5, .space-y-6"
      );
      grids.forEach((grid) => {
        if (grid.closest(".animate-marquee") || grid.closest("#inquiry-form"))
          return;
        const children = Array.from(grid.children) as HTMLElement[];
        if (children.length < 2 || children.length > 16) return;
        children.forEach((child, idx) => {
          // Skip elements that already use custom IntersectionObserver opacity
          if (
            child.tagName === "ARTICLE" &&
            child.className.includes("translate-y-10")
          )
            return;
          if (child.classList.contains("sr-visible")) return;
          child.style.setProperty("--sr-delay", `${(idx % 6) * 80}ms`);
          revealTargets.push(child);
        });
      });

      // Reveal standalone showcase cards (like Optical Grid video, CTA banner, Map card)
      const standaloneCards = sec.querySelectorAll<HTMLElement>(
        ".bg-hubex-banner, video, iframe"
      );
      standaloneCards.forEach((el) => {
        const container =
          el.closest<HTMLElement>(".rounded-3xl, .rounded-\\[28px\\], .rounded-\\[30px\\]") ||
          el;
        if (
          container &&
          !container.classList.contains("sr-visible") &&
          !revealTargets.includes(container)
        ) {
          revealTargets.push(container);
        }
      });
    });

    // Persistent Footer in root layout must always remain visible across route transitions
    const footerCard = document.querySelector<HTMLElement>(
      "footer > div.relative.z-10"
    );
    if (footerCard) {
      footerCard.classList.remove("sr-ready");
      footerCard.classList.add("sr-visible");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sr-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );

    const revealInView = () => {
      revealTargets.forEach((el) => {
        if (el.classList.contains("sr-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 60 && rect.bottom > -60) {
          el.classList.add("sr-visible");
          observer.unobserve(el);
        }
      });
    };

    revealTargets.forEach((el) => {
      el.classList.add("sr-ready");
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.98) {
        requestAnimationFrame(() => el.classList.add("sr-visible"));
      } else {
        observer.observe(el);
      }
    });

    window.addEventListener("scroll", revealInView, { passive: true });
    window.addEventListener("resize", revealInView, { passive: true });

    // Safety fallback so nothing can ever remain hidden
    const safetyTimer = window.setTimeout(revealInView, 600);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealInView);
      window.removeEventListener("resize", revealInView);
      window.clearTimeout(safetyTimer);
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 h-[3px] z-[80] bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#008FFF] via-[#38BDF8] to-[#06B6D4] shadow-[0_0_12px_rgba(56,189,248,0.85)] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
}
