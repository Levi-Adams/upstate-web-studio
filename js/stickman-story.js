/**
 * GREENWOOD SITE CO. — ARTICULATED DRAFTSMAN STICK-FIGURE STORY ENGINE
 * =====================================================================
 * Zero-build, GPU-composited GSAP Core + ScrollTrigger + MotionPathPlugin
 * 5-act scroll choreography featuring a scaled-up articulated SVG draftsman.
 *
 * - Hierarchical pivot <g> skeleton (ground contact at 0,0) at 148x198 Desktop
 *   / 118x158 Mobile (96x136 static reduced-motion poses) with zero detachment.
 * - Extended CSS position:sticky runways (210–235vh Desktop / 155–170vh Mobile)
 *   paired with position:fixed viewport-space live getBoundingClientRect() sync
 *   for 0.0px drift during pinned dwell windows.
 * - 3-phase choreography per act: 20% Arrive -> 58% Dwell & Perform -> 22% Depart.
 * - Damped cinema GSAP ScrollTrigger scrub (1.65 Desktop / 1.2 Mobile) with
 *   weighty athletic run cadence (~50% calmer stride frequency).
 */

(function () {
  "use strict";

  var DEG_TO_RAD = Math.PI / 180;

  function finite(val, fallback) {
    return typeof val === "number" && Number.isFinite(val) ? val : fallback || 0;
  }

  function clamp(val, min, max) {
    var n = finite(val, min);
    return n < min ? min : n > max ? max : n;
  }

  function lerp(a, b, t) {
    return finite(a, 0) + (finite(b, 0) - finite(a, 0)) * clamp(t, 0, 1);
  }

  function smoothstep(edge0, edge1, x) {
    if (edge1 === edge0) return x >= edge1 ? 1 : 0;
    var t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function easeOutBack(t) {
    var c1 = 1.4;
    var c3 = c1 + 1;
    var x = clamp(t, 0, 1);
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }

  function easeOutCubic(t) {
    var x = clamp(t, 0, 1);
    return 1 - Math.pow(1 - x, 3);
  }

  /**
   * Build the scaled-up hierarchical articulated SVG draftsman rig.
   * ViewBox "-52 -122 104 139" keeps exact 0.748 aspect ratio for 148x198
   * Desktop and 118x158 Mobile, with ground contact anchored at (0, 0).
   */
  function buildRigMarkup() {
    return (
      '<svg class="stickman-svg" viewBox="-52 -122 104 139" width="148" height="198" aria-hidden="true" focusable="false">' +
        '<g id="rig-root">' +
          '<ellipse id="rig-shadow" class="rig-shadow" cx="0" cy="2.5" rx="16" ry="3.6" />' +
          '<g id="rig-speed-lines" class="rig-speed-lines" opacity="0">' +
            '<line x1="-20" y1="-68" x2="-40" y2="-68" />' +
            '<line x1="-17" y1="-57" x2="-46" y2="-57" />' +
            '<line x1="-20" y1="-46" x2="-36" y2="-46" />' +
          '</g>' +
          '<g id="rig-pelvis" transform="translate(0, -44)">' +
            /* Back Leg (Left) */
            '<g id="rig-leg-l">' +
              '<g id="rig-thigh-l">' +
                '<line class="rig-stroke rig-stroke--back" x1="0" y1="0" x2="0" y2="22" />' +
                '<g transform="translate(0, 22)">' +
                  '<g id="rig-shin-l">' +
                    '<line class="rig-stroke rig-stroke--back" x1="0" y1="0" x2="0" y2="22" />' +
                    '<line class="rig-stroke rig-stroke--back" x1="0" y1="22" x2="8.5" y2="22" />' +
                  '</g>' +
                  '<circle class="rig-joint rig-joint--back" cx="0" cy="0" r="1.9" />' +
                '</g>' +
              '</g>' +
            '</g>' +
            /* Front Leg (Right) */
            '<g id="rig-leg-r">' +
              '<g id="rig-thigh-r">' +
                '<line class="rig-stroke" x1="0" y1="0" x2="0" y2="22" />' +
                '<g transform="translate(0, 22)">' +
                  '<g id="rig-shin-r">' +
                    '<line class="rig-stroke" x1="0" y1="0" x2="0" y2="22" />' +
                    '<line class="rig-stroke" x1="0" y1="22" x2="8.5" y2="22" />' +
                  '</g>' +
                  '<circle class="rig-joint" cx="0" cy="0" r="1.9" />' +
                '</g>' +
              '</g>' +
            '</g>' +
            /* Torso + Arms + Head */
            '<g id="rig-torso">' +
              /* Back Arm (Left) */
              '<g transform="translate(0, -28)">' +
                '<g id="rig-arm-l">' +
                  '<g id="rig-upper-l">' +
                    '<line class="rig-stroke rig-stroke--back" x1="0" y1="0" x2="0" y2="17" />' +
                    '<g transform="translate(0, 17)">' +
                      '<g id="rig-forearm-l">' +
                        '<line class="rig-stroke rig-stroke--back" x1="0" y1="0" x2="0" y2="16" />' +
                      '</g>' +
                      '<circle class="rig-joint rig-joint--back" cx="0" cy="0" r="1.8" />' +
                    '</g>' +
                  '</g>' +
                '</g>' +
              '</g>' +
              /* Spine + Emerald Draftsman Belt Detail */
              '<line class="rig-stroke" x1="0" y1="0" x2="0" y2="-31" />' +
              '<line class="rig-accent-stroke" x1="-4.5" y1="-3" x2="4.5" y2="-3" />' +
              /* Head + Architectural Emerald Visor Cap */
              '<g transform="translate(0, -33)">' +
                '<g id="rig-head">' +
                  '<circle class="rig-head-fill rig-stroke" cx="0" cy="-10.5" r="9.6" />' +
                  '<path class="rig-cap-fill" d="M -9.4 -13.4 A 9.6 9.6 0 0 1 9.4 -13.4 L 16.2 -11.6 L -10.2 -11.6 Z" />' +
                  '<circle class="rig-eye" cx="4.0" cy="-10.0" r="1.55" />' +
                '</g>' +
              '</g>' +
              /* Front Arm (Right) + Stylus & Zipline Double-Sheave Trolley */
              '<g transform="translate(0, -28)">' +
                '<g id="rig-arm-r">' +
                  '<g id="rig-upper-r">' +
                    '<line class="rig-stroke" x1="0" y1="0" x2="0" y2="17" />' +
                    '<g transform="translate(0, 17)">' +
                      '<g id="rig-forearm-r">' +
                        '<line class="rig-stroke" x1="0" y1="0" x2="0" y2="16" />' +
                        '<g id="rig-stylus" opacity="0">' +
                          '<line class="rig-accent-stroke" x1="0" y1="16" x2="12" y2="22" />' +
                          '<line class="rig-stroke" x1="12" y1="22" x2="16" y2="24" />' +
                          '<circle class="rig-cap-fill" cx="17.2" cy="24.6" r="1.8" />' +
                        '</g>' +
                        '<g id="rig-trolley" opacity="0">' +
                          '<line class="rig-stroke" x1="-5" y1="16" x2="5" y2="16" />' +
                          '<line class="rig-accent-stroke" x1="0" y1="16" x2="0" y2="25" />' +
                          '<circle class="rig-head-fill rig-accent-stroke" cx="0" cy="28" r="4.8" />' +
                          '<circle class="rig-cap-fill" cx="0" cy="28" r="1.8" />' +
                        '</g>' +
                      '</g>' +
                      '<circle class="rig-joint" cx="0" cy="0" r="1.8" />' +
                    '</g>' +
                  '</g>' +
                '</g>' +
              '</g>' +
            '</g>' +
          '</g>' +
        '</g>' +
      '</svg>'
    );
  }

  /**
   * Build upgraded 96x136 static architectural draftsman SVG for reduced-motion slots.
   */
  function buildStaticPoseSvg(poseName) {
    var poses = {
      hero: {
        torso: 4, head: -3, hipL: -10, kneeL: 6, hipR: 12, kneeR: 8,
        shL: 16, elbL: -18, shR: -28, elbR: -32
      },
      craft: {
        torso: 10, head: 4, hipL: -14, kneeL: 10, hipR: 16, kneeR: 12,
        shL: 24, elbL: -26, shR: -66, elbR: -28
      },
      form: {
        torso: -6, head: -4, hipL: -8, kneeL: 6, hipR: 12, kneeR: 10,
        shL: 22, elbL: -26, shR: -136, elbR: -28
      }
    };
    var p = poses[poseName] || poses.hero;
    return (
      '<svg class="static-draftsman-svg" viewBox="-52 -122 104 139" width="96" height="136" aria-hidden="true" focusable="false">' +
        '<ellipse class="rig-shadow" cx="0" cy="2.5" rx="15" ry="3.4" opacity="0.22" />' +
        '<g transform="translate(0, -44)">' +
          '<g transform="rotate(' + p.hipL + ')">' +
            '<line class="rig-stroke rig-stroke--back" x1="0" y1="0" x2="0" y2="22" />' +
            '<g transform="translate(0, 22) rotate(' + p.kneeL + ')">' +
              '<line class="rig-stroke rig-stroke--back" x1="0" y1="0" x2="0" y2="22" />' +
              '<line class="rig-stroke rig-stroke--back" x1="0" y1="22" x2="8.5" y2="22" />' +
            '</g>' +
            '<circle class="rig-joint rig-joint--back" cx="0" cy="22" r="1.9" />' +
          '</g>' +
          '<g transform="rotate(' + p.hipR + ')">' +
            '<line class="rig-stroke" x1="0" y1="0" x2="0" y2="22" />' +
            '<g transform="translate(0, 22) rotate(' + p.kneeR + ')">' +
              '<line class="rig-stroke" x1="0" y1="0" x2="0" y2="22" />' +
              '<line class="rig-stroke" x1="0" y1="22" x2="8.5" y2="22" />' +
            '</g>' +
            '<circle class="rig-joint" cx="0" cy="22" r="1.9" />' +
          '</g>' +
          '<g transform="rotate(' + p.torso + ')">' +
            '<g transform="translate(0, -28) rotate(' + p.shL + ')">' +
              '<line class="rig-stroke rig-stroke--back" x1="0" y1="0" x2="0" y2="17" />' +
              '<g transform="translate(0, 17) rotate(' + p.elbL + ')">' +
                '<line class="rig-stroke rig-stroke--back" x1="0" y1="0" x2="0" y2="16" />' +
              '</g>' +
              '<circle class="rig-joint rig-joint--back" cx="0" cy="17" r="1.8" />' +
            '</g>' +
            '<line class="rig-stroke" x1="0" y1="0" x2="0" y2="-31" />' +
            '<line class="rig-accent-stroke" x1="-4.5" y1="-3" x2="4.5" y2="-3" />' +
            '<g transform="translate(0, -33) rotate(' + p.head + ')">' +
              '<circle class="rig-head-fill rig-stroke" cx="0" cy="-10.5" r="9.6" />' +
              '<path class="rig-cap-fill" d="M -9.4 -13.4 A 9.6 9.6 0 0 1 9.4 -13.4 L 16.2 -11.6 L -10.2 -11.6 Z" />' +
              '<circle class="rig-eye" cx="4.0" cy="-10.0" r="1.55" />' +
            '</g>' +
            '<g transform="translate(0, -28) rotate(' + p.shR + ')">' +
              '<line class="rig-stroke" x1="0" y1="0" x2="0" y2="17" />' +
              '<g transform="translate(0, 17) rotate(' + p.elbR + ')">' +
                '<line class="rig-stroke" x1="0" y1="0" x2="0" y2="16" />' +
              '</g>' +
              '<circle class="rig-joint" cx="0" cy="17" r="1.8" />' +
            '</g>' +
          '</g>' +
        '</g>' +
      '</svg>'
    );
  }

  /**
   * Evaluate target joint angles for each contextual pose.
   */
  function evaluatePose(pose, phase, speedNorm, timeSec, actionProgress) {
    var amp = lerp(22, 46, speedNorm);
    var lean = lerp(5, 19, speedNorm);

    if (pose === "wave-easter-egg") {
      var wave = Math.sin(timeSec * 14) * 24;
      var hop = Math.abs(Math.sin(timeSec * 7)) * -9;
      return {
        pelvisBob: hop,
        torso: -5 + Math.sin(timeSec * 7) * 3,
        head: -4 + Math.sin(timeSec * 7) * 4,
        hipL: -10,
        kneeL: 12,
        hipR: 12,
        kneeR: 12,
        shL: 18,
        elbL: -22,
        shR: -148 + wave * 0.45,
        elbR: -28 + wave
      };
    }

    if (pose === "kick") {
      /* 3-beat physical shove/kick: wind-up (0-0.3), drive & kick (0.3-0.75), proud inspect (0.75-1.0) */
      var wind = smoothstep(0.0, 0.28, actionProgress) * (1 - smoothstep(0.28, 0.44, actionProgress));
      var strike = Math.sin(smoothstep(0.24, 0.78, actionProgress) * Math.PI);
      var finish = smoothstep(0.76, 0.98, actionProgress);
      return {
        pelvisBob: 3.5 * strike - 1.5 * wind,
        torso: -8 * wind + 22 * strike + 4 * finish,
        head: -6 * strike + 2 * finish,
        hipL: -12 - 14 * strike,
        kneeL: 14 + 16 * strike,
        hipR: 16 * wind - 62 * strike + 10 * finish,
        kneeR: 22 * wind + 8 * strike + 8 * finish,
        shL: 20 + 22 * strike,
        elbL: -26,
        shR: -32 * wind - 86 * strike - 18 * finish,
        elbR: -36 * wind - 10 * strike - 24 * finish
      };
    }

    if (pose === "build") {
      /* Sweeping stylus strokes across blueprint canvas -> snap typography -> CTA press */
      var strokeWave = Math.sin(actionProgress * Math.PI * 6 + timeSec * 1.6);
      var reachUp = 1 - smoothstep(0.0, 0.85, actionProgress);
      var ctaLock = Math.sin(smoothstep(0.76, 0.98, actionProgress) * Math.PI);
      return {
        pelvisBob: 4.5 * ctaLock,
        torso: 11 + 6 * ctaLock,
        head: -6 * reachUp + 8 * (1 - reachUp),
        hipL: -14 - 10 * ctaLock,
        kneeL: 16 + 18 * ctaLock,
        hipR: 16 - 6 * ctaLock,
        kneeR: 14 + 18 * ctaLock,
        shL: 24,
        elbL: -34,
        shR: -102 * reachUp - 68 * (1 - reachUp) + strokeWave * 16,
        elbR: -16 + strokeWave * 18 - 14 * ctaLock
      };
    }

    if (pose === "brace-push") {
      var effort = Math.sin(timeSec * 6) * 2.2 * smoothstep(0.04, 0.92, actionProgress) * (1 - smoothstep(0.92, 1.0, actionProgress));
      return {
        pelvisBob: 6,
        torso: 28 + effort,
        head: -10,
        hipL: -34,
        kneeL: 34,
        hipR: 28,
        kneeR: 18,
        shL: -84 + effort,
        elbL: -8,
        shR: -88 - effort,
        elbR: -6
      };
    }

    if (pose === "zipline") {
      var sway = Math.sin(timeSec * 3.8 + actionProgress * 8) * 6;
      return {
        pelvisBob: 0,
        torso: -8 + sway * 0.45,
        head: 4,
        hipL: 22 + sway,
        kneeL: 48,
        hipR: 12 + sway * 0.7,
        kneeR: 42,
        shL: -168,
        elbL: -8,
        shR: -176,
        elbR: -4
      };
    }

    if (pose === "lean-wave") {
      var gentleWave = Math.sin(timeSec * 3.8) * 18;
      var breathe = Math.sin(timeSec * 2.0) * 1.1;
      return {
        pelvisBob: breathe,
        torso: -7,
        head: -4 + Math.sin(timeSec * 1.5) * 3,
        hipL: -10,
        kneeL: 8,
        hipR: 14,
        kneeR: 12,
        shL: 24,
        elbL: -38,
        shR: -138 + gentleWave * 0.35,
        elbR: -26 + gentleWave
      };
    }

    if (pose === "run") {
      var sL = Math.sin(phase);
      var sR = Math.sin(phase + Math.PI);
      var kneeL = Math.max(0, Math.sin(phase - 1.15)) * (32 + speedNorm * 30) + 6;
      var kneeR = Math.max(0, Math.sin(phase + Math.PI - 1.15)) * (32 + speedNorm * 30) + 6;
      var bob = -Math.abs(Math.sin(phase)) * (3.2 + speedNorm * 4.0);
      return {
        pelvisBob: bob,
        torso: lean + Math.sin(phase * 2) * 2.0,
        head: -lean * 0.35,
        hipL: -sL * amp,
        kneeL: kneeL,
        hipR: -sR * amp,
        kneeR: kneeR,
        shL: sL * amp * 0.85,
        elbL: -26 - Math.max(0, -sL) * 26,
        shR: sR * amp * 0.85,
        elbR: -26 - Math.max(0, -sR) * 26
      };
    }

    /* Default: Calm Idle Breathing & Subtle Look-Around */
    var breath = Math.sin(timeSec * 2.1) * 1.3;
    var glance = Math.sin(timeSec * 0.85) * 5;
    return {
      pelvisBob: breath,
      torso: 2 + breath * 0.55,
      head: glance,
      hipL: -9,
      kneeL: 6,
      hipR: 11,
      kneeR: 8,
      shL: 10 + breath * 1.6,
      elbL: -14,
      shR: -12 - breath * 1.6,
      elbR: -16
    };
  }

  /**
   * Evaluate cubic Bezier point & tangent in pure JS (zero DOM queries).
   */
  function evalCubic(p0, c1, c2, p1, t) {
    var u = clamp(t, 0, 1);
    var mu = 1 - u;
    var mu2 = mu * mu;
    var u2 = u * u;
    var x = mu2 * mu * p0.x + 3 * mu2 * u * c1.x + 3 * mu * u2 * c2.x + u2 * u * p1.x;
    var y = mu2 * mu * p0.y + 3 * mu2 * u * c1.y + 3 * mu * u2 * c2.y + u2 * u * p1.y;
    var dx = 3 * mu2 * (c1.x - p0.x) + 6 * mu * u * (c2.x - c1.x) + 3 * u2 * (p1.x - c2.x);
    var dy = 3 * mu2 * (c1.y - p0.y) + 6 * mu * u * (c2.y - c1.y) + 3 * u2 * (p1.y - c2.y);
    return {
      x: finite(x, p0.x),
      y: finite(y, p0.y),
      angle: finite(Math.atan2(dy, dx) / DEG_TO_RAD, 0)
    };
  }

  function makeCubicControls(p0, p1, mode) {
    var dx = p1.x - p0.x;
    var dy = p1.y - p0.y;
    var c1, c2;

    if (mode === "arc-hop") {
      var lift = Math.min(92, Math.max(36, Math.abs(dx) * 0.24 + 28));
      c1 = { x: p0.x + dx * 0.3, y: Math.min(p0.y, p1.y) - lift };
      c2 = { x: p0.x + dx * 0.7, y: Math.min(p0.y, p1.y) - lift * 0.72 };
    } else if (mode === "zipline") {
      c1 = { x: p0.x + dx * 0.34, y: p0.y + dy * 0.22 + 12 };
      c2 = { x: p0.x + dx * 0.68, y: p0.y + dy * 0.78 + 14 };
    } else if (mode === "linear") {
      c1 = { x: p0.x + dx * 0.33, y: p0.y + dy * 0.33 };
      c2 = { x: p0.x + dx * 0.66, y: p0.y + dy * 0.66 };
    } else {
      c1 = { x: p0.x + dx * 0.2, y: p0.y + dy * 0.52 };
      c2 = { x: p1.x - dx * 0.2, y: p1.y - dy * 0.38 };
    }

    var d =
      "M " + finite(p0.x, 0).toFixed(1) + " " + finite(p0.y, 0).toFixed(1) +
      " C " + finite(c1.x, 0).toFixed(1) + " " + finite(c1.y, 0).toFixed(1) +
      " " + finite(c2.x, 0).toFixed(1) + " " + finite(c2.y, 0).toFixed(1) +
      " " + finite(p1.x, 0).toFixed(1) + " " + finite(p1.y, 0).toFixed(1);

    return { p0: p0, c1: c1, c2: c2, p1: p1, d: d };
  }

  function approxCubicLength(ctrl) {
    var steps = 16;
    var len = 0;
    var prev = ctrl.p0;
    for (var i = 1; i <= steps; i++) {
      var cur = evalCubic(ctrl.p0, ctrl.c1, ctrl.c2, ctrl.p1, i / steps);
      len += Math.hypot(cur.x - prev.x, cur.y - prev.y);
      prev = cur;
    }
    return Math.max(1, finite(len, 1));
  }

  function docTopOf(el) {
    if (!el) return 0;
    return el.getBoundingClientRect().top + (window.scrollY || 0);
  }

  function createStoryEngine() {
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    var MotionPathPlugin = window.MotionPathPlugin;

    var mainEl = document.getElementById("main-content");
    var actorEl = document.getElementById("stickman-actor");
    var calloutEl = document.getElementById("story-callout");
    var calloutTextEl = document.getElementById("story-callout-text");
    var trackSvg = document.getElementById("story-track-svg");
    var motionPathEl = document.getElementById("story-motion-path");
    var ziplineTrackEl = document.getElementById("act4-zipline-track");
    var ziplineActiveEl = document.getElementById("act4-zipline-active");

    if (!mainEl || !actorEl) return;

    /* Hydrate reduced-motion 96x136 static draftsman slots upfront */
    var staticSlots = document.querySelectorAll("[data-static-draftsman]");
    staticSlots.forEach(function (slot) {
      var poseKey = slot.getAttribute("data-static-draftsman") || "hero";
      slot.innerHTML = buildStaticPoseSvg(poseKey);
    });

    var cfg = window.STUDIO_CONFIG || {};
    var storyCopy = cfg.storyActs || {
      hero: "Scroll along—watch us draft a sub-second site.",
      act1: "Old, slow sites send local calls straight to competitors.",
      act2: "Hand-drafted code—zero bloated drag-and-drop builders.",
      act3: "Built thumb-first for homeowners standing in the yard.",
      act4: "Live local previews, fast hosting, and same-week edits.",
      act5: "Drop your shop name—preview hits your phone in 48 hours.",
      easterEgg: "Hand-coded in Greenwood, SC—no templates, no fluff."
    };

    /* Section & Prop references */
    var heroLedgeEl = document.getElementById("hero-ledge");
    var problemSec = document.getElementById("problem");
    var problemTrack = problemSec ? problemSec.querySelector(".act-prop-track") : null;
    var problemSticky = problemSec ? problemSec.querySelector(".act-prop-sticky") : null;
    var act1Stage = document.getElementById("act1-stage");
    var clutterRelic = document.getElementById("clutter-relic");
    var clutterScraps = Array.prototype.slice.call(document.querySelectorAll(".clutter-scrap"));
    var act1CleanReveal = document.getElementById("act1-clean-reveal");

    var craftSec = document.getElementById("craft");
    var craftTrack = craftSec ? craftSec.querySelector(".act-prop-track") : null;
    var craftSticky = craftSec ? craftSec.querySelector(".act-prop-sticky") : null;
    var act2Stage = document.getElementById("act2-stage");
    var wireframeBrowser = document.getElementById("wireframe-browser");
    var wireframeStrokes = Array.prototype.slice.call(
      document.querySelectorAll("#wireframe-svg .wf-draw")
    );
    var wireframeTypo = document.getElementById("wireframe-typo");
    var wireframeCta = document.getElementById("wireframe-cta");

    var speedSec = document.getElementById("speed");
    var speedTrack = speedSec ? speedSec.querySelector(".act-prop-track") : null;
    var speedSticky = speedSec ? speedSec.querySelector(".act-prop-sticky") : null;
    var morphStage = document.getElementById("morph-stage");
    var morphFrame = document.getElementById("morph-frame");
    var morphNotch = document.getElementById("morph-notch");
    var morphDesktopNav = document.getElementById("morph-desktop-nav");
    var morphDesktopSide = document.getElementById("morph-desktop-side");
    var morphMobileBar = document.getElementById("morph-mobile-bar");
    var gaugeCircles = Array.prototype.slice.call(document.querySelectorAll(".gauge-ring-fill"));
    var gaugeValues = Array.prototype.slice.call(document.querySelectorAll(".gauge-val"));

    var proofSec = document.getElementById("proof");
    var proofGrid = document.getElementById("proof-grid");
    var pricingSec = document.getElementById("pricing");
    var pricingGrid = document.getElementById("pricing-grid");
    var careBadges = Array.prototype.slice.call(document.querySelectorAll("[data-care-badge]"));

    var previewSec = document.getElementById("preview");
    var previewCard = document.getElementById("preview-card");
    var previewForm = document.getElementById("preview-form");
    var previewSubmit = document.getElementById("preview-submit");
    var act5Flag = document.getElementById("act5-flag");

    /* Hide mobile callout cleanly while typing into the form */
    if (previewForm) {
      previewForm.addEventListener("focusin", function () {
        document.body.classList.add("is-form-focused");
      });
      previewForm.addEventListener("focusout", function () {
        setTimeout(function () {
          if (!previewForm.contains(document.activeElement)) {
            document.body.classList.remove("is-form-focused");
          }
        }, 40);
      });
    }

    function applyStaticCompletedProps() {
      if (clutterRelic) {
        clutterRelic.style.transform = "";
        clutterRelic.style.opacity = "";
      }
      if (act1CleanReveal) {
        act1CleanReveal.style.opacity = "1";
        act1CleanReveal.style.transform = "none";
      }
      wireframeStrokes.forEach(function (el) {
        el.style.strokeDasharray = "none";
        el.style.strokeDashoffset = "0";
      });
      if (wireframeTypo) {
        wireframeTypo.style.opacity = "1";
        wireframeTypo.style.transform = "none";
      }
      if (wireframeCta) {
        wireframeCta.style.opacity = "1";
        wireframeCta.style.transform = "none";
      }
      if (morphFrame) {
        morphFrame.style.width = "";
        morphFrame.style.borderRadius = "";
      }
      if (morphNotch) morphNotch.style.opacity = "1";
      if (morphMobileBar) {
        morphMobileBar.style.opacity = "1";
        morphMobileBar.style.transform = "none";
      }
      gaugeCircles.forEach(function (c) {
        c.style.strokeDashoffset = "0";
      });
      gaugeValues.forEach(function (v) {
        v.textContent = "100";
      });
      careBadges.forEach(function (b) {
        b.style.opacity = "1";
        b.style.transform = "none";
      });
      if (act5Flag) {
        act5Flag.style.opacity = "1";
        act5Flag.style.transform = "scaleY(1)";
      }
    }

    var forceReduced =
      new URLSearchParams(window.location.search).get("motion") === "reduce";

    if (!gsap || !ScrollTrigger || !MotionPathPlugin || forceReduced) {
      applyStaticCompletedProps();
      document.documentElement.classList.remove("js-motion");
      document.documentElement.classList.add("is-story-reduced");
      window.__stickmanDebug = function () {
        return {
          active: false,
          mode: "reduced",
          act: "static",
          phase: "static",
          pose: "static",
          x: 0,
          y: 0,
          facing: 1,
          pxScale: 1,
          hasNaN: false,
          progress: 0,
          joints: {}
        };
      };
      return;
    }

    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

    /* Inject scaled-up SVG rig + accessible Easter egg button into #stickman-actor */
    actorEl.innerHTML =
      buildRigMarkup() +
      '<button id="stickman-hitbox" class="stickman-hitbox" type="button" aria-label="Wave hello to the Greenwood Site Co. draftsman"></button>';

    var rigRoot = document.getElementById("rig-root");
    var rigShadow = document.getElementById("rig-shadow");
    var rigSpeedLines = document.getElementById("rig-speed-lines");
    var rigPelvis = document.getElementById("rig-pelvis");
    var rigTorso = document.getElementById("rig-torso");
    var rigHead = document.getElementById("rig-head");
    var rigThighL = document.getElementById("rig-thigh-l");
    var rigShinL = document.getElementById("rig-shin-l");
    var rigThighR = document.getElementById("rig-thigh-r");
    var rigShinR = document.getElementById("rig-shin-r");
    var rigUpperL = document.getElementById("rig-upper-l");
    var rigForearmL = document.getElementById("rig-forearm-l");
    var rigUpperR = document.getElementById("rig-upper-r");
    var rigForearmR = document.getElementById("rig-forearm-r");
    var rigStylus = document.getElementById("rig-stylus");
    var rigTrolley = document.getElementById("rig-trolley");
    var hitboxBtn = document.getElementById("stickman-hitbox");

    /* Cache wireframe stroke lengths once */
    var wireframeLengths = wireframeStrokes.map(function (el) {
      var len = 0;
      try {
        len = typeof el.getTotalLength === "function" ? el.getTotalLength() : 220;
      } catch (e) {
        len = 220;
      }
      len = Math.max(1, finite(len, 220));
      el.style.strokeDasharray = String(len);
      el.style.strokeDashoffset = String(len);
      return len;
    });

    var GAUGE_CIRCUMFERENCE = 2 * Math.PI * 26;
    gaugeCircles.forEach(function (c) {
      c.style.strokeDasharray = GAUGE_CIRCUMFERENCE.toFixed(2);
      c.style.strokeDashoffset = GAUGE_CIRCUMFERENCE.toFixed(2);
    });

    var state = {
      active: false,
      mode: "desktop",
      isDesktop: true,
      pxScale: 148 / 104,
      maxScroll: 3000,
      milestones: null,
      act: "hero",
      phase: "idle",
      pose: "idle",
      x: 120,
      y: 340,
      prevX: 120,
      prevY: 340,
      facing: 1,
      smoothVel: 0,
      prevScrubY: window.scrollY || 0,
      gaitPhase: 0,
      progress: 0,
      act1Progress: 0,
      act2Progress: 0,
      act3Morph: 0,
      act4ProofProgress: 0,
      act4PricingProgress: 0,
      act5Progress: 0,
      morphMaxW: 396,
      morphMinW: 176,
      ctaPulsed: false,
      easterEggUntil: 0,
      currentCalloutKey: "",
      joints: {
        pelvisBob: 0,
        torso: 2,
        head: 0,
        hipL: -9,
        kneeL: 6,
        hipR: 11,
        kneeR: 8,
        shL: 10,
        elbL: -14,
        shR: -12,
        elbR: -16
      }
    };

    if (hitboxBtn) {
      hitboxBtn.addEventListener("click", function () {
        state.easterEggUntil = performance.now() + 1850;
        setCallout("easterEgg", storyCopy.easterEgg);
      });
    }

    function setCallout(key, text) {
      if (!calloutEl || !calloutTextEl) return;
      if (state.currentCalloutKey === key && calloutTextEl.textContent === text) return;
      state.currentCalloutKey = key;
      calloutTextEl.textContent = text || "";
      calloutEl.classList.add("is-visible");
    }

    /**
     * Compute exact scroll milestones aligned to CSS sticky runway windows.
     */
    function rebuildMilestones(isDesktop) {
      var vh = Math.max(480, window.innerHeight);
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      state.maxScroll = maxScroll;
      state.isDesktop = isDesktop;
      state.pxScale = isDesktop ? 148 / 104 : 118 / 104;

      function runwayWindow(secEl, trackEl, stickyEl, mobileStickyTop) {
        if (!secEl) return { start: 0, end: 200 };
        if (isDesktop) {
          var sTop = docTopOf(secEl);
          var sH = secEl.offsetHeight;
          var pinStart = clamp(sTop - 64, 40, maxScroll - 160);
          var pinEnd = clamp(sTop + sH - vh, pinStart + 260, maxScroll - 80);
          return { start: pinStart, end: pinEnd };
        }
        var tEl = trackEl || secEl;
        var tTop = docTopOf(tEl);
        var tH = tEl.offsetHeight;
        var stH = stickyEl ? stickyEl.offsetHeight : Math.min(340, vh * 0.45);
        var mStart = clamp(tTop - mobileStickyTop, 40, maxScroll - 160);
        var mEnd = clamp(tTop + tH - stH - mobileStickyTop, mStart + 220, maxScroll - 80);
        return { start: mStart, end: mEnd };
      }

      var a1 = runwayWindow(problemSec, problemTrack, problemSticky, 108);
      var a2 = runwayWindow(craftSec, craftTrack, craftSticky, 108);
      var a3 = runwayWindow(speedSec, speedTrack, speedSticky, 76);

      var a4;
      if (isDesktop) {
        a4 = runwayWindow(proofSec, null, null, 64);
      } else if (proofSec) {
        var pTop = docTopOf(proofSec);
        var pH = proofSec.offsetHeight;
        var pStart = clamp(pTop - 80, a3.end + 80, maxScroll - 220);
        var pEnd = clamp(pTop + pH - vh * 0.68, pStart + 240, maxScroll - 140);
        a4 = { start: pStart, end: pEnd };
      } else {
        a4 = { start: a3.end + 120, end: a3.end + 480 };
      }

      /* Guarantee strict monotonic ordering */
      if (a2.start < a1.end + 60) a2.start = Math.min(maxScroll - 240, a1.end + 60);
      if (a2.end < a2.start + 220) a2.end = Math.min(maxScroll - 180, a2.start + 220);
      if (a3.start < a2.end + 60) a3.start = Math.min(maxScroll - 160, a2.end + 60);
      if (a3.end < a3.start + 220) a3.end = Math.min(maxScroll - 120, a3.start + 220);
      if (a4.start < a3.end + 60) a4.start = Math.min(maxScroll - 100, a3.end + 60);
      if (a4.end < a4.start + 200) a4.end = Math.min(maxScroll - 80, a4.start + 200);

      var pricingMid = pricingSec
        ? clamp(docTopOf(pricingSec) + pricingSec.offsetHeight * 0.52 - vh * 0.48, a4.end + 80, maxScroll - 80)
        : clamp(a4.end + 240, a4.end + 80, maxScroll - 80);

      var act5Start = previewSec
        ? clamp(docTopOf(previewSec) - vh * 0.56, pricingMid + 40, maxScroll - 40)
        : clamp(pricingMid + 120, pricingMid + 40, maxScroll - 40);

      state.milestones = {
        a1: a1,
        a2: a2,
        a3: a3,
        a4: a4,
        pricingMid: pricingMid,
        act5Start: act5Start,
        maxScroll: maxScroll
      };
    }

    /**
     * Apply scrubbed visual updates to all 5 Act props.
     */
    function updateActProps() {
      /* Act I: Shove & shatter tilted 2012 relic into clean Ivory clarity */
      var rawP1 = clamp(state.act1Progress, 0, 1);
      var p1 = easeOutCubic(rawP1);
      if (clutterRelic) {
        var pushDist = state.isDesktop ? 210 : 124;
        var wobble = smoothstep(0.0, 0.22, rawP1);
        var shove = smoothstep(0.2, 0.84, rawP1);
        var rx = wobble * 16 + shove * pushDist;
        var ry = shove * 22;
        var rot = -3.5 + wobble * 5.5 + shove * 22;
        var sc = 1 - shove * 0.14;
        clutterRelic.style.transform =
          "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0) rotate(" + rot.toFixed(1) + "deg) scale(" + sc.toFixed(3) + ")";
        clutterRelic.style.opacity = String(clamp(1 - shove * 1.18, 0, 1).toFixed(3));
      }
      clutterScraps.forEach(function (scrap, idx) {
        var dir = idx === 1 ? -1 : 1;
        var sx = p1 * (64 + idx * 28);
        var sy = p1 * (-20 + idx * 24) * dir;
        var srot = p1 * (28 + idx * 20) * dir;
        var sop = Math.sin(clamp(rawP1, 0, 1) * Math.PI) * 0.88;
        scrap.style.transform =
          "translate3d(" + sx.toFixed(1) + "px," + sy.toFixed(1) + "px,0) rotate(" + srot.toFixed(1) + "deg)";
        scrap.style.opacity = sop.toFixed(3);
      });
      if (act1CleanReveal) {
        var rev = smoothstep(0.38, 0.88, rawP1);
        act1CleanReveal.style.opacity = rev.toFixed(3);
        act1CleanReveal.style.transform = "translate3d(0," + ((1 - rev) * 14).toFixed(1) + "px,0)";
      }

      /* Act II: Live SVG Blueprint draw -> Typography snap -> Emerald CTA lock */
      var p2 = clamp(state.act2Progress, 0, 1);
      var drawP = smoothstep(0.0, 0.58, p2);
      for (var i = 0; i < wireframeStrokes.length; i++) {
        var len = wireframeLengths[i];
        var staggerStart = (i / Math.max(1, wireframeStrokes.length)) * 0.28;
        var localDraw = smoothstep(staggerStart, Math.min(1, staggerStart + 0.65), drawP);
        wireframeStrokes[i].style.strokeDashoffset = (len * (1 - localDraw)).toFixed(1);
      }
      if (wireframeTypo) {
        var typoP = easeOutBack(smoothstep(0.46, 0.78, p2));
        wireframeTypo.style.opacity = clamp(smoothstep(0.46, 0.68, p2), 0, 1).toFixed(3);
        wireframeTypo.style.transform = "translate3d(0," + ((1 - typoP) * 16).toFixed(1) + "px,0)";
      }
      if (wireframeCta) {
        var ctaIn = smoothstep(0.72, 0.9, p2);
        var bounceImpact = Math.sin(smoothstep(0.84, 1.0, p2) * Math.PI);
        var scaleY = 1 - bounceImpact * 0.1;
        wireframeCta.style.opacity = ctaIn.toFixed(3);
        wireframeCta.style.transform =
          "translate3d(0," + ((1 - ctaIn) * 10).toFixed(1) + "px,0) scaleY(" + scaleY.toFixed(3) + ")";
      }

      /* Act III: Desktop-to-Mobile Compression + 100/100 Radial Gauges */
      var m = smoothstep(0, 1, clamp(state.act3Morph, 0, 1));
      if (morphFrame) {
        var curW = lerp(state.morphMaxW, state.morphMinW, m);
        var curR = lerp(10, 24, m);
        morphFrame.style.width = curW.toFixed(1) + "px";
        morphFrame.style.borderRadius = curR.toFixed(1) + "px";
      }
      if (morphDesktopNav) {
        morphDesktopNav.style.opacity = clamp(1 - m * 1.8, 0, 1).toFixed(3);
      }
      if (morphDesktopSide) {
        morphDesktopSide.style.opacity = clamp(1 - m * 2.1, 0, 1).toFixed(3);
      }
      if (morphNotch) {
        morphNotch.style.opacity = smoothstep(0.45, 0.85, m).toFixed(3);
      }
      if (morphMobileBar) {
        var barP = smoothstep(0.48, 0.92, m);
        morphMobileBar.style.opacity = barP.toFixed(3);
        morphMobileBar.style.transform = "translate3d(0," + ((1 - barP) * 24).toFixed(1) + "px,0)";
      }
      var scoreInt = Math.round(m * 100);
      var dashOff = GAUGE_CIRCUMFERENCE * (1 - m);
      for (var g = 0; g < gaugeCircles.length; g++) {
        gaugeCircles[g].style.strokeDashoffset = dashOff.toFixed(2);
      }
      for (var gv = 0; gv < gaugeValues.length; gv++) {
        gaugeValues[gv].textContent = String(scoreInt);
      }

      /* Act IV: 3 Proof Care Badges + 4th Pricing Badge */
      var p4a = clamp(state.act4ProofProgress, 0, 1);
      var p4b = clamp(state.act4PricingProgress, 0, 1);
      var proofThresholds = [0.16, 0.48, 0.80];
      for (var b = 0; b < careBadges.length; b++) {
        var bp, op;
        if (b < 3) {
          var th = proofThresholds[b];
          bp = easeOutBack(smoothstep(th - 0.1, th + 0.14, p4a));
          op = clamp(smoothstep(th - 0.1, th + 0.08, p4a), 0, 1);
        } else {
          bp = easeOutBack(smoothstep(0.18, 0.72, p4b));
          op = clamp(smoothstep(0.18, 0.56, p4b), 0, 1);
        }
        var ty = (1 - bp) * -18;
        var rxDeg = (1 - bp) * 16;
        careBadges[b].style.opacity = op.toFixed(3);
        careBadges[b].style.transform =
          "perspective(640px) translate3d(0," + ty.toFixed(1) + "px,0) rotateX(" + rxDeg.toFixed(1) + "deg)";
      }

      /* Act V: Form CTA Highlight Pulse + Scaled 116x164 G-Arch Flag Plant */
      var p5 = clamp(state.act5Progress, 0, 1);
      if (act5Flag) {
        var flagP = easeOutBack(smoothstep(0.32, 0.84, p5));
        act5Flag.style.opacity = clamp(smoothstep(0.24, 0.52, p5), 0, 1).toFixed(3);
        act5Flag.style.transform = "scaleY(" + clamp(flagP, 0, 1.06).toFixed(3) + ")";
      }
      if (previewSubmit) {
        if (p5 >= 0.68 && !state.ctaPulsed) {
          state.ctaPulsed = true;
          previewSubmit.classList.remove("is-cta-pulsed");
          void previewSubmit.offsetWidth;
          previewSubmit.classList.add("is-cta-pulsed");
        } else if (p5 < 0.3) {
          state.ctaPulsed = false;
          previewSubmit.classList.remove("is-cta-pulsed");
        }
      }
    }

    /**
     * Apply joint angles and viewport-space position cleanly to the SVG rig.
     */
    function applyRigTransforms(tiltAngle, rects, vw, vh) {
      var j = state.joints;
      var facing = state.facing < 0 ? -1 : 1;

      /* Compute lowest foot reach to plant shoes flush on ground plane */
      var thL = finite(j.hipL, 0) * DEG_TO_RAD;
      var shL = (finite(j.hipL, 0) + finite(j.kneeL, 0)) * DEG_TO_RAD;
      var thR = finite(j.hipR, 0) * DEG_TO_RAD;
      var shR = (finite(j.hipR, 0) + finite(j.kneeR, 0)) * DEG_TO_RAD;
      var reachL = 22 * Math.cos(thL) + 22 * Math.cos(shL);
      var reachR = 22 * Math.cos(thR) + 22 * Math.cos(shR);
      var stanceReach = Math.max(reachL, reachR, 26);
      var pelvisY = -stanceReach + finite(j.pelvisBob, 0);

      var rootRot = state.pose === "zipline" ? clamp(finite(tiltAngle, 0) * 0.2, -14, 14) : 0;

      if (rigRoot) {
        rigRoot.setAttribute(
          "transform",
          "rotate(" + rootRot.toFixed(1) + ") scale(" + facing + ",1)"
        );
      }
      if (rigPelvis) {
        rigPelvis.setAttribute("transform", "translate(0," + pelvisY.toFixed(2) + ")");
      }
      if (rigTorso) {
        rigTorso.setAttribute("transform", "rotate(" + finite(j.torso, 0).toFixed(2) + ")");
      }
      if (rigHead) {
        rigHead.setAttribute("transform", "rotate(" + finite(j.head, 0).toFixed(2) + ")");
      }
      if (rigThighL) {
        rigThighL.setAttribute("transform", "rotate(" + finite(j.hipL, 0).toFixed(2) + ")");
      }
      if (rigShinL) {
        rigShinL.setAttribute("transform", "rotate(" + finite(j.kneeL, 0).toFixed(2) + ")");
      }
      if (rigThighR) {
        rigThighR.setAttribute("transform", "rotate(" + finite(j.hipR, 0).toFixed(2) + ")");
      }
      if (rigShinR) {
        rigShinR.setAttribute("transform", "rotate(" + finite(j.kneeR, 0).toFixed(2) + ")");
      }
      if (rigUpperL) {
        rigUpperL.setAttribute("transform", "rotate(" + finite(j.shL, 0).toFixed(2) + ")");
      }
      if (rigForearmL) {
        rigForearmL.setAttribute("transform", "rotate(" + finite(j.elbL, 0).toFixed(2) + ")");
      }
      if (rigUpperR) {
        rigUpperR.setAttribute("transform", "rotate(" + finite(j.shR, 0).toFixed(2) + ")");
      }
      if (rigForearmR) {
        rigForearmR.setAttribute("transform", "rotate(" + finite(j.elbR, 0).toFixed(2) + ")");
      }

      if (rigShadow) {
        var air = state.pose === "zipline" ? 0.14 : clamp(1 + finite(j.pelvisBob, 0) * 0.04, 0.35, 1);
        rigShadow.setAttribute("opacity", (air * 0.24).toFixed(3));
        rigShadow.setAttribute("rx", (16 * air).toFixed(1));
      }

      if (rigStylus) {
        rigStylus.setAttribute("opacity", state.pose === "build" ? "1" : "0");
      }
      if (rigTrolley) {
        rigTrolley.setAttribute("opacity", state.pose === "zipline" ? "1" : "0");
      }

      /* Position actor in fixed viewport space (0,0 = ground contact) */
      actorEl.style.transform =
        "translate3d(" + finite(state.x, 0).toFixed(1) + "px," + finite(state.y, 0).toFixed(1) + "px,0)";

      /* Invert ink smoothly when over dark Act III stage */
      var onDark =
        rects.speedSec &&
        state.y >= rects.speedSec.top - 24 &&
        state.y <= rects.speedSec.bottom + 24;
      actorEl.classList.toggle("is-on-dark", Boolean(onDark));
      if (calloutEl) {
        calloutEl.classList.toggle("is-on-dark", Boolean(onDark));
      }

      /* Position editorial callout cleanly on desktop; mobile uses fixed bottom dock */
      if (calloutEl) {
        if (!state.isDesktop) {
          calloutEl.style.transform = "";
        } else {
          var cw = calloutEl.offsetWidth || 260;
          var ch = calloutEl.offsetHeight || 52;
          var idealX = state.x - cw - 56;
          var idealY = state.y - 166 - ch;

          if (state.act === "hero") {
            idealX = state.x - cw - 54;
            idealY = state.y - 148 - ch;
          } else if (state.act === "act1" && rects.act1Stage) {
            idealX = rects.act1Stage.right - cw;
            idealY = rects.act1Stage.top - ch - 18;
          } else if (state.act === "act2" && rects.act2Stage) {
            idealX = rects.act2Stage.left;
            idealY = rects.act2Stage.top - ch - 16;
          } else if (state.act === "act3" && rects.morphStage) {
            if (state.x + 62 + cw <= vw - 20) {
              idealX = state.x + 62;
              idealY = rects.morphStage.top + 14;
            } else {
              idealX = rects.morphStage.right - cw;
              idealY = rects.morphStage.top - ch - 18;
            }
          } else if (state.act === "act4" && rects.proofGrid) {
            idealX = rects.proofGrid.right - cw;
            idealY = Math.max(82, rects.proofSec ? rects.proofSec.top + 88 : 96);
          } else if (state.act === "act5" && rects.act5Flag) {
            idealX = rects.act5Flag.left;
            idealY = rects.act5Flag.top - ch - 22;
          }

          var clampedX = clamp(idealX, 24, Math.max(24, vw - cw - 24));
          var clampedY = clamp(idealY, 76, Math.max(76, vh - ch - 20));
          calloutEl.style.transform =
            "translate3d(" + clampedX.toFixed(1) + "px," + clampedY.toFixed(1) + "px,0)";
        }
      }
    }

    var mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isCompact: "(max-width: 1023px)",
        reduceMotion: "(prefers-reduced-motion: reduce)"
      },
      function (context) {
        var cond = context.conditions;

        if (cond.reduceMotion) {
          state.active = false;
          state.mode = "reduced";
          document.documentElement.classList.remove("js-motion");
          document.documentElement.classList.add("is-story-reduced");
          applyStaticCompletedProps();
          window.__stickmanDebug = function () {
            return {
              active: false,
              mode: "reduced",
              act: "static",
              phase: "static",
              pose: "static",
              x: 0,
              y: 0,
              facing: 1,
              pxScale: 1,
              hasNaN: false,
              progress: 0,
              joints: {}
            };
          };
          return function () {
            document.documentElement.classList.remove("is-story-reduced");
          };
        }

        /* Activate sticky runway CSS BEFORE measuring milestones */
        document.documentElement.classList.remove("is-story-reduced");
        document.documentElement.classList.add("js-motion");
        state.active = true;
        state.mode = cond.isDesktop ? "desktop" : "compact";

        rebuildMilestones(cond.isDesktop);

        /* Damped cinema GSAP ScrollTrigger scrub (1.65s Desktop / 1.2s Mobile)
         * Use fromTo(0 -> maxScroll) on document scroll range [0, maxScroll] so
         * ScrollTrigger.refresh() on resize NEVER re-reads current scrubProxy.y
         * as the start value and header/footer offsets never skew act progress. */
        var scrubProxy = { y: window.scrollY || 0 };
        var scrubTween = gsap.fromTo(
          scrubProxy,
          { y: 0 },
          {
            y: function () {
              return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            },
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              id: "stickman-master-scrub",
              start: 0,
              end: function () {
                return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
              },
              scrub: cond.isDesktop ? 1.65 : 1.2,
              invalidateOnRefresh: true
            }
          }
        );

        var masterST = scrubTween.scrollTrigger;

        var scrollEndHandler = function () {
          state.smoothVel *= 0.25;
        };
        ScrollTrigger.addEventListener("scrollEnd", scrollEndHandler);

        var refreshHandler = function () {
          rebuildMilestones(cond.isDesktop);
        };
        ScrollTrigger.addEventListener("refresh", refreshHandler);

        var resizeTimer = null;
        var ro = null;
        if (typeof ResizeObserver === "function") {
          ro = new ResizeObserver(function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
              rebuildMilestones(cond.isDesktop);
              ScrollTrigger.refresh();
            }, 110);
          });
          ro.observe(mainEl);
        }

        var onTick = function (timeSec, deltaMs) {
          if (document.hidden || !state.milestones) return;
          var dt = clamp((deltaMs || 16.6) / 1000, 0.004, 0.05);

          /* 1. Single batched DOM read pass (live viewport rects — 0.0px sticky drift) */
          var vw = Math.max(320, window.innerWidth);
          var vh = Math.max(480, window.innerHeight);
          var rects = {
            heroLedge: heroLedgeEl ? heroLedgeEl.getBoundingClientRect() : null,
            act1Stage: act1Stage ? act1Stage.getBoundingClientRect() : null,
            act2Stage: act2Stage ? act2Stage.getBoundingClientRect() : null,
            wfBrowser: wireframeBrowser ? wireframeBrowser.getBoundingClientRect() : null,
            speedSec: speedSec ? speedSec.getBoundingClientRect() : null,
            morphStage: morphStage ? morphStage.getBoundingClientRect() : null,
            proofSec: proofSec ? proofSec.getBoundingClientRect() : null,
            proofGrid: proofGrid ? proofGrid.getBoundingClientRect() : null,
            pricingSec: pricingSec ? pricingSec.getBoundingClientRect() : null,
            pricingGrid: pricingGrid ? pricingGrid.getBoundingClientRect() : null,
            previewCard: previewCard ? previewCard.getBoundingClientRect() : null,
            act5Flag: act5Flag ? act5Flag.getBoundingClientRect() : null
          };

          var ms = state.milestones;
          var sy = clamp(finite(scrubProxy.y, window.scrollY || 0), 0, ms.maxScroll);
          state.progress = clamp(sy / Math.max(1, ms.maxScroll), 0, 1);

          /* 2. Calmed, weighty velocity physics (clamped to +/-1500) */
          var scrubVel = (sy - state.prevScrubY) / dt;
          state.prevScrubY = sy;
          var stVel = masterST && typeof masterST.getVelocity === "function" ? masterST.getVelocity() : 0;
          var rawVel = Math.abs(scrubVel) > 6 ? scrubVel : stVel * 0.4;
          rawVel = clamp(finite(rawVel, 0), -1500, 1500);
          state.smoothVel = lerp(state.smoothVel, rawVel, 1 - Math.exp(-6.5 * dt));
          var speedNorm = clamp(Math.abs(state.smoothVel) / 1150, 0, 1);

          var isDesktop = state.isDesktop;
          var pxScale = state.pxScale;
          var padX = isDesktop ? 76 : 44;
          var clampX = function (v) {
            return clamp(v, padX, vw - padX);
          };

          /* Live Act III morphing frame bounds */
          if (rects.morphStage) {
            state.morphMaxW = isDesktop
              ? Math.min(396, Math.max(260, rects.morphStage.width - 116))
              : Math.min(242, Math.max(190, rects.morphStage.width - 96));
            state.morphMinW = isDesktop ? 176 : 152;
          }
          var palmReachPx = 41 * pxScale;
          var trolleyOffsetPx = 106 * pxScale;

          /* Key live viewport anchors */
          var pHero = {
            x: clampX(rects.heroLedge ? rects.heroLedge.right - (isDesktop ? 96 : 50) : vw * 0.8),
            y: rects.heroLedge ? rects.heroLedge.bottom : vh * 0.65
          };
          var pAct1Arrive = {
            x: clampX(rects.act1Stage ? rects.act1Stage.left - (isDesktop ? 24 : -18) : vw * 0.45),
            y: rects.act1Stage ? rects.act1Stage.bottom - (isDesktop ? 14 : 6) : vh * 0.55
          };
          var pAct1PushStart = {
            x: clampX(rects.act1Stage ? rects.act1Stage.left + (isDesktop ? 14 : 30) : vw * 0.52),
            y: pAct1Arrive.y
          };
          var pAct1PushEnd = {
            x: clampX(pAct1PushStart.x + (isDesktop ? 36 : 20)),
            y: pAct1Arrive.y
          };
          var pAct1Depart = {
            x: clampX(rects.act1Stage ? rects.act1Stage.right - (isDesktop ? 40 : 28) : vw * 0.8),
            y: pAct1Arrive.y
          };

          var pAct2Arrive = {
            x: clampX(rects.act2Stage ? rects.act2Stage.left + (isDesktop ? 34 : 26) : vw * 0.52),
            y: rects.wfBrowser ? rects.wfBrowser.bottom - 4 : vh * 0.55
          };
          var pAct2DraftBase = {
            x: clampX(
              rects.wfBrowser
                ? (isDesktop ? rects.wfBrowser.right + 28 : Math.min(vw - 44, rects.wfBrowser.right - 2))
                : vw * 0.84
            ),
            y: rects.wfBrowser ? rects.wfBrowser.bottom - 6 : vh * 0.55
          };
          var pAct2Depart = {
            x: clampX(rects.act2Stage ? rects.act2Stage.right - 24 : vw * 0.88),
            y: rects.act2Stage ? rects.act2Stage.bottom - 8 : vh * 0.65
          };

          var morphFloorY = rects.morphStage ? rects.morphStage.bottom - 10 : vh * 0.62;
          var morphLeft = rects.morphStage ? rects.morphStage.left : vw * 0.5;
          var pAct3Uncompressed = {
            x: clampX(morphLeft + state.morphMaxW + palmReachPx),
            y: morphFloorY
          };
          var pAct3Compressed = {
            x: clampX(morphLeft + state.morphMinW + palmReachPx),
            y: morphFloorY
          };
          var pAct3Depart = {
            x: clampX(pAct3Compressed.x + (isDesktop ? 90 : 54)),
            y: morphFloorY
          };

          /* Act IV Zipline wire anchors (in open corridor above #proof-grid on Desktop, right rail on Mobile) */
          var zStart, zEnd;
          if (isDesktop && rects.proofGrid) {
            zStart = {
              x: clampX(rects.proofGrid.left + 48),
              y: rects.proofGrid.top - 78
            };
            zEnd = {
              x: clampX(rects.proofGrid.right - 48),
              y: rects.proofGrid.top - 118
            };
          } else if (rects.proofGrid) {
            zStart = {
              x: clamp(vw - 32, 48, vw - 24),
              y: rects.proofGrid.top - 24
            };
            zEnd = {
              x: clamp(vw - 32, 48, vw - 24),
              y: rects.proofGrid.bottom - 48
            };
          } else {
            zStart = { x: vw * 0.2, y: vh * 0.35 };
            zEnd = { x: vw * 0.8, y: vh * 0.3 };
          }
          var zCtrl = makeCubicControls(zStart, zEnd, "zipline");

          var pAct4Start = { x: zStart.x, y: zStart.y + trolleyOffsetPx };
          var pAct4End = { x: zEnd.x, y: zEnd.y + trolleyOffsetPx };

          var pPricingPass = {
            x: clampX(
              isDesktop
                ? (rects.pricingGrid ? rects.pricingGrid.right - 64 : vw * 0.82)
                : vw - 36
            ),
            y: rects.pricingGrid ? rects.pricingGrid.top + 88 : vh * 0.5
          };

          var pAct5Stand = {
            x: clamp(
              rects.act5Flag
                ? rects.act5Flag.right + (isDesktop ? 44 : 26)
                : (rects.previewCard ? rects.previewCard.right + 120 : vw * 0.78),
              48,
              vw - (isDesktop ? 64 : 44)
            ),
            y: rects.act5Flag
              ? rects.act5Flag.bottom - 2
              : (rects.previewCard ? rects.previewCard.bottom - 80 : vh * 0.68)
          };

          /* 3. Resolve Active Act, 3-Phase Choreography, Target Position & Pose */
          var targetX = pHero.x;
          var targetY = pHero.y;
          var tangentAngle = 0;
          var actKey = "hero";
          var phaseKey = "idle";
          var nextPose = "idle";
          var actPoseProgress = 0;
          var forcedFacing = 0;
          var activeGuideCtrl = null;

          if (sy < ms.a1.start) {
            /* Prologue: Hero Ledge -> Run down to Act I */
            var uHero = clamp(sy / Math.max(1, ms.a1.start), 0, 1);
            actKey = uHero < 0.58 ? "hero" : "act1";
            state.act1Progress = 0;
            state.act2Progress = 0;
            state.act3Morph = 0;
            state.act4ProofProgress = 0;
            state.act4PricingProgress = 0;
            state.act5Progress = 0;

            var cHero = makeCubicControls(pHero, pAct1Arrive, "curve");
            activeGuideCtrl = cHero;
            var ptH = evalCubic(cHero.p0, cHero.c1, cHero.c2, cHero.p1, uHero);
            targetX = ptH.x;
            targetY = ptH.y;
            tangentAngle = ptH.angle;

            if (uHero < 0.05) {
              phaseKey = "idle";
              nextPose = "idle";
              forcedFacing = -1;
            } else {
              phaseKey = "transition";
              nextPose = "run";
            }
          } else if (sy <= ms.a1.end) {
            /* ACT I — 20% Arrive -> 58% Dwell & Kick -> 22% Depart */
            var u1 = clamp((sy - ms.a1.start) / Math.max(1, ms.a1.end - ms.a1.start), 0, 1);
            actKey = "act1";
            state.act2Progress = 0;
            state.act3Morph = 0;
            state.act4ProofProgress = 0;
            state.act4PricingProgress = 0;
            state.act5Progress = 0;

            if (u1 < 0.20) {
              phaseKey = "arrive";
              var aU1 = smoothstep(0, 0.20, u1);
              targetX = lerp(pAct1Arrive.x, pAct1PushStart.x, aU1);
              targetY = lerp(pAct1Arrive.y, pAct1PushStart.y, aU1);
              state.act1Progress = 0;
              nextPose = "run";
              forcedFacing = 1;
            } else if (u1 <= 0.78) {
              phaseKey = "dwell";
              var dU1 = clamp((u1 - 0.20) / 0.58, 0, 1);
              state.act1Progress = dU1;
              targetX = lerp(pAct1PushStart.x, pAct1PushEnd.x, smoothstep(0.18, 0.72, dU1));
              targetY = pAct1PushStart.y;
              nextPose = "kick";
              actPoseProgress = dU1;
              forcedFacing = 1;
            } else {
              phaseKey = "depart";
              var dep1 = smoothstep(0.78, 1.0, u1);
              state.act1Progress = 1;
              targetX = lerp(pAct1PushEnd.x, pAct1Depart.x, dep1);
              targetY = lerp(pAct1PushEnd.y, pAct1Depart.y, dep1);
              nextPose = "run";
              forcedFacing = 1;
            }
          } else if (sy < ms.a2.start) {
            /* Transition Act I -> Act II */
            var u12 = clamp((sy - ms.a1.end) / Math.max(1, ms.a2.start - ms.a1.end), 0, 1);
            actKey = u12 < 0.5 ? "act1" : "act2";
            phaseKey = "transition";
            state.act1Progress = 1;
            state.act2Progress = 0;
            state.act3Morph = 0;
            state.act4ProofProgress = 0;
            state.act4PricingProgress = 0;
            state.act5Progress = 0;

            var c12 = makeCubicControls(pAct1Depart, pAct2Arrive, "curve");
            activeGuideCtrl = c12;
            var pt12 = evalCubic(c12.p0, c12.c1, c12.c2, c12.p1, u12);
            targetX = pt12.x;
            targetY = pt12.y;
            tangentAngle = pt12.angle;
            nextPose = "run";
          } else if (sy <= ms.a2.end) {
            /* ACT II — 20% Arrive -> 58% Dwell & Draft Wireframe -> 22% Depart */
            var u2 = clamp((sy - ms.a2.start) / Math.max(1, ms.a2.end - ms.a2.start), 0, 1);
            actKey = "act2";
            state.act1Progress = 1;
            state.act3Morph = 0;
            state.act4ProofProgress = 0;
            state.act4PricingProgress = 0;
            state.act5Progress = 0;

            if (u2 < 0.20) {
              phaseKey = "arrive";
              var aU2 = smoothstep(0, 0.20, u2);
              var c2a = makeCubicControls(pAct2Arrive, pAct2DraftBase, "arc-hop");
              var pt2a = evalCubic(c2a.p0, c2a.c1, c2a.c2, c2a.p1, aU2);
              targetX = pt2a.x;
              targetY = pt2a.y;
              state.act2Progress = 0;
              nextPose = "run";
              forcedFacing = 1;
            } else if (u2 <= 0.78) {
              phaseKey = "dwell";
              var dU2 = clamp((u2 - 0.20) / 0.58, 0, 1);
              state.act2Progress = dU2;
              targetX = pAct2DraftBase.x;
              /* Subtle vertical drafting sweep along right edge of wireframe */
              targetY = pAct2DraftBase.y - 16 * (1 - dU2);
              nextPose = "build";
              actPoseProgress = dU2;
              forcedFacing = -1;
            } else {
              phaseKey = "depart";
              var dep2 = smoothstep(0.78, 1.0, u2);
              state.act2Progress = 1;
              targetX = lerp(pAct2DraftBase.x, pAct2Depart.x, dep2);
              targetY = lerp(pAct2DraftBase.y, pAct2Depart.y, dep2);
              nextPose = "run";
              forcedFacing = 1;
            }
          } else if (sy < ms.a3.start) {
            /* Transition Act II -> Act III */
            var u23 = clamp((sy - ms.a2.end) / Math.max(1, ms.a3.start - ms.a2.end), 0, 1);
            actKey = u23 < 0.45 ? "act2" : "act3";
            phaseKey = "transition";
            state.act1Progress = 1;
            state.act2Progress = 1;
            state.act3Morph = 0;
            state.act4ProofProgress = 0;
            state.act4PricingProgress = 0;
            state.act5Progress = 0;

            var c23 = makeCubicControls(pAct2Depart, pAct3Uncompressed, "curve");
            activeGuideCtrl = c23;
            var pt23 = evalCubic(c23.p0, c23.c1, c23.c2, c23.p1, u23);
            targetX = pt23.x;
            targetY = pt23.y;
            tangentAngle = pt23.angle;
            nextPose = "run";
          } else if (sy <= ms.a3.end) {
            /* ACT III — 20% Arrive -> 58% Dwell & Brace-Push Mobile Morph -> 22% Depart */
            var u3 = clamp((sy - ms.a3.start) / Math.max(1, ms.a3.end - ms.a3.start), 0, 1);
            actKey = "act3";
            state.act1Progress = 1;
            state.act2Progress = 1;
            state.act4ProofProgress = 0;
            state.act4PricingProgress = 0;
            state.act5Progress = 0;

            if (u3 < 0.20) {
              phaseKey = "arrive";
              var aU3 = smoothstep(0, 0.20, u3);
              targetX = lerp(clampX(pAct3Uncompressed.x + 48), pAct3Uncompressed.x, aU3);
              targetY = morphFloorY;
              state.act3Morph = 0;
              nextPose = "run";
              forcedFacing = -1;
            } else if (u3 <= 0.78) {
              phaseKey = "dwell";
              var dU3 = clamp((u3 - 0.20) / 0.58, 0, 1);
              state.act3Morph = dU3;
              var mVal = smoothstep(0, 1, dU3);
              var curW = lerp(state.morphMaxW, state.morphMinW, mVal);
              targetX = clampX(morphLeft + curW + palmReachPx);
              targetY = morphFloorY;
              nextPose = "brace-push";
              actPoseProgress = dU3;
              forcedFacing = -1;
            } else {
              phaseKey = "depart";
              var dep3 = smoothstep(0.78, 1.0, u3);
              state.act3Morph = 1;
              if (dep3 < 0.28) {
                targetX = pAct3Compressed.x;
                targetY = morphFloorY;
                nextPose = "idle";
                forcedFacing = -1;
              } else {
                var runOut = smoothstep(0.28, 1.0, dep3);
                targetX = lerp(pAct3Compressed.x, pAct3Depart.x, runOut);
                targetY = morphFloorY;
                nextPose = "run";
                forcedFacing = 1;
              }
            }
          } else if (sy < ms.a4.start) {
            /* Transition Act III -> Act IV Zipline Launch */
            var u34 = clamp((sy - ms.a3.end) / Math.max(1, ms.a4.start - ms.a3.end), 0, 1);
            actKey = u34 < 0.45 ? "act3" : "act4";
            phaseKey = "transition";
            state.act1Progress = 1;
            state.act2Progress = 1;
            state.act3Morph = 1;
            state.act4ProofProgress = 0;
            state.act4PricingProgress = 0;
            state.act5Progress = 0;

            var c34 = makeCubicControls(pAct3Depart, pAct4Start, "arc-hop");
            activeGuideCtrl = c34;
            var pt34 = evalCubic(c34.p0, c34.c1, c34.c2, c34.p1, u34);
            targetX = pt34.x;
            targetY = pt34.y;
            tangentAngle = pt34.angle;
            nextPose = "run";
          } else if (sy <= ms.a4.end) {
            /* ACT IV — 16% Arrive -> 68% Dwell & Zipline Across Proof Cards -> 16% Depart */
            var u4 = clamp((sy - ms.a4.start) / Math.max(1, ms.a4.end - ms.a4.start), 0, 1);
            actKey = "act4";
            state.act1Progress = 1;
            state.act2Progress = 1;
            state.act3Morph = 1;
            state.act4PricingProgress = 0;
            state.act5Progress = 0;

            if (u4 < 0.16) {
              phaseKey = "arrive";
              var aU4 = smoothstep(0, 0.16, u4);
              targetX = lerp(clampX(pAct4Start.x - 36), pAct4Start.x, aU4);
              targetY = lerp(pAct4Start.y + 18, pAct4Start.y, aU4);
              state.act4ProofProgress = 0;
              nextPose = "zipline";
              actPoseProgress = 0;
              forcedFacing = 1;
            } else if (u4 <= 0.84) {
              phaseKey = "dwell";
              var dU4 = clamp((u4 - 0.16) / 0.68, 0, 1);
              state.act4ProofProgress = dU4;
              var wirePt = evalCubic(zCtrl.p0, zCtrl.c1, zCtrl.c2, zCtrl.p1, dU4);
              targetX = wirePt.x;
              targetY = wirePt.y + trolleyOffsetPx;
              tangentAngle = wirePt.angle;
              nextPose = "zipline";
              actPoseProgress = dU4;
              forcedFacing = 1;
            } else {
              phaseKey = "depart";
              var dep4 = smoothstep(0.84, 1.0, u4);
              state.act4ProofProgress = 1;
              targetX = lerp(pAct4End.x, clampX(pAct4End.x + (isDesktop ? 24 : 0)), dep4);
              targetY = lerp(pAct4End.y, pAct4End.y + 22, dep4);
              nextPose = "run";
              forcedFacing = 1;
            }
          } else if (sy < ms.act5Start) {
            /* Act IV-B — Glide Past Pricing Cards (Same-Week Edits Badge) */
            var u4b = clamp((sy - ms.a4.end) / Math.max(1, ms.act5Start - ms.a4.end), 0, 1);
            actKey = "act4";
            phaseKey = "transition";
            state.act1Progress = 1;
            state.act2Progress = 1;
            state.act3Morph = 1;
            state.act4ProofProgress = 1;
            state.act4PricingProgress = u4b;
            state.act5Progress = 0;

            var c4b = makeCubicControls(pAct4End, pPricingPass, "curve");
            activeGuideCtrl = c4b;
            var pt4b = evalCubic(c4b.p0, c4b.c1, c4b.c2, c4b.p1, u4b);
            targetX = pt4b.x;
            targetY = pt4b.y;
            tangentAngle = pt4b.angle;
            nextPose = "run";
          } else {
            /* ACT V — Handoff at Contact Form, Flag Plant & Idle Wave */
            var u5 = clamp((sy - ms.act5Start) / Math.max(1, ms.maxScroll - ms.act5Start), 0, 1);
            actKey = "act5";
            state.act1Progress = 1;
            state.act2Progress = 1;
            state.act3Morph = 1;
            state.act4ProofProgress = 1;
            state.act4PricingProgress = 1;
            state.act5Progress = u5;

            var c5 = makeCubicControls(pPricingPass, pAct5Stand, "arc-hop");
            activeGuideCtrl = c5;
            var arriveU5 = smoothstep(0.0, 0.42, u5);
            var pt5 = evalCubic(c5.p0, c5.c1, c5.c2, c5.p1, arriveU5);
            targetX = pt5.x;
            targetY = pt5.y;
            tangentAngle = pt5.angle;

            if (u5 < 0.42) {
              phaseKey = "arrive";
              nextPose = "run";
            } else {
              phaseKey = "dwell";
              nextPose = "lean-wave";
              forcedFacing = -1;
            }
          }

          /* 4. Update fixed viewport-space guide track & Act IV zipline SVG */
          if (trackSvg) {
            trackSvg.setAttribute("viewBox", "0 0 " + vw.toFixed(0) + " " + vh.toFixed(0));
          }
          if (motionPathEl) {
            motionPathEl.setAttribute("d", activeGuideCtrl ? activeGuideCtrl.d : "");
          }
          if (ziplineTrackEl && ziplineActiveEl) {
            var proofVisible =
              rects.proofGrid &&
              rects.proofGrid.bottom > -60 &&
              rects.proofGrid.top < vh + 180;
            if (proofVisible) {
              ziplineTrackEl.setAttribute("d", zCtrl.d);
              ziplineActiveEl.setAttribute("d", zCtrl.d);
              var zLen = approxCubicLength(zCtrl);
              ziplineActiveEl.style.strokeDasharray = zLen.toFixed(1);
              ziplineActiveEl.style.strokeDashoffset = (zLen * (1 - clamp(state.act4ProofProgress, 0, 1))).toFixed(1);
            } else {
              ziplineTrackEl.setAttribute("d", "");
              ziplineActiveEl.setAttribute("d", "");
            }
          }

          /* 5. Apply tight viewport tracking (0.0px drift during sticky dwell) */
          var posBlend = phaseKey === "dwell" ? 1 : 1 - Math.exp(-20 * dt);
          var prevX = state.x;
          var prevY = state.y;
          state.x = lerp(state.x, clamp(targetX, -140, vw + 140), posBlend);
          state.y = lerp(state.y, clamp(targetY, -160, vh + 220), posBlend);

          var moveDist = Math.hypot(state.x - prevX, state.y - prevY);
          var isMoving = Math.abs(state.smoothVel) > 32 || moveDist > 0.7;

          /* Weighty athletic run cadence (~50% calmer than v1, capped against leg flutter) */
          if (nextPose === "run" && isMoving) {
            var phaseStep = Math.min(11.5 * dt, moveDist * (isDesktop ? 0.044 : 0.056));
            state.gaitPhase += phaseStep;
          } else if (nextPose === "run" && !isMoving) {
            nextPose = "idle";
          }

          /* Resolve facing direction */
          if (forcedFacing !== 0) {
            state.facing = forcedFacing;
          } else if (state.smoothVel < -45) {
            state.facing = -1;
          } else if (targetX - prevX < -1.4) {
            state.facing = -1;
          } else if (targetX - prevX > 1.4 || state.smoothVel > 45) {
            state.facing = 1;
          }

          /* Easter egg click/tap wave overrides pose temporarily */
          var nowMs = performance.now();
          if (nowMs < state.easterEggUntil) {
            nextPose = "wave-easter-egg";
          } else {
            setCallout(actKey, storyCopy[actKey] || storyCopy.hero);
          }

          state.act = actKey;
          state.phase = phaseKey;
          state.pose = nextPose;

          /* 6. Critically damped joint interpolation */
          var targetJoints = evaluatePose(nextPose, state.gaitPhase, speedNorm, timeSec, actPoseProgress);
          var jointBlend = 1 - Math.exp(-9.5 * dt);
          var keys = Object.keys(state.joints);
          for (var jk = 0; jk < keys.length; jk++) {
            var prop = keys[jk];
            state.joints[prop] = lerp(state.joints[prop], targetJoints[prop], jointBlend);
          }

          /* Velocity speed lines */
          if (rigSpeedLines) {
            var lineOp =
              nextPose === "run" || nextPose === "zipline"
                ? clamp((speedNorm - 0.34) * 1.25, 0, 0.72)
                : 0;
            rigSpeedLines.setAttribute("opacity", lineOp.toFixed(3));
          }

          updateActProps();
          applyRigTransforms(tangentAngle, rects, vw, vh);
        };

        /* Snap immediately on mount */
        onTick(0, 16.6);
        gsap.ticker.add(onTick);

        window.__stickmanDebug = function () {
          var j = state.joints;
          var svgEl = actorEl.querySelector("svg");
          var sr = svgEl ? svgEl.getBoundingClientRect() : null;
          var hasNaN =
            !Number.isFinite(state.x) ||
            !Number.isFinite(state.y) ||
            Object.keys(j).some(function (k) {
              return !Number.isFinite(j[k]);
            });
          return {
            active: state.active,
            mode: state.mode,
            act: state.act,
            phase: state.phase,
            pose: state.pose,
            x: Math.round(state.x),
            y: Math.round(state.y),
            facing: state.facing,
            pxScale: Number(state.pxScale.toFixed(3)),
            svgRect: sr ? { w: Math.round(sr.width), h: Math.round(sr.height) } : null,
            scrubY: Math.round(scrubProxy.y),
            scrollY: Math.round(window.scrollY || 0),
            hasNaN: hasNaN,
            progress: Number(state.progress.toFixed(3)),
            act1: Number(state.act1Progress.toFixed(3)),
            act2: Number(state.act2Progress.toFixed(3)),
            act3: Number(state.act3Morph.toFixed(3)),
            act4: Number(state.act4ProofProgress.toFixed(3)),
            act5: Number(state.act5Progress.toFixed(3)),
            joints: {
              torso: Math.round(j.torso),
              hipL: Math.round(j.hipL),
              kneeL: Math.round(j.kneeL),
              hipR: Math.round(j.hipR),
              kneeR: Math.round(j.kneeR),
              shR: Math.round(j.shR),
              elbR: Math.round(j.elbR)
            }
          };
        };

        return function () {
          gsap.ticker.remove(onTick);
          ScrollTrigger.removeEventListener("scrollEnd", scrollEndHandler);
          ScrollTrigger.removeEventListener("refresh", refreshHandler);
          if (ro) ro.disconnect();
          clearTimeout(resizeTimer);
          if (scrubTween) scrubTween.kill();
          document.documentElement.classList.remove("js-motion");
        };
      }
    );
  }

  window.GreenwoodStickmanStory = {
    init: createStoryEngine
  };
})();
