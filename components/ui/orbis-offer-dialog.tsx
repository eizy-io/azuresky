"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type MouseEvent } from "react";
import styles from "./orbis-offer-dialog.module.css";

const offerDelay = 5_000;

export function OrbisOfferDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const artwork = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let timer: number | undefined;

    function scheduleOffer() {
      const completedAt = document.documentElement.dataset.azureLoaderCompletedAt;
      if (completedAt === undefined) return;

      if (artwork.current) artwork.current.loading = "eager";
      const remainingDelay = offerDelay - (performance.now() - Number(completedAt));
      timer = window.setTimeout(() => dialog.current?.showModal(), Math.max(0, remainingDelay));
    }

    if (document.documentElement.dataset.azureLoaderCompletedAt === undefined) {
      window.addEventListener("azure:loader-complete", scheduleOffer, { once: true });
    } else {
      scheduleOffer();
    }

    return () => {
      window.removeEventListener("azure:loader-complete", scheduleOffer);
      window.clearTimeout(timer);
    };
  }, []);

  function closeForContact(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    dialog.current?.close();

    const { pathname, hash } = event.currentTarget;
    if (pathname !== window.location.pathname) return;

    event.preventDefault();
    if (window.location.hash === hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.location.hash = hash;
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-label="Orbis 3 BHK homes offer"
      data-orbis-popup
      data-lenis-prevent
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <button className={styles.close} type="button" aria-label="Close Orbis offer" onClick={() => dialog.current?.close()}>
        <span aria-hidden="true">×</span>
      </button>
      <Link className={styles.offer} href="/#contact" prefetch={false} onClick={closeForContact}>
        <Image
          ref={artwork}
          className={styles.artwork}
          src="/media/orbis-offer.webp"
          alt="Contact us about Orbis 3 BHK homes in Tukkuguda. From ₹88 lakh, pay 10% now, no EMI until possession in March 2028. Terms apply."
          width={1895}
          height={946}
          sizes="(max-width: 940px) calc(100vw - 44px), 896px"
        />
      </Link>
    </dialog>
  );
}
