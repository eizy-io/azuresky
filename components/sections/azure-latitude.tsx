import Image, { getImageProps } from "next/image";
import { ActionLink } from "@/components/ui/action";
import backdropStyles from "@/components/ui/forest-backdrop.module.css";
import { LatitudeRouteMap } from "@/components/ui/latitude-route-map";
import type { AzureLatitudeContent } from "@/types/azure-latitude";
import styles from "./azure-latitude.module.css";

const formatArea = new Intl.NumberFormat("en-IN");
const halfWidth = "(max-width: 760px) 90vw, 44vw";

export function AzureLatitude({ content }: { readonly content: AzureLatitudeContent }) {
  const { title, place, overview, homes, images, plans, amenities, location } = content;
  const { props: mobileExterior } = getImageProps({ ...images.exteriorMobile, sizes: "90vw" });

  return (
    <section className={styles.project} id="latitude" aria-labelledby="latitude-title">
      <div className={styles.wrap}>
        <header className={styles.intro}>
          <div>
            <p className={styles.place}>{place}</p>
            <h2 className={styles.title} id="latitude-title" data-motion-text>{title}</h2>
          </div>
          <div className={styles.introCopy} data-motion-reveal>
            <p>{overview}</p>
            <nav className={styles.quickLinks} aria-label="Latitude project sections">
              <ActionLink href="#latitude-floor-plans">Floor plans</ActionLink>
              <ActionLink href="#latitude-amenities">Amenities</ActionLink>
              <ActionLink href="#latitude-location">Location</ActionLink>
            </nav>
          </div>
        </header>

        <figure data-motion-foliage>
          <div className={styles.decoratedMedia}>
            <div className={`${styles.photo} ${styles.cover}`} data-motion-parallax>
              <Image {...images.aerial} alt={images.aerial.alt} sizes="90vw" />
            </div>
            <Image
              {...images.foliage}
              alt=""
              className={styles.foliage}
              sizes="(max-width: 760px) 84px, (max-width: 1600px) 11vw, 184px"
              data-motion-foliage-media
            />
          </div>
          <figcaption className={styles.caption}>Aerial render from the project brochure</figcaption>
        </figure>

        <dl className={styles.homes} data-motion-stagger>
          {homes.map(({ count, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{count}</dd>
            </div>
          ))}
        </dl>

        <section className={styles.block} id="latitude-floor-plans" aria-labelledby="latitude-plans-title">
          <header className={styles.blockHeading} data-motion-reveal>
            <h3 id="latitude-plans-title">Homes &amp; floor plans</h3>
            <p>Compare layouts and built-up areas.</p>
          </header>

          <div className={styles.split}>
            <figure className={styles.masterPlan}>
              <Image {...images.masterPlan} alt={images.masterPlan.alt} sizes={halfWidth} />
              <figcaption className={styles.planCaption}>
                <span>Master plan</span>
                <ActionLink href={images.masterPlan.src} direction="up-right">Open full-size master plan</ActionLink>
              </figcaption>
            </figure>

            <div className={styles.disclosures}>
              {plans.map(({ id, label, builtUpSqFt, carpetSqFt, image }) => (
                <details key={id} className={styles.disclosure} data-motion-disclosure>
                  <summary>
                    <span>{label}</span>
                    <span className={styles.planMeasure}>{formatArea.format(builtUpSqFt)} sq&nbsp;ft <span>built-up</span></span>
                    <span className={styles.indicator} aria-hidden="true" />
                  </summary>
                  <div className={styles.planBody} data-motion-details>
                    <p className={styles.planArea}>Carpet area <strong>{formatArea.format(carpetSqFt)} sq&nbsp;ft</strong></p>
                    <Image {...image} alt={image.alt} sizes={halfWidth} />
                    <ActionLink
                      className={styles.planAction}
                      href={image.src}
                      aria-label={`Open full-size plan for ${label}`}
                      direction="up-right"
                    >
                      Open full-size plan
                    </ActionLink>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className={`${styles.amenities} ${backdropStyles.surface}`} id="latitude-amenities" aria-labelledby="latitude-amenities-title">
        <Image {...images.amenitiesBackdrop} alt="" className={backdropStyles.image} sizes="100vw" />
        <div className={styles.wrap}>
          <header className={styles.blockHeading} data-motion-reveal>
            <h3 id="latitude-amenities-title">Amenities</h3>
            <p>Clubhouse, outdoor spaces and shared facilities.</p>
          </header>

          <div className={styles.split}>
            <figure data-motion-foliage>
              <div className={styles.decoratedMedia}>
                <div className={`${styles.photo} ${styles.pool}`} data-motion-parallax>
                  <Image {...images.pool} alt={images.pool.alt} sizes={halfWidth} />
                </div>
                <Image
                  {...images.foliageOutline}
                  alt=""
                  className={`${styles.foliage} ${styles.foliageOutline}`}
                  sizes="(max-width: 760px) 76px, (max-width: 1700px) 9vw, 152px"
                  data-motion-foliage-media
                />
              </div>
              <figcaption className={styles.caption}>Infinity pool and landscaped terrace</figcaption>
            </figure>

            <div className={styles.disclosures}>
              {amenities.map(({ title, items }, index) => (
                <details key={title} className={styles.disclosure} open={index === 0} data-motion-disclosure>
                  <summary>
                    <span>{title}</span>
                    <span className={styles.indicator} aria-hidden="true" />
                  </summary>
                  <ul className={styles.amenityList} data-motion-details>
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className={styles.wrap}>
        <section className={styles.block} aria-labelledby="latitude-gallery-title">
          <header className={styles.blockHeading} data-motion-reveal>
            <h3 id="latitude-gallery-title">Architecture &amp; construction</h3>
          </header>
          <div className={styles.gallery}>
            <figure>
              <picture className={`${styles.photo} ${styles.exterior}`}>
                <source media="(max-width: 479px)" srcSet={mobileExterior.srcSet} sizes={mobileExterior.sizes} />
                <Image {...images.exterior} alt={images.exterior.alt} sizes={halfWidth} />
              </picture>
              <figcaption className={styles.caption}>Main building exterior render</figcaption>
            </figure>
            <figure>
              <div className={`${styles.photo} ${styles.villa}`}>
                <Image {...images.villa} alt={images.villa.alt} sizes={halfWidth} />
              </div>
              <figcaption className={styles.caption}>Villa frontage render</figcaption>
            </figure>
            <figure>
              <div className={`${styles.photo} ${styles.clubhouse}`}>
                <Image {...images.clubhouse} alt={images.clubhouse.alt} sizes={halfWidth} />
              </div>
              <figcaption className={styles.caption}>Clubhouse exterior render</figcaption>
            </figure>
            <figure>
              <div className={styles.photo}>
                <Image {...images.construction} alt={images.construction.alt} sizes={halfWidth} />
              </div>
              <figcaption className={styles.caption}>Construction photograph from the Azure BuiltCon Designs portfolio</figcaption>
            </figure>
          </div>
        </section>

        <section className={`${styles.block} ${styles.location}`} id="latitude-location" aria-labelledby="latitude-location-title">
          <div className={styles.locationTrack} data-motion-location-map>
            <div className={styles.locationPanel} data-location-panel>
              <div className={styles.locationCopy} data-motion-reveal>
                <h3 id="latitude-location-title">Location</h3>
                <p className={styles.locationAddress}>{location.address}</p>
                <ActionLink href={location.directionsUrl} tone="dark" direction="up-right">Get directions</ActionLink>
                <div className={styles.landmarks}>
                  <h4>Nearby landmarks</h4>
                  <ul>
                    {location.landmarks.map((landmark) => <li key={landmark}>{landmark}</li>)}
                  </ul>
                </div>
              </div>
              <LatitudeRouteMap image={location.mapImage} />
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
