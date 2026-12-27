/**
 * GREENWOOD SITE CO. — APPLE-CALIBER SCROLL CHOREOGRAPHY & TACTILE MOTION
 * =======================================================================
 * Progressive-enhancement motion layer (zero build step, GPU-composited).
 * - Gated on GSAP + ScrollTrigger availability and prefers-reduced-motion.
 * - ScrollTriggers registered strictly in top-to-bottom document order.
 * - Wrapped in gsap.matchMedia() so desktop gets editorial pinning while
 *   mobile thumb scrolling never scroll-traps a visitor.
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
      const demoSection = document.getElementById("demo");

      if (reduceMotion || forceReduced) {
        rootEl.classList.remove("js-motion");
        if (demoSection) demoSection.classList.remove("is-dark-stage");
        return;
      }

      rootEl.classList.add("js-motion");

      /* Helper: stagger-reveal elements starting below the initial viewport fold
         so above-the-fold elements never flash and nothing gets stuck at opacity 0 */
      const setupCalmBatchReveal = (selector, staggerSec) => {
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
              stagger: staggerSec || 0.08,
              ease: "power3.out",
              overwrite: true,
              clearProps: "transform"
            });
          }
        });
      };

      /* ---------------------------------------------------------------------
       * A. HERO SCROLL-SCRUBBED DEPTH (Top of Page)
       * --------------------------------------------------------------------- */
      const heroSection = document.getElementById("top");
      const heroInner = document.querySelector(".hero-inner");
      if (heroSection && heroInner) {
        gsap.to(heroInner, {
          y: isDesktop ? -26 : -12,
          opacity: 0.36,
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
       * B. LIVE SAMPLE SHOWCASE — FOREST-EMERALD DARK STAGE MORPH (#demo)
       *    Coordinated surface + foreground token morph guarantees WCAG AAA
       *    contrast at every resting scroll position (#0D2018), then returns
       *    to warm Ivory Paper (#F7F6F1) before the pricing section.
       * --------------------------------------------------------------------- */
      if (demoSection) {
        ScrollTrigger.create({
          trigger: demoSection,
          start: "top 68%",
          end: "bottom 26%",
          onToggle: (self) => {
            demoSection.classList.toggle("is-dark-stage", self.isActive);
          }
        });

        const demoCols = gsap.utils.toArray("#demo .demo-layout > div");
        const belowDemoCols = demoCols.filter(
          (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92
        );
        if (belowDemoCols.length) {
          gsap.set(belowDemoCols, { opacity: 0, y: 18 });
          ScrollTrigger.create({
            trigger: demoSection,
            start: "top 85%",
            once: true,
            onEnter: () => {
              gsap.to(belowDemoCols, {
                opacity: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform"
              });
            }
          });
        }
      }

      /* ---------------------------------------------------------------------
       * C. HOW IT WORKS (#how-it-works)
       *    - Desktop (>= 900px): Pinned Fraunces typographic stage (01->02->03)
       *    - Mobile (< 900px): Effortless non-trapping scroll reveals
       * --------------------------------------------------------------------- */
      const processLayout = document.getElementById("process-layout");
      const pinCol = document.getElementById("process-pin-col");
      const stageNumEl = document.getElementById("process-stage-num");
      const stageTakeawayEl = document.getElementById("process-stage-takeaway");
      const stepItems = gsap.utils.toArray("#steps-grid .step-item");

      if (isDesktop && processLayout && pinCol && stepItems.length >= 2) {
        let activeIdx = 0;

        const activateStep = (idx) => {
          if (idx === activeIdx || !stepItems[idx]) return;
          activeIdx = idx;

          stepItems.forEach((el, i) => {
            el.classList.toggle("is-active", i === idx);
          });

          const nextNum = stepItems[idx].dataset.stageNum || `0${idx + 1}`;
          const nextTakeaway = stepItems[idx].dataset.takeaway || "";

          if (stageNumEl && stageTakeawayEl) {
            gsap.killTweensOf([stageNumEl, stageTakeawayEl]);
            gsap.fromTo(
              [stageNumEl, stageTakeawayEl],
              { opacity: 0.25, y: 8 },
              {
                opacity: 1,
                y: 0,
                duration: 0.36,
                stagger: 0.04,
                ease: "power3.out",
                clearProps: "transform"
              }
            );
            stageNumEl.textContent = nextNum;
            stageTakeawayEl.textContent = nextTakeaway;
          }
        };

        ScrollTrigger.create({
          trigger: processLayout,
          start: "top 108px",
          end: () =>
            "+=" + Math.max(1, processLayout.offsetHeight - pinCol.offsetHeight),
          pin: pinCol,
          pinSpacing: false,
          invalidateOnRefresh: true
        });

        stepItems.forEach((stepEl, idx) => {
          ScrollTrigger.create({
            trigger: stepEl,
            start: "top 46%",
            end: "bottom 46%",
            onEnter: () => activateStep(idx),
            onEnterBack: () => activateStep(idx)
          });
        });
      } else {
        setupCalmBatchReveal("#steps-grid .step-item", 0.08);
      }

      /* ---------------------------------------------------------------------
       * D. PRICING & PREVIEW FORM CALM STAGGERED REVEALS
       * --------------------------------------------------------------------- */
      setupCalmBatchReveal("#pricing-grid .pricing-card", 0.08);
      setupCalmBatchReveal("#preview .preview-wrap", 0);

      /* Recalculate trigger offsets after web fonts finish rendering */
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }

      return () => {
        rootEl.classList.remove("js-motion");
        if (demoSection) demoSection.classList.remove("is-dark-stage");
      };
    }
  );
})();
