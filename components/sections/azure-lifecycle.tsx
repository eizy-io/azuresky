import { ProcessSlider } from "@/components/ui/process-slider";
import { ProjectStageIcon } from "@/components/ui/project-stage-icon";
import type { AzureLifecycleContent } from "@/types/azure-lifecycle";
import styles from "./azure-lifecycle.module.css";

export function AzureLifecycle({ content }: { readonly content: AzureLifecycleContent }) {
  const { title, introduction, stages } = content;

  return (
    <section id="process" className={styles.process} aria-labelledby="process-title">
      <div className={styles.processIntro}>
        <h2 id="process-title" className={styles.sectionTitle} data-motion-text>{title}</h2>
        <p>{introduction}</p>
      </div>
      <ProcessSlider>
        {stages.map((stage, index) => (
          <li className={styles.stage} key={stage.title}>
            <ProjectStageIcon className={styles.stageIcon} stage={index} />
            <div className={styles.stageCopy}>
              <h3 className={styles.stageTitle}>{stage.title}</h3>
              <p>{stage.description}</p>
            </div>
          </li>
        ))}
      </ProcessSlider>
    </section>
  );
}
