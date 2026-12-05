"use client";

import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useMotion } from "@/lib/motion";

// SplitText masks clip at the line box, which cuts off g, p, y descenders in tight
// display leading. Pad each mask downward and pull the next line back up by the same amount.
function roomForDescenders(masks: Element[]) {
  gsap.set(masks, { paddingBottom: "0.24em", marginBottom: "-0.24em" });
}

// All scroll choreography in one place. Runs only when motion is on and is fully
// reverted when the visitor switches to --no-anime, so content never depends on it.
export function ScrollFx() {
  const motion = useMotion();

  useGSAP(
    () => {
      if (!motion) return;

      // Hero headline: characters punch up from below a mask.
      const head = document.querySelector<HTMLElement>("[data-hero-title]");
      if (head) {
        SplitText.create(head, {
          type: "words,chars",
          mask: "words",
          aria: "auto",
          autoSplit: true,
          onSplit(self) {
            roomForDescenders(self.masks);
            return gsap.from(self.chars, {
              yPercent: 110,
              rotate: 8,
              duration: 0.7,
              ease: "back.out(2.2)",
              stagger: 0.018,
              delay: 0.15,
            });
          },
        });
      }
      gsap.from("[data-hero-pop]", {
        y: 24,
        autoAlpha: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.55,
      });
      gsap.from("[data-hero-sfx]", {
        scale: 2.6,
        rotate: -18,
        autoAlpha: 0,
        duration: 0.55,
        ease: "expo.out",
        delay: 0.9,
      });
      gsap.to("[data-hero-sfx]", {
        yPercent: -40,
        ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
      });

      // Chapter title cards: impact frame, SFX slam, speed-line burst, title rise.
      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((card) => {
        const sfx = card.querySelector("[data-chapter-sfx]");
        const lines = card.querySelectorAll(".speed-fx");
        const title = card.querySelector<HTMLElement>("[data-chapter-title]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: card, start: "top 78%", once: true },
        });
        tl.call(() => card.classList.add("is-impact"))
          .from(lines, { scale: 0.4, autoAlpha: 0, duration: 0.35, ease: "expo.out" }, 0)
          .from(sfx, { scale: 3, rotate: -20, autoAlpha: 0, duration: 0.45, ease: "back.out(3)" }, 0.02)
          .call(() => card.classList.remove("is-impact"), [], 0.16);
        if (title) {
          const split = SplitText.create(title, { type: "words,chars", mask: "chars", aria: "auto" });
          roomForDescenders(split.masks);
          tl.from(split.chars, { yPercent: 100, duration: 0.5, ease: "power4.out", stagger: 0.025 }, 0.12);
        }
        // small drift only: the card clips its overflow, and a big travel crops the SFX
        gsap.fromTo(sfx, { yPercent: 7 }, {
          yPercent: -7,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // Panels drop in like they're being laid onto the page.
      const panels = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      const below = panels.filter((p) => p.getBoundingClientRect().top > window.innerHeight * 0.95);
      gsap.set(below, { autoAlpha: 0, y: 70, rotate: () => gsap.utils.random(-2.5, 2.5) });
      ScrollTrigger.batch(below, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            rotate: 0,
            duration: 0.75,
            ease: "back.out(1.6)",
            stagger: 0.09,
            overwrite: true,
          }),
      });

      // 4-koma strip: panels tick in one after another.
      gsap.from("[data-koma] > *", {
        x: -30,
        autoAlpha: 0,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: "[data-koma-strip]", start: "top 80%", once: true },
      });

      // Touch screens have no hover, so project shots print in colour once they scroll into view.
      if (window.matchMedia("(hover: none)").matches) {
        gsap.utils.toArray<HTMLElement>(".work-card").forEach((card) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 70%",
            end: "bottom 30%",
            toggleClass: "is-inview",
          });
        });
      }

      // Big contact line.
      const big = document.querySelector<HTMLElement>("[data-big-line]");
      if (big) {
        const split = SplitText.create(big, { type: "words,chars", mask: "chars", aria: "auto" });
        roomForDescenders(split.masks);
        gsap.from(split.chars, {
          yPercent: 120,
          rotate: 12,
          stagger: 0.03,
          duration: 0.6,
          ease: "back.out(2.5)",
          scrollTrigger: { trigger: big, start: "top 85%", once: true },
        });
      }

      // Reading-progress ink bar under the nav.
      gsap.to("[data-progress]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
      });

      ScrollTrigger.refresh();
    },
    { dependencies: [motion], revertOnUpdate: true },
  );

  return (
    <div
      aria-hidden
      data-progress
      className="fx-only pointer-events-none fixed left-0 top-0 z-50 h-[4px] w-full origin-left scale-x-0 bg-red"
    />
  );
}
