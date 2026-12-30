import { useEffect } from "react";

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    if (!description) return;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
  }, [title, description]);
}

export function useSiteEffects(pathname) {
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const header = document.querySelector(".site-header");
    const progressBar = document.querySelector(".scroll-progress__bar");
    const hero = document.querySelector(".hero");
    const heroInner = document.querySelector(".hero-inner");
    const heroOrbs = document.querySelector(".hero-orbs");

    let ticking = false;
    const updateOnScroll = () => {
      const scrollY = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", scrollY > 10);

      if (progressBar) {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct =
          maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
        progressBar.style.transform = `scaleX(${pct})`;
      }

      if (!prefersReduced && hero) {
        const heroH = hero.offsetHeight || 540;
        if (scrollY <= heroH * 1.2) {
          if (heroInner) {
            heroInner.style.transform = `translate3d(0, ${(scrollY * 0.14).toFixed(1)}px, 0)`;
            const fade = Math.max(0.25, 1 - scrollY / (heroH * 1.05));
            heroInner.style.opacity = fade.toFixed(3);
          }
          if (heroOrbs) {
            heroOrbs.style.transform = `translate3d(0, ${(scrollY * 0.24).toFixed(1)}px, 0)`;
          }
        }
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    };

    if (heroInner) {
      heroInner.style.transform = "";
      heroInner.style.opacity = "";
    }
    if (heroOrbs) heroOrbs.style.transform = "";

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Scroll-triggered staggered reveals
    const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
    let observer = null;
    let sweepPassed = null;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealGroupDelays = new WeakMap();
      const markVisible = (el) => {
        if (el.classList.contains("is-visible")) return;
        const staggerParent = el.closest("[data-stagger]");
        if (staggerParent && !el.style.getPropertyValue("--reveal-delay")) {
          const count = revealGroupDelays.get(staggerParent) || 0;
          el.style.setProperty(
            "--reveal-delay",
            `${Math.min(count * 65, 260)}ms`
          );
          revealGroupDelays.set(staggerParent, count + 1);
        }
        el.classList.add("is-visible");
      };

      observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            markVisible(entry.target);
            obs.unobserve(entry.target);
          });
        },
        {
          threshold: 0.02,
          rootMargin: "0px 0px 40px 0px",
        }
      );

      revealEls.forEach((el) => observer.observe(el));

      sweepPassed = () => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        revealEls.forEach((el) => {
          if (el.classList.contains("is-visible")) return;
          const rect = el.getBoundingClientRect();
          if (rect.top < vh + 40) {
            markVisible(el);
            observer.unobserve(el);
          }
        });
      };

      window.addEventListener("scroll", sweepPassed, { passive: true });
      sweepPassed();
    }

    // Cursor-tracking spotlight on cards (desktop fine pointer only)
    const canHover =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const spotlightCleanups = [];

    if (canHover && !prefersReduced) {
      document.querySelectorAll(".spotlight").forEach((card) => {
        const onMove = (e) => {
          const rect = card.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty("--mx", `${x.toFixed(1)}%`);
          card.style.setProperty("--my", `${y.toFixed(1)}%`);
        };
        card.addEventListener("pointermove", onMove);
        spotlightCleanups.push(() =>
          card.removeEventListener("pointermove", onMove)
        );
      });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (sweepPassed) window.removeEventListener("scroll", sweepPassed);
      if (observer) observer.disconnect();
      spotlightCleanups.forEach((fn) => fn());
    };
  }, [pathname]);
}
