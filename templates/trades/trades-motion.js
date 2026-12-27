/**
 * UPSTATE SC WEB STUDIO — TRADES TEMPLATE TACTILE & SCROLL MOTION
 * ===============================================================
 * Progressive-enhancement motion layer (zero build step, GPU-composited).
 * - Gated on GSAP + ScrollTrigger availability and prefers-reduced-motion.
 * - ScrollTriggers registered strictly in top-to-bottom document order.
 * - Zero pinning on mobile or desktop so callers never hit scroll traps.
 */

(function () {
  /* 1. Frosted Translucent Sticky Top Bar on Scroll */
  const header = document.querySelector(".site-header");
  if (header) {
    const syncHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 16);
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  /* 2. Progressive-Enhancement Guard */
  if (!window.gsap || !window.ScrollTrigger) return;

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 900px)",
      isMobile: "(max-width: 899px)",
      reduceMotion: "(prefers-reduced-motion: reduce)"
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions;
      const forceReduced =
        new URLSearchParams(window.location.search).get("motion") === "reduce";
      const rootEl = document.documentElement;

      if (reduceMotion || forceReduced) {
        rootEl.classList.remove("js-motion");
        return;
      }

      rootEl.classList.add("js-motion");

      /* Helper: stagger-reveal only elements starting below the initial viewport
         fold so above-the-fold items never flash and zero items stick at opacity 0 */
      const setupBatchReveal = (selector, staggerSec) => {
        const allItems = gsap.utils.toArray(selector);
        const foldCutoff = window.innerHeight * 0.92;
        const belowFold = allItems.filter(
          (el) => el.getBoundingClientRect().top > foldCutoff
        );
        if (!belowFold.length) return;

        gsap.set(belowFold, { opacity: 0, y: 18 });

        ScrollTrigger.batch(belowFold, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.62,
              stagger: staggerSec || 0.07,
              ease: "power3.out",
              overwrite: true,
              clearProps: "transform"
            });
          }
        });
      };

      /* ---------------------------------------------------------------------
       * A. HERO GENTLE SCROLL-SCRUBBED PARALLAX
       * --------------------------------------------------------------------- */
      const heroSection = document.getElementById("top");
      const heroInner = document.querySelector(".hero-inner");
      if (heroSection && heroInner) {
        gsap.to(heroInner, {
          y: isDesktop ? -22 : -10,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      }

      /* ---------------------------------------------------------------------
       * B. 6 CORE SERVICES — SMOOTH SCROLLTRIGGER.BATCH() REVEAL
       * --------------------------------------------------------------------- */
      setupBatchReveal("#services-grid .service-item", 0.07);

      /* ---------------------------------------------------------------------
       * C. 3 RECENT WORK FRAMES — APPLE-STYLE SCALE(1.05) -> SCALE(1) SETTLE
       * --------------------------------------------------------------------- */
      const workFrames = gsap.utils.toArray("#work-grid .work-photo");
      workFrames.forEach((frameEl) => {
        const innerEl = frameEl.querySelector(".work-photo-inner");
        if (!innerEl) return;

        gsap.fromTo(
          innerEl,
          { scale: 1.05 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: frameEl,
              start: "top 92%",
              end: "top 30%",
              scrub: 0.4
            }
          }
        );
      });

      setupBatchReveal("#work-grid .work-caption", 0.08);

      /* ---------------------------------------------------------------------
       * D. TOWNS WE SERVE, 3 NEIGHBOR QUOTES & 3-FIELD QUOTE SECTION
       * --------------------------------------------------------------------- */
      setupBatchReveal("#towns-list li", 0.04);
      setupBatchReveal("#reviews-grid .review-item", 0.08);
      setupBatchReveal("#quote .quote-wrap", 0);

      /* Recalculate trigger positions once Bitter + Source Sans 3 finish loading */
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }

      return () => {
        rootEl.classList.remove("js-motion");
      };
    }
  );
})();
