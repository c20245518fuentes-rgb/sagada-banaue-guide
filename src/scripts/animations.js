import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let motionContext;

export function cleanupAnimations() {
  motionContext?.revert();
  motionContext = undefined;
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  gsap.killTweensOf("*");
}

export function initAnimations() {
  cleanupAnimations();

  motionContext = gsap.context(() => {
    const reducedMotion = gsap.matchMedia();

    reducedMotion.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(".hero-content > *, .page-header, .reveal, .scrub-progress", {
        opacity: 1,
        y: 0,
        clearProps: "all",
      });
    });

    reducedMotion.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = document.querySelector(".hero-content");
      if (hero) {
        gsap.timeline({ defaults: { ease: "power3.out" } }).from(".hero-content > *", {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.15,
        });
      }

      const pageHeader = document.querySelector(".page-header");
      if (pageHeader) {
        gsap.from(pageHeader, {
          y: -30,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
        });
      }

      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });

      const scrubBar = document.querySelector(".scrub-progress");
      if (scrubBar) {
        gsap.to(scrubBar, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
          },
        });
      }

      ScrollTrigger.refresh();
    });
  });
}
