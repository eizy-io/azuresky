import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const motionSelectors = [
  "[data-motion-reveal]",
  "[data-motion-stagger]",
  "[data-motion-parallax]",
  "[data-motion-disclosure]",
  "[data-footer-reveal]",
].join(", ");

function revealOnScroll(elements: HTMLElement[], context: gsap.Context) {
  const belowViewport = elements.filter(
    (element) => element.getBoundingClientRect().top > window.innerHeight * 0.9,
  );
  if (!belowViewport.length) return;

  gsap.set(belowViewport, { opacity: 0.42, y: 36 });
  ScrollTrigger.batch(belowViewport, {
    start: "top 89%",
    interval: 0.12,
    batchMax: 4,
    once: true,
    onEnter: (batch) => {
      context.add(() => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.74,
          ease: "power3.out",
          stagger: 0.085,
          clearProps: "opacity,transform",
        });
      });
    },
  });
}

function parallaxOnScroll(viewport: HTMLElement) {
  const media = viewport.querySelector("[data-motion-media], img");
  if (!media) return;

  gsap.fromTo(media, { yPercent: -5, scale: 1.13 }, {
    yPercent: 5,
    scale: 1.13,
    ease: "none",
    scrollTrigger: {
      trigger: viewport,
      start: "clamp(top bottom)",
      end: "clamp(bottom top)",
      scrub: 0.3,
    },
  });
}

function animateDisclosure(details: HTMLDetailsElement, context: gsap.Context) {
  const content = details.querySelector("[data-motion-details]");
  if (!content) return;

  const handleToggle = () => {
    if (!details.open) return;

    context.add(() => {
      gsap.fromTo(content, { opacity: 0.42, y: 12 }, {
        opacity: 1,
        y: 0,
        duration: 0.32,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "opacity,transform",
      });
    });
  };

  details.addEventListener("toggle", handleToggle);
  return () => details.removeEventListener("toggle", handleToggle);
}

function uncoverFooter(footer: HTMLElement) {
  const inner = footer.querySelector("[data-footer-inner]");
  if (!inner) return;

  gsap.fromTo(inner, { opacity: 0.14, yPercent: 34 }, {
    opacity: 1,
    yPercent: 0,
    ease: "none",
    scrollTrigger: {
      trigger: footer,
      start: "clamp(top bottom)",
      end: "clamp(top 38%)",
      scrub: 0.38,
    },
  });
}

function registerElement(element: HTMLElement) {
  return gsap.context((context) => {
    if (element.hasAttribute("data-motion-reveal")) revealOnScroll([element], context);
    if (element.hasAttribute("data-motion-stagger")) {
      const children = Array.from(element.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
      revealOnScroll(children, context);
    }
    if (element.hasAttribute("data-motion-parallax")) parallaxOnScroll(element);
    if (element.hasAttribute("data-footer-reveal")) uncoverFooter(element);
    if (element instanceof HTMLDetailsElement && element.hasAttribute("data-motion-disclosure")) {
      return animateDisclosure(element, context);
    }
  }, element);
}

function containsMotionTarget(node: Node) {
  return node instanceof Element && (node.matches(motionSelectors) || Boolean(node.querySelector(motionSelectors)));
}

export function startSiteMotion() {
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    autoRaf: false,
    autoResize: false,
    lerp: 0.105,
    syncTouch: false,
    stopInertiaOnNavigate: true,
  });
  const motion = new Map<HTMLElement, gsap.Context>();
  let frame = 0;

  const advanceScroll = (time: number) => lenis.raf(time * 1000);
  const cancelInertiaForFragment = (event: MouseEvent) => {
    if (event.target instanceof Element && event.target.closest('a[href^="#"]') && lenis.isScrolling === "smooth") {
      lenis.stop();
      lenis.start();
    }
  };

  const refresh = () => {
    frame = 0;

    for (const [element, context] of motion) {
      if (!element.isConnected) {
        context.revert();
        motion.delete(element);
      }
    }

    for (const element of document.querySelectorAll<HTMLElement>(motionSelectors)) {
      if (!motion.has(element) && element.getClientRects().length) {
        motion.set(element, registerElement(element));
      }
    }

    lenis.resize();
    ScrollTrigger.refresh();
  };

  const scheduleRefresh = () => {
    if (!frame) frame = window.requestAnimationFrame(refresh);
  };

  const changes = new MutationObserver((records) => {
    // React can move streamed content out of its hidden transport container after hydration.
    if (records.some(({ addedNodes, removedNodes }) => (
      Array.from(addedNodes).some(containsMotionTarget) || Array.from(removedNodes).some(containsMotionTarget)
    ))) scheduleRefresh();
  });
  const layout = new ResizeObserver(scheduleRefresh);

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(advanceScroll);
  gsap.ticker.lagSmoothing(0);
  document.addEventListener("click", cancelInertiaForFragment, true);
  changes.observe(document.body, { childList: true, subtree: true });
  layout.observe(document.body);
  scheduleRefresh();

  return () => {
    if (frame) window.cancelAnimationFrame(frame);
    layout.disconnect();
    changes.disconnect();
    document.removeEventListener("click", cancelInertiaForFragment, true);
    motion.forEach((context) => context.revert());
    gsap.ticker.remove(advanceScroll);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
  };
}
