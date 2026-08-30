/**
 * Central GSAP setup file — registers all plugins once.
 * Re-triggers animations when user scrolls back up (toggleActions).
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ScrollTrigger defaults — animate on scroll down AND re-animate when scrolling back!
ScrollTrigger.defaults({
  toggleActions: 'play reverse play reverse',
  markers: false,
});

export { gsap, ScrollTrigger };
