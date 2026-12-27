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

        // 7. 04 / MY WORK: Scroll-controlled 3D curved project filmstrip
        const workPinWrap = document.getElementById("work-pin-wrap");
        const workStage = document.getElementById("work-carousel-stage");
        const workCards = gsap.utils.toArray("[data-work-card]");

        if (workPinWrap && workStage && workCards.length > 0 && typeof window.ScrollTrigger !== "undefined") {
          const activeTech = document.getElementById("work-active-tech");
          const activeTitle = document.getElementById("work-active-title");
          const activeSlug = document.getElementById("work-active-slug");
          const activeLink = document.getElementById("work-active-link");
          const activeCounter = document.getElementById("work-active-counter");
          const workTicks = gsap.utils.toArray("[data-work-tick]");

          let lastActiveIdx = -1;

          const getParams = () => {
            const vw = window.innerWidth;
            const stageW = workStage.clientWidth || vw;
            if (vw >= 1024) {
              return {
                spacingX: Math.min(stageW * 0.43, 560),
                depthZ: 240,
                maxAngle: 32,
                scaleStep: 0.16,
                maxBlur: 6,
                scrollPerCard: 520,
              };
            }
            if (vw >= 768) {
              return {
                spacingX: stageW * 0.62,
                depthZ: 160,
                maxAngle: 26,
                scaleStep: 0.18,
                maxBlur: 4,
                scrollPerCard: 440,
              };
            }
            return {
              spacingX: stageW * 0.78,
              depthZ: 110,
              maxAngle: 20,
              scaleStep: 0.18,
              maxBlur: 2.5,
              scrollPerCard: 360,
            };
          };

          const updateMeta = (idx) => {
            if (idx === lastActiveIdx) return;
            lastActiveIdx = idx;
            const card = workCards[idx];
            if (!card) return;

            const href = card.getAttribute("href") || "#";
            if (activeTech) activeTech.textContent = card.dataset.tech || "";
            if (activeTitle) {
              activeTitle.textContent = card.dataset.title || "";
              activeTitle.setAttribute("href", href);
            }
            if (activeSlug) activeSlug.textContent = card.dataset.slug || "";
            if (activeLink) activeLink.setAttribute("href", href);
            if (activeCounter) {
              activeCounter.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(workCards.length).padStart(2, "0")}`;
            }

            workTicks.forEach((tick, tIdx) => {
              if (tIdx === idx) {
                tick.classList.remove("bg-border-subtle");
                tick.classList.add("bg-accent");
              } else {
                tick.classList.remove("bg-accent");
                tick.classList.add("bg-border-subtle");
              }
            });
          };

          const updateCarousel = (progressVal) => {
            const p = getParams();
            const clamped = Math.max(0, Math.min(workCards.length - 1, progressVal));
            const activeIdx = Math.round(clamped);

            workCards.forEach((card, i) => {
              const d = i - clamped;
              const absD = Math.abs(d);

              // Curved cylindrical arc along X, Z, and Y-rotation
              const x = d * p.spacingX * (1 - 0.08 * Math.min(absD, 2.5));
              const z = -Math.pow(absD, 1.35) * p.depthZ;
              const rotationY = Math.max(-52, Math.min(52, -d * p.maxAngle));
              const scale = Math.max(0.54, 1 - absD * p.scaleStep);
              const opacity = Math.max(0.12, 1 - absD * 0.28);
              const blur = Math.min(p.maxBlur, absD * (p.maxBlur / 2.4));
              const zIndex = Math.round(50 - absD * 10);

              card.classList.toggle("is-active", absD < 0.45);

              gsap.set(card, {
                xPercent: -50,
                yPercent: -50,
                x,
                z,
                rotationY,
                scale,
                opacity,
                zIndex,
                filter: blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : "none",
              });
            });

            updateMeta(activeIdx);
          };

          updateCarousel(0);

          const workST = window.ScrollTrigger.create({
            trigger: workPinWrap,
            start: "top top",
            end: () => `+=${(workCards.length - 1) * getParams().scrollPerCard}`,
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              updateCarousel(self.progress * (workCards.length - 1));
            },
            onRefresh: (self) => {
              updateCarousel(self.progress * (workCards.length - 1));
            },
          });

          workTicks.forEach((tick, idx) => {
            tick.addEventListener("click", () => {
              const targetY =
                workST.start +
                (idx / (workCards.length - 1)) * (workST.end - workST.start);
              window.scrollTo({ top: targetY, behavior: "smooth" });
            });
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
