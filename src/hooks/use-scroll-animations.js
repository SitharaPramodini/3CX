import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Elements opt in through data attributes rather than refs, so markup stays
   readable and a section can be reordered without rewiring anything:

     data-anim="heading"       fade + rise once the block scrolls into view
     data-anim="stagger"       same, applied to each child in sequence
     data-anim="hero-media"    slow parallax drift behind the hero copy
     data-anim="hero-copy"     hero text drifts up and dims as it leaves

   Reveals are built as set() + to(), never from(). A from() tween carries
   immediateRender, and ScrollTrigger.refresh() re-renders those back to their
   start values - which silently resets an already-played reveal to opacity 0
   and leaves it there, because its trigger is long past and never re-fires.
   A to() tween is not re-rendered on refresh, so a reveal stays revealed. */

const START = "top 85%";
const EASE = "power3.out";

// Scrolling back up past a reveal plays it backwards. Set to false to make
// reveals play once and stay put.
const REVERSE_ON_SCROLL_UP = true;

const TOGGLE = REVERSE_ON_SCROLL_UP ? "play none none reverse" : "play none none none";

export function useScrollAnimations() {
  const scope = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // gsap.context scopes selector strings passed to gsap methods, but not
      // gsap.utils.toArray - so query off the scope element explicitly.
      const find = (sel) => Array.from(scope.current.querySelectorAll(sel));

      // The whole reveal layer is gated on prefers-reduced-motion. For anyone
      // who opts out, matchMedia never runs the callback, nothing is ever set
      // to opacity 0, and the page renders as plain static content.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const reveal = (targets, trigger, vars) => {
          gsap.set(targets, { opacity: 0, y: vars.y });
          gsap.to(targets, {
            opacity: 1,
            y: 0,
            duration: vars.duration,
            ease: EASE,
            stagger: vars.stagger,
            overwrite: "auto",
            scrollTrigger: { trigger, start: START, toggleActions: TOGGLE },
          });
        };

        find("[data-anim='heading']").forEach((el) => reveal(el, el, { y: 40, duration: 0.8 }));

        find("[data-anim='stagger']").forEach((group) => {
          const items = Array.from(group.children);
          if (items.length) {
            reveal(items, group, { y: 48, duration: 0.7, stagger: 0.08 });
          }
        });

        const hero = scope.current.querySelector("[data-anim='hero']");
        if (!hero) return;

        // scrub ties progress to the scrollbar, so both of these run forwards
        // on the way down and backwards on the way up.
        const drift = (el, vars) => {
          if (!el) return;
          gsap.to(el, {
            ...vars,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        };

        drift(hero.querySelector("[data-anim='hero-media']"), {
          yPercent: 18,
          scale: 1.12,
        });
        drift(hero.querySelector("[data-anim='hero-copy']"), {
          yPercent: 14,
          opacity: 0.15,
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return scope;
}

/* Lazy images and the FAQ accordion both change page height after ScrollTrigger
   has measured it, which leaves every trigger below them firing at the wrong
   scroll position. Batched to one re-measure per frame, so six screenshots
   landing at once do not trigger six full-page layout reads. */
let queued = false;

export const refreshScrollTriggers = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    ScrollTrigger.refresh();
  });
};
