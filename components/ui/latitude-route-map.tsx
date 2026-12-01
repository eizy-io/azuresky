import Image from "next/image";
import type { LandingImage } from "@/types/landing";
import styles from "./latitude-route-map.module.css";

const route = `
  M95 641 C95.7 628 98 615.9 102.3 606.2 C105.5 603.7 110.6 603.5 107.4 599.5
  C103.3 594.8 94.6 591.1 94 586.3 C92.2 585 99.9 585 117 585.4
  C133.1 584.2 142 580.9 155.1 579 C173.7 575.3 178.7 572 190 562
  C205.1 553.4 215 544.2 226.5 533.3 C237.4 520.4 245 509.4 246.1 495.3
  C246.8 487.8 242.9 479.9 247.8 474.6 C254.4 455.8 267.7 442.4 283.9 434.3
  C299 424.8 318.4 417.7 336.2 412.9 C346 406 353 394 362.5 380.5
  C369.2 369.3 370 358.1 368.1 348 C364.3 339 356 330.2 352.2 320.5
  C351.2 314.3 355.3 308.9 359.8 302.5 C364.4 291.4 362.2 286.4 372.3 277.2
  C380.9 268.4 390.4 260.2 396.5 249 C405 239.8 406.8 227.2 411.1 211.5
  C414.2 200.1 420.9 188 426.7 175.9 C433.2 163.7 439.4 151.4 445.3 139.2
  C450.3 130.5 455.1 121.6 458 112
`;
const destination = [458, 112] as const;
const stops = [[95, 641], [190, 562], [362.5, 380.5], [396.5, 249], destination] as const;
const mapSizes = "(max-width: 760px) 90vw, (max-width: 991px) 44vw, min(57vw, clamp(394px, 76.16svh, 753px))";

export function LatitudeRouteMap({ image }: { readonly image: LandingImage }) {
  return (
    <figure className={styles.map} data-location-map>
      <Image {...image} alt="" className={styles.backdrop} sizes={mapSizes} />
      <div className={styles.artwork}>
        <Image {...image} alt={image.alt} className={styles.image} sizes={mapSizes} />
        <svg className={styles.overlay} viewBox="0 0 700 725" fill="none" aria-hidden="true">
          <defs>
            <mask id="latitude-route-labels" maskUnits="userSpaceOnUse" x="0" y="0" width="700" height="725">
              <rect width="700" height="725" fill="white" />
              {stops.map(([x, y]) => <circle key={y} cx={x} cy={y} r="9.5" fill="black" />)}
              <rect x="330" y="386" width="39" height="23" fill="black" />
              <rect x="224" y="523" width="14" height="14" fill="black" />
            </mask>
          </defs>
          <g className={styles.route} mask="url(#latitude-route-labels)" data-location-route>
            <path className={styles.routeEdge} d={route} pathLength="1" />
            <path className={styles.routeLine} d={route} pathLength="1" />
          </g>
          <circle
            cx={destination[0]} cy={destination[1]} r="15"
            className={styles.destinationHalo} data-location-halo
          />
          <circle cx={destination[0]} cy={destination[1]} r="11" className={styles.destinationRing} />
        </svg>
      </div>
    </figure>
  );
}
