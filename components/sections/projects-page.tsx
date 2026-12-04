import { ActionLink } from "@/components/ui/action";
import sharedStyles from "./interior-pages.module.css";
import styles from "./projects-page.module.css";

export function ProjectsIntro() {
  return (
    <section className={sharedStyles.surface} aria-labelledby="projects-page-title">
      <div className={`${sharedStyles.shell} ${styles.intro}`}>
        <h1 id="projects-page-title" className={sharedStyles.title} data-motion-entry>Projects &amp; design work</h1>
        <div className={styles.introCopy}>
          <p>Explore selected architectural work and discover Latitude Wayanad, a residential development in Mananthavady, Kerala.</p>
          <nav className={styles.links} aria-label="Project page sections">
            <ActionLink href="#selected-design-work" tone="light">Selected design work</ActionLink>
            <ActionLink href="#latitude" tone="light">Latitude Wayanad</ActionLink>
          </nav>
        </div>
      </div>
      <span id="header-transition-point" className={sharedStyles.transitionPoint} aria-hidden="true" />
    </section>
  );
}
