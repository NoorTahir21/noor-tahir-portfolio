import { mkdirSync, copyFileSync } from "node:fs";
import { resolve } from "node:path";

const vendorDir = resolve("dist/vendor");
mkdirSync(vendorDir, { recursive: true });

copyFileSync(
  resolve("node_modules/gsap/dist/gsap.min.js"),
  resolve(vendorDir, "gsap.min.js")
);
copyFileSync(
  resolve("node_modules/gsap/dist/ScrollTrigger.min.js"),
  resolve(vendorDir, "ScrollTrigger.min.js")
);

console.log("Copied GSAP and ScrollTrigger to dist/vendor/");
