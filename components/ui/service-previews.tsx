"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";
import type { AzureService } from "@/types/azure-services";
import type { LandingImage } from "@/types/landing";
import styles from "./service-previews.module.css";

interface ServicePreviewsProps {
  readonly intro: ReactNode;
  readonly defaultImage: LandingImage;
  readonly services: readonly Pick<AzureService, "id" | "image">[];
  readonly children: ReactNode;
}

interface PreviewFrames {
  readonly current: LandingImage;
  readonly incoming: LandingImage | null;
  readonly pending: { readonly image: LandingImage; readonly ready: boolean } | null;
}

// The wide default image is scaled to the frame height on desktop.
const defaultSizes = "(max-width: 767px) 90vw, min(84vw, 1620px)";
const previewSizes = "(max-width: 767px) 90vw, min(34vw, 720px)";

function prefersMotion() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function revealReadyImage(frames: PreviewFrames, animate: boolean): PreviewFrames {
  if (frames.incoming || !frames.pending?.ready) return frames;

  return animate
    ? { ...frames, incoming: frames.pending.image, pending: null }
    : { current: frames.pending.image, incoming: null, pending: null };
}

function settleImage(frames: PreviewFrames, source: string, animate: boolean): PreviewFrames {
  if (frames.incoming?.src !== source) return frames;
  return revealReadyImage({ ...frames, current: frames.incoming, incoming: null }, animate);
}

function getTrigger(target: EventTarget | null) {
  return target instanceof Element ? target.closest<HTMLElement>("summary[data-service-preview]") : null;
}

export function ServicePreviews({ intro, defaultImage, services, children }: ServicePreviewsProps) {
  const [frames, setFrames] = useState<PreviewFrames>({ current: defaultImage, incoming: null, pending: null });
  const gallery = useRef<HTMLElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  useEffect(() => {
    if (!frames.incoming) return;

    const source = frames.incoming.src;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const complete = () => setFrames((current) => settleImage(current, source, !motion.matches));
    const fallback = window.setTimeout(complete, 750);

    motion.addEventListener("change", complete);
    return () => {
      window.clearTimeout(fallback);
      motion.removeEventListener("change", complete);
    };
  }, [frames.incoming]);

  useEffect(() => {
    if (!frames.incoming || !frames.pending?.ready) return;

    const revealingImage = gallery.current?.querySelector('[data-preview-layer="incoming"]');
    for (const animation of revealingImage?.getAnimations() ?? []) {
      if (animation.playState === "running") animation.updatePlaybackRate(2.75);
    }
  }, [frames.incoming, frames.pending?.ready]);

  function selectPreview(trigger: HTMLElement) {
    const image = services.find(({ id }) => id === trigger.dataset.servicePreview)?.image;
    if (!image) return;

    setFrames((current) => {
      const activeImage = current.incoming ?? current.current;
      if (image.src === activeImage.src) {
        return current.pending ? { ...current, pending: null } : current;
      }
      if (image.src === current.pending?.image.src) return current;
      return { ...current, pending: { image, ready: image.src === current.current.src } };
    });
  }

  function selectImmediately(target: EventTarget | null) {
    window.clearTimeout(hoverTimer.current);
    const trigger = getTrigger(target);
    if (trigger) selectPreview(trigger);
  }

  function handlePointerOver(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    const trigger = getTrigger(event.target);
    if (!trigger || (event.relatedTarget instanceof Node && trigger.contains(event.relatedTarget))) return;

    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => selectPreview(trigger), 50);
  }

  function handlePointerOut(event: PointerEvent<HTMLDivElement>) {
    const trigger = getTrigger(event.target);
    if (!trigger || (event.relatedTarget instanceof Node && trigger.contains(event.relatedTarget))) return;
    window.clearTimeout(hoverTimer.current);
  }

  function handleLoad(source: string) {
    const animate = prefersMotion();
    setFrames((current) => {
      if (!current.pending || current.pending.image.src !== source || current.pending.ready) return current;
      return revealReadyImage({ ...current, pending: { image: current.pending.image, ready: true } }, animate);
    });
  }

  function handleError(source: string) {
    setFrames((current) => current.pending?.image.src === source ? { ...current, pending: null } : current);
  }

  const layers = [
    { image: frames.current, role: "current" },
    ...(frames.incoming ? [{ image: frames.incoming, role: "incoming" }] : []),
    ...(frames.pending && frames.pending.image.src !== frames.current.src
      ? [{ image: frames.pending.image, role: "pending" }]
      : []),
  ];

  return (
    <div
      className={styles.layout}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onFocus={(event) => selectImmediately(event.target)}
      onClick={(event) => selectImmediately(event.target)}
    >
      <div className={styles.intro}>{intro}</div>
      <figure ref={gallery} className={styles.frame}>
        {layers.map(({ image, role }) => (
          <Image
            key={image.src}
            {...image}
            className={styles.image}
            data-preview-layer={role}
            alt={role === "current" ? image.alt : ""}
            sizes={image.src === defaultImage.src ? defaultSizes : previewSizes}
            loading={role === "current" ? "lazy" : "eager"}
            onLoad={() => handleLoad(image.src)}
            onError={() => handleError(image.src)}
            onAnimationEnd={role === "incoming" ? () => {
              const animate = prefersMotion();
              setFrames((current) => settleImage(current, image.src, animate));
            } : undefined}
          />
        ))}
      </figure>
      <div className={styles.entries} data-motion-stagger>{children}</div>
    </div>
  );
}
