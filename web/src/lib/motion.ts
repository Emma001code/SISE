import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Start and finish at rest, including when a filter moves existing cards.
export const revealStart = "top 84%";
export const revealEase = "sine.inOut";

export { gsap, ScrollTrigger };
