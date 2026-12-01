import Image from "next/image";
import type { LowerPageContent } from "@/types/lower-page";
import { ConstructionVideo, PartnerCarousel } from "./lower-page-controls";
import styles from "./lower-page.module.css";

export function LowerPage({ content }: { readonly content: LowerPageContent }) {
  const { careers, video, metrics, partners, news } = content;

  return (
    <>
      <section className={styles.careers} id="careers" aria-labelledby="careers-title">
        <div className={styles.careersCopy}>
          <p className={styles.careersLabel}>Work with us</p>
          <h2 className={styles.careersTitle} id="careers-title">
            <span>We need new</span>
            <span className={styles.roleMotion} aria-hidden="true">
              <span className={styles.roleTrack}>
                {careers.roles.map((role) => <span key={role}>{role}</span>)}
              </span>
            </span>
            <span className={styles.roleNames}>{careers.roles.join(", ")}</span>
            <span>In Gothenburg &amp; Stockholm</span>
          </h2>
          <p className={styles.careersNote}>*ventilation, other stuff, simplifiera</p>
          <div className={styles.careersParagraphs}>
            {careers.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          <a className={styles.careerLink} href={careers.contactHref}>Work With Us</a>
        </div>
        <div className={styles.careersPhoto}>
          <Image {...careers.image} alt={careers.image.alt} sizes="(max-width: 767px) 90vw, 45vw" />
        </div>
      </section>

      <ConstructionVideo webm={video.webm} mp4={video.mp4}>
        <Image {...video.poster} alt={video.poster.alt} className={styles.breakerPoster} sizes="100vw" />
      </ConstructionVideo>

      <section className={styles.metrics} id="efficiency" aria-labelledby="efficiency-title">
        <h2 className={styles.metricsTitle} id="efficiency-title">
          Here&apos;s why we&apos;re famous.<br />We know how to be efficient.
        </h2>
        <div className={styles.metricGrid}>
          {metrics.map((group) => (
            <div className={styles.metricColumn} key={group.join("-")}>
              {group.map((value) => (
                <article className={styles.metricCard} key={value}>
                  <div className={styles.metricFigure}>
                    <h3>Avg Construction Time Saved</h3>
                    <div className={styles.metricValue}>
                      <Image src="/media/arrow-up-left.svg" width={40} height={40} alt="" />
                      <span>{value}%</span>
                    </div>
                  </div>
                  <div className={styles.metricFooter}>
                    <p>Construction that actually makes a difference.</p>
                    <a className={styles.metricLink} href="#about" aria-label={`Learn more about the ${value}% construction time saving figure`}>
                      <span className={styles.metricArrow} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.partners} id="partners" aria-labelledby="partner-title">
        <h2 className={styles.partnerTitle} id="partner-title">
          Through partnerships, our impact is bigger. Changing the world is closer and connections stronger.
        </h2>
        <PartnerCarousel>
          {partners.map(({ name, image }, index) => (
            <li className={styles.partnerCard} key={name}>
              <span className={styles.partnerNumber}>{index + 1}/{partners.length}</span>
              <div className={styles.partnerLogo}>
                <Image {...image} alt={image.alt} sizes="150px" />
              </div>
              <p className={styles.partnerName}>{name}</p>
            </li>
          ))}
        </PartnerCarousel>
      </section>

      <section className={styles.news} id="news" aria-labelledby="news-title">
        <div className={styles.newsInner}>
          <h2 className={styles.newsTitle} id="news-title">
            <span>Most of the time,</span><br />there&apos;s new stuff happening.<br />Here&apos;s the news.
          </h2>
          <div className={styles.newsGrid}>
            {news.map(({ id, title, link, image }) => (
              <article className={styles.newsCard} key={id}>
                <Image {...image} alt={image.alt} className={styles.newsImage} sizes="(max-width: 767px) 90vw, 30vw" />
                <div className={styles.newsCaption}>
                  <h3 id={id}>{title}</h3>
                  {link && <a className={styles.newsLink} href={link.href}>{link.label}</a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function LowerPageSkeleton() {
  return (
    <div role="status" aria-label="Loading careers, partnerships and news">
      <div className={styles.careers}>
        <div className={styles.skeletonCopy}>
          <span /><span /><span /><span />
        </div>
        <div className={`${styles.careersPhoto} ${styles.skeletonPhoto}`}><span /></div>
      </div>
      <div className={`${styles.breaker} ${styles.skeletonBlock}`} />
      <div className={styles.metrics}>
        <div className={styles.skeletonHeading} />
        <div className={styles.metricGrid}>
          {[0, 1].map((column) => (
            <div className={styles.metricColumn} key={column}>
              <div className={`${styles.metricCard} ${styles.skeletonBlock}`} />
              <div className={`${styles.metricCard} ${styles.skeletonBlock}`} />
            </div>
          ))}
        </div>
      </div>
      <div className={styles.partners}>
        <div className={styles.skeletonHeading} />
        <div className={`${styles.partnerCard} ${styles.skeletonPartner}`} />
      </div>
      <div className={styles.news}>
        <div className={styles.newsInner}>
          <div className={styles.skeletonHeading} />
          <div className={styles.newsGrid}>
            {[0, 1, 2].map((card) => <div className={`${styles.newsCard} ${styles.skeletonBlock}`} key={card} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
