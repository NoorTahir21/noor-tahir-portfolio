/**
 * GSAP & ScrollTrigger animation controller.
 * Matches original Framer portfolio ambient, marquee, IDE, radar, and signal animations.
 */

let animationContext = null;

export function initAnimations() {
  if (typeof window.gsap === "undefined") {
    console.warn("GSAP not loaded.");
    return;
  }

  const gsap = window.gsap;

  if (typeof window.ScrollTrigger !== "undefined") {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  if (animationContext) {
    animationContext.revert();
    animationContext = null;
  }

  const mm = gsap.matchMedia();

  mm.add(
    {
      reduceMotion: "(prefers-reduced-motion: reduce)",
      desktop: "(min-width: 810px)",
      mobile: "(max-width: 809px)",
    },
    (context) => {
      const { reduceMotion, desktop } = context.conditions;
      if (reduceMotion) {
        return;
      }

      animationContext = gsap.context(() => {
        // 0. Hero entrance: typewriter name + portrait slide-in from right
        const nameEl = document.getElementById("hero-name-text");
        const cursorEl = document.getElementById("hero-name-cursor");
        if (nameEl) {
          const fullText = nameEl.dataset.text || nameEl.textContent || "NOOR TAHIR";
          const typer = { count: 0 };
          nameEl.textContent = "";
          gsap.to(typer, {
            count: fullText.length,
            duration: 0.9,
            delay: 0.15,
            ease: "none",
            onUpdate: () => {
              nameEl.textContent = fullText.slice(0, Math.round(typer.count));
            },
          });
        }
        if (cursorEl) {
          gsap.to(cursorEl, {
            opacity: 0,
            duration: 0.55,
            repeat: -1,
            yoyo: true,
            ease: "steps(1)",
          });
        }

        const heroPortrait = document.getElementById("hero-portrait-wrap");
        if (heroPortrait) {
          gsap.from(heroPortrait, {
            x: 80,
            opacity: 0,
            duration: 0.9,
            delay: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }

        // 1. Hero ambient drifting particle stars
        const particles = gsap.utils.toArray("#hero-particles [data-particle]");
        particles.forEach((dot, idx) => {
          gsap.to(dot, {
            x: (idx % 2 === 0 ? 1 : -1) * (10 + (idx % 4) * 5),
            y: (idx % 3 === 0 ? -1 : 1) * (12 + (idx % 3) * 6),
            opacity: 0.15 + (idx % 4) * 0.15,
            duration: 4.5 + (idx % 3) * 1.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        // 2. Signal line pulses (Hero DEV, Service 2 API, Footer DEV)
        const pulses = gsap.utils.toArray(".signal-pulse");
        pulses.forEach((pulse, idx) => {
          gsap.fromTo(
            pulse,
            { x: 0 },
            {
              x: () => (pulse.parentElement ? pulse.parentElement.offsetWidth : 120) + 40,
              duration: 2.2,
              repeat: -1,
              ease: "none",
              delay: (idx % 3) * 0.55,
              repeatRefresh: true,
            }
          );
        });

        // 3. Expertise horizontal platform marquee (Desktop/Laptop only >= 810px)
        const platformTrack = document.getElementById("platform-marquee-track");
        if (desktop && platformTrack) {
          gsap.to(platformTrack, {
            xPercent: -50,
            duration: 18,
            ease: "none",
            repeat: -1,
          });
        }

        // 4. Service 1: IDE code vertical continuous scroll
        const ideTrack = document.getElementById("ide-code-track");
        if (ideTrack) {
          gsap.to(ideTrack, {
            yPercent: -50,
            duration: 12,
            ease: "none",
            repeat: -1,
          });
        }

        // 5. Service 3: Rotating circular radar sweep
        const radarSweep = document.getElementById("radar-sweep");
        if (radarSweep) {
          gsap.to(radarSweep, {
            rotation: 360,
            svgOrigin: "60 60",
            duration: 4,
            ease: "none",
            repeat: -1,
          });
        }

        // 6. Service 3: Vertical optimization pills marquee
        const optTrack = document.getElementById("optimization-marquee-track");
        if (optTrack) {
          gsap.to(optTrack, {
            yPercent: -50,
            duration: 14,
            ease: "none",
            repeat: -1,
          });
        }
      });

      return () => {
        if (animationContext) {
          animationContext.revert();
          animationContext = null;
        }
      };
    }
  );
}
