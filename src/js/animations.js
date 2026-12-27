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

        // 7. 04 / MY WORK: Scroll-controlled 3D curved wavy project filmstrip (Canvas)
        const workPinWrap = document.getElementById("work-pin-wrap");
        const workStage = document.getElementById("work-carousel-stage");
        const workCanvas = document.getElementById("work-filmstrip-canvas");
        const workCards = gsap.utils.toArray("[data-work-card]");

        if (
          workPinWrap &&
          workStage &&
          workCanvas &&
          workCards.length > 0 &&
          typeof window.ScrollTrigger !== "undefined"
        ) {
          const ctx = workCanvas.getContext("2d");
          const activeTech = document.getElementById("work-active-tech");
          const activeTitle = document.getElementById("work-active-title");
          const activeSlug = document.getElementById("work-active-slug");
          const activeLink = document.getElementById("work-active-link");
          const activeCounter = document.getElementById("work-active-counter");
          const workTicks = gsap.utils.toArray("[data-work-tick]");

          let lastActiveIdx = -1;
          let currentProgress = 0;

          workStage.classList.add("is-canvas-active");

          // Preload project images and pre-render a cached blurred offscreen canvas per slide
          const slides = workCards.map((card) => {
            const domImg = card.querySelector("img");
            const img = new Image();
            img.src = domImg ? domImg.src : "";

            const blurCanvas = document.createElement("canvas");
            const buildBlurCache = () => {
              if (!img.naturalWidth) return;
              // Downscale slightly + single-pass blur once on load (zero runtime filter cost during scroll)
              const bw = Math.min(720, img.naturalWidth);
              const bh = Math.round((bw / img.naturalWidth) * img.naturalHeight);
              blurCanvas.width = bw;
              blurCanvas.height = bh;
              const bctx = blurCanvas.getContext("2d");
              bctx.filter = "blur(5px)";
              bctx.drawImage(img, 0, 0, bw, bh);
              bctx.filter = "none";
            };
            if (img.complete && img.naturalWidth > 0) {
              buildBlurCache();
            } else {
              img.addEventListener("load", buildBlurCache, { once: true });
            }

            return {
              card,
              img,
              blurCanvas,
              href: card.getAttribute("href") || "#",
              title: card.dataset.title || "",
              tech: card.dataset.tech || "",
              slug: card.dataset.slug || "",
            };
          });

          const getParams = () => {
            const vw = window.innerWidth;
            if (vw >= 1024) {
              return {
                cardAngleWidth: 0.74,
                stepAngle: 0.84,
                radiusFactor: 0.62,
                scrollPerCard: 420,
              };
            }
            if (vw >= 768) {
              return {
                cardAngleWidth: 0.86,
                stepAngle: 0.96,
                radiusFactor: 0.60,
                scrollPerCard: 360,
              };
            }
            return {
              cardAngleWidth: 0.96,
              stepAngle: 1.06,
              radiusFactor: 0.56,
              scrollPerCard: 300,
            };
          };

          const resizeCanvas = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            const w = workStage.clientWidth || window.innerWidth;
            const h = workStage.clientHeight || 380;
            workCanvas.width = Math.round(w * dpr);
            workCanvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          };

          const updateMeta = (idx) => {
            if (idx === lastActiveIdx) return;
            lastActiveIdx = idx;
            const slide = slides[idx];
            if (!slide) return;

            if (activeTech) activeTech.textContent = slide.tech;
            if (activeTitle) {
              activeTitle.textContent = slide.title;
              activeTitle.setAttribute("href", slide.href);
            }
            if (activeSlug) activeSlug.textContent = slide.slug;
            if (activeLink) activeLink.setAttribute("href", slide.href);
            if (activeCounter) {
              activeCounter.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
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

          const renderFilmstrip = (progressVal) => {
            currentProgress = Math.max(0, Math.min(slides.length - 1, progressVal));
            const stageW = workStage.clientWidth || window.innerWidth;
            const stageH = workStage.clientHeight || 420;
            const centerX = stageW / 2;
            const centerY = stageH / 2;
            const p = getParams();
            const radiusX = stageW * p.radiusFactor;
            const centerCardW = radiusX * p.cardAngleWidth;
            const baseCardH = Math.min(stageH * 0.88, centerCardW / 1.95);
            const numSlices = 68;

            ctx.clearRect(0, 0, stageW, stageH);

            // Sort slides back-to-front by distance from active center
            const order = slides
              .map((s, i) => ({ s, i, dist: Math.abs(i - currentProgress) }))
              .sort((a, b) => b.dist - a.dist);

            order.forEach(({ s, i, dist }) => {
              if (!s.img.complete || s.img.naturalWidth === 0) return;

              const thetaCenter = (i - currentProgress) * p.stepAngle;
              if (Math.abs(thetaCenter) > 1.75) return;

              const alpha = Math.max(0.16, 1 - Math.pow(Math.min(1, Math.abs(thetaCenter) / 1.55), 2.1) * 0.84);
              const useBlur = dist >= 0.4 && s.blurCanvas.width > 0;
              const source = useBlur ? s.blurCanvas : s.img;
              const srcW = useBlur ? s.blurCanvas.width : s.img.naturalWidth;
              const srcH = useBlur ? s.blurCanvas.height : s.img.naturalHeight;

              ctx.save();
              ctx.globalAlpha = alpha;

              for (let k = 0; k < numSlices; k++) {
                const t = k / (numSlices - 1) - 0.5;
                const theta = thetaCenter + t * p.cardAngleWidth;
                if (Math.abs(theta) > 1.52) continue;

                const cosT = Math.max(0, Math.cos(theta));
                const screenX = centerX + Math.sin(theta) * radiusX;
                const sliceW = Math.max(1.5, cosT * (p.cardAngleWidth / numSlices) * radiusX + 2.0);

                // Keep active center flat & rectangular; smoothly curve outer side cards into a wavy ribbon
                const absTheta = Math.abs(theta);
                const sideBlend = Math.max(0, (absTheta - 0.22) / 1.25);
                const curvedH = baseCardH * (1 - 0.72 * Math.pow(sideBlend, 1.35));
                const waveOffset = Math.sin(theta * 2.2) * (stageH * 0.032) * Math.min(1, sideBlend * 1.6);
                const topY = centerY - curvedH / 2 + waveOffset;

                const sx = (k / numSlices) * srcW;
                const sw = srcW / numSlices;

                ctx.drawImage(
                  source,
                  sx,
                  0,
                  sw,
                  srcH,
                  screenX - sliceW / 2,
                  topY,
                  sliceW,
                  curvedH
                );

                // Subtle top & bottom border highlight on the curved ribbon
                ctx.fillStyle = dist < 0.35 ? "rgba(200, 255, 0, 0.5)" : "rgba(36, 36, 36, 0.9)";
                ctx.fillRect(screenX - sliceW / 2, topY, sliceW, 1.2);
                ctx.fillRect(screenX - sliceW / 2, topY + curvedH - 1.2, sliceW, 1.2);
              }

              ctx.restore();
            });

            // Side edge vignette fading smoothly into #0a0a0a
            const vigW = Math.min(140, stageW * 0.14);
            const leftGrad = ctx.createLinearGradient(0, 0, vigW, 0);
            leftGrad.addColorStop(0, "#0a0a0a");
            leftGrad.addColorStop(1, "rgba(10, 10, 10, 0)");
            ctx.fillStyle = leftGrad;
            ctx.fillRect(0, 0, vigW, stageH);

            const rightGrad = ctx.createLinearGradient(stageW - vigW, 0, stageW, 0);
            rightGrad.addColorStop(0, "rgba(10, 10, 10, 0)");
            rightGrad.addColorStop(1, "#0a0a0a");
            ctx.fillStyle = rightGrad;
            ctx.fillRect(stageW - vigW, 0, vigW, stageH);

            updateMeta(Math.round(currentProgress));
          };

          resizeCanvas();
          renderFilmstrip(0);

          slides.forEach((s) => {
            if (!s.img.complete) {
              s.img.addEventListener("load", () => renderFilmstrip(currentProgress), { once: true });
            }
          });

          const workST = window.ScrollTrigger.create({
            trigger: workPinWrap,
            start: "top top",
            end: () => `+=${(slides.length - 1) * getParams().scrollPerCard}`,
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              renderFilmstrip(self.progress * (slides.length - 1));
            },
            onRefresh: (self) => {
              resizeCanvas();
              renderFilmstrip(self.progress * (slides.length - 1));
            },
          });

          workTicks.forEach((tick, idx) => {
            tick.addEventListener("click", () => {
              const targetY =
                workST.start +
                (idx / (slides.length - 1)) * (workST.end - workST.start);
              window.scrollTo({ top: targetY, behavior: "smooth" });
            });
          });

          // Click center card to open detail page, or side area to scroll toward prev/next
          workCanvas.addEventListener("click", (e) => {
            const rect = workCanvas.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width - 0.5;
            const activeIdx = Math.round(currentProgress);
            if (Math.abs(relX) < 0.24) {
              const target = slides[activeIdx];
              if (target && target.href) {
                window.location.href = target.href;
              }
            } else {
              const nextIdx = Math.max(0, Math.min(slides.length - 1, activeIdx + (relX > 0 ? 1 : -1)));
              const targetY =
                workST.start +
                (nextIdx / (slides.length - 1)) * (workST.end - workST.start);
              window.scrollTo({ top: targetY, behavior: "smooth" });
            }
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
