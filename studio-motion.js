/**
 * GREENWOOD SITE CO. — APPLE-CALIBER SCROLL CHOREOGRAPHY & TACTILE MOTION
 * =======================================================================
 * Progressive-enhancement motion layer (zero build step, GPU-composited).
 * - Frosted sticky header sync (works with or without GSAP).
 * - Coordinated initialization of GreenwoodStickmanStory (5-act draftsman).
 * - Calm above-the-fold-safe reveals on proof, pricing, and preview cards.
 */

(function () {
  /* 1. Frosted Translucent Sticky Header (Works with or without GSAP) */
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

  /* 3. Initialize 5-Act Articulated Draftsman Story Engine */
  if (
    window.GreenwoodStickmanStory &&
    typeof window.GreenwoodStickmanStory.init === "function"
  ) {
    window.GreenwoodStickmanStory.init();
  }

  /* 4. Calm Supporting Scroll Reveals */
  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 1024px)",
      isCompact: "(max-width: 1023px)",
      reduceMotion: "(prefers-reduced-motion: reduce)"
    },
    (context) => {
      const { reduceMotion } = context.conditions;
      const forceReduced =
        new URLSearchParams(window.location.search).get("motion") === "reduce";
      if (reduceMotion || forceReduced) {
        return;
      }

      const setupCalmBatchReveal = (selector, staggerSec) => {
        const allItems = gsap.utils.toArray(selector);
        const foldCutoff = window.innerHeight * 0.92;
        const belowFold = allItems.filter(
          (el) => el.getBoundingClientRect().top > foldCutoff
        );
        if (!belowFold.length) return;

        gsap.set(belowFold, { opacity: 0, y: 18 });

        ScrollTrigger.batch(belowFold, {
          start: "top 96%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: staggerSec || 0.08,
              ease: "power3.out",
              overwrite: true,
              clearProps: "transform"
            });
          }
        });
      };

      setupCalmBatchReveal("#proof-grid .proof-card", 0.08);
      setupCalmBatchReveal("#pricing-grid .pricing-card", 0.08);
      setupCalmBatchReveal("#preview .preview-card", 0);

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }
    }
  );
})();
