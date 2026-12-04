import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

const motionSelectors = [
  "[data-motion-text]",
  "[data-motion-reveal]",
  "[data-motion-stagger]",
  "[data-motion-parallax]",
  "[data-motion-gallery-reveal]",
  "[data-motion-foliage]",
  "[data-motion-location-map]",
  "[data-motion-disclosure]",
  "[data-footer-reveal]",
].join(", ");

function revealTextOnScroll(heading: HTMLElement) {
  if (heading.getBoundingClientRect().top <= window.innerHeight * 0.94) return;

  let split: SplitText | undefined;
  const trigger = ScrollTrigger.create({
    trigger: heading,
    start: "top 96%",
    once: true,
    onEnter() {
      split = SplitText.create(heading, {
        type: "lines",
        tag: "span",
        mask: "lines",
        linesClass: "text-reveal-line",
        autoSplit: true,
        onSplit(lines) {
          return gsap.from(lines.lines, {
            yPercent: 90,
            opacity: 0,
            duration: 1.15,
            stagger: 0.085,
            ease: "power3.out",
            onComplete: () => lines.revert(),
          });
        },
      });
    },
  });

  return () => {
    trigger.kill();
    split?.revert();
  };
}

function revealOnScroll(elements: HTMLElement[], context: gsap.Context) {
  const belowViewport = elements.filter(
    (element) => element.getBoundingClientRect().top > window.innerHeight * 0.9,
  );
  if (!belowViewport.length) return;

  gsap.set(belowViewport, { y: 36 });
  ScrollTrigger.batch(belowViewport, {
    start: "top 89%",
    interval: 0.12,
    batchMax: 4,
    once: true,
    onEnter: (batch) => {
      context.add(() => {
        gsap.to(batch, {
          y: 0,
          duration: 0.74,
          ease: "power3.out",
          stagger: 0.085,
          clearProps: "transform",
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
      scrub: true,
    },
  });
}

function openGalleryFrame(frame: HTMLElement) {
  const { top, height } = frame.getBoundingClientRect();
  if (top + height / 2 <= window.innerHeight * 0.84) return;

  const opensUp = frame.dataset.motionGalleryReveal === "up";
  const clipped = opensUp ? "inset(50% 0% 0% 0%)" : "inset(0% 0% 50% 0%)";
  const image = frame.querySelector("img");

  const reveal = gsap.timeline({
    defaults: { duration: 1.4, ease: "sine.inOut" },
    scrollTrigger: {
      trigger: frame,
      start: "center 84%",
      once: true,
    },
  }).fromTo(frame, { clipPath: clipped }, { clipPath: "inset(0% 0% 0% 0%)" });

  if (image) {
    reveal.fromTo(image, { yPercent: opensUp ? 4 : 2, scale: opensUp ? 1.1 : 1.06 }, {
      yPercent: 0,
      scale: 1,
      clearProps: "transform",
    }, 0);
  }
}

function revealFoliage(figure: HTMLElement) {
  const leaf = figure.querySelector("[data-motion-foliage-media]");
  if (!leaf) return;

  gsap.fromTo(leaf, { opacity: 0, y: 18, scale: 0.96 }, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 1.35,
    ease: "sine.inOut",
    scrollTrigger: {
      trigger: figure,
      start: "top 84%",
      once: true,
    },
  });
}

function drawLocationRoute(track: HTMLElement) {
  const panel = track.querySelector<HTMLElement>("[data-location-panel]");
  const map = track.querySelector<HTMLElement>("[data-location-map]");
  if (!panel || !map) return;

  const route = map.querySelector<SVGGElement>("[data-location-route]");
  const halo = map.querySelector<SVGCircleElement>("[data-location-halo]");
  if (!route || !halo) return;

  const layout = gsap.matchMedia();
  layout.add("(scripting: enabled) and (min-height: 480px)", () => {
    const pinnedBottom = () => {
      const pinned = getComputedStyle(panel).position === "sticky" ? panel : map;
      return pinned.getBoundingClientRect().height + Number.parseFloat(getComputedStyle(pinned).top);
    };

    gsap.timeline({
      scrollTrigger: {
        trigger: track,
        // The track stays in flow while its panel is pinned, including during a refresh.
        start: () => `bottom ${pinnedBottom() + Number.parseFloat(getComputedStyle(track, "::after").height)}px`,
        end: () => `bottom ${pinnedBottom()}px`,
        scrub: true,
      },
    })
      .fromTo(route, { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, autoRound: false, duration: 0.9, ease: "sine.inOut",
      })
      .fromTo(halo, { scale: 0.8, opacity: 0.15, transformOrigin: "center" }, {
        scale: 1, opacity: 0.52, duration: 0.15, ease: "power2.out",
      }, 0.85);
  });

  return () => layout.revert();
}

function animateDisclosure(details: HTMLDetailsElement, context: gsap.Context) {
  const content = details.querySelector("[data-motion-details]");
  if (!content) return;

  const handleToggle = () => {
    if (!details.open) return;

    context.add(() => {
      gsap.fromTo(content, { y: 15 }, {
        y: 0,
        duration: 0.32,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "transform",
      });
    });
  };

  details.addEventListener("toggle", handleToggle);
  return () => details.removeEventListener("toggle", handleToggle);
}

function uncoverFooter(footer: HTMLElement) {
  const frame = footer.querySelector("[data-footer-frame]");
  if (!frame) return;

  function revealDistance() {
    const { bottom, height } = footer.getBoundingClientRect();
    const availableScroll = bottom + window.scrollY - window.innerHeight;
    const headerHeight = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;

    // Finish uncovering tall footers before their first content can scroll behind the header.
    return Math.max(0, Math.min(height, availableScroll, window.innerHeight - headerHeight));
  }

  gsap.fromTo(frame, { y: () => -revealDistance() }, {
    y: 0,
    ease: "none",
    scrollTrigger: {
      trigger: footer,
      start: "clamp(top bottom)",
      end: () => `+=${revealDistance()}`,
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
}

function registerElement(element: HTMLElement) {
  return gsap.context((context) => {
    if (element.hasAttribute("data-motion-text")) return revealTextOnScroll(element);
    if (element.hasAttribute("data-motion-reveal")) revealOnScroll([element], context);
    if (element.hasAttribute("data-motion-stagger")) {
      const children = Array.from(element.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
      revealOnScroll(children, context);
    }
    if (element.hasAttribute("data-motion-parallax")) parallaxOnScroll(element);
    if (element.hasAttribute("data-motion-gallery-reveal")) openGalleryFrame(element);
    if (element.hasAttribute("data-motion-foliage")) revealFoliage(element);
    if (element.hasAttribute("data-motion-location-map")) return drawLocationRoute(element);
    if (element.hasAttribute("data-footer-reveal")) uncoverFooter(element);
    if (element instanceof HTMLDetailsElement && element.hasAttribute("data-motion-disclosure")) {
      return animateDisclosure(element, context);
    }
  }, element);
}

function containsMotionTarget(node: Node) {
  return node instanceof Element && (node.matches(motionSelectors) || Boolean(node.querySelector(motionSelectors)));
}

export function startScrollEffects() {
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const motion = new Map<HTMLElement, gsap.Context>();
  let frame = 0;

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

    ScrollTrigger.refresh(true);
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

  changes.observe(document.body, { childList: true, subtree: true });
  layout.observe(document.body);
  scheduleRefresh();

  return () => {
    if (frame) window.cancelAnimationFrame(frame);
    layout.disconnect();
    changes.disconnect();
    motion.forEach((context) => context.revert());
  };
}
