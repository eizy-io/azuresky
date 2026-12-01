"use client";

import { useState, type FormEvent } from "react";
import styles from "./project-brief.module.css";

export function ProjectBrief() {
  const [downloaded, setDownloaded] = useState(false);

  function downloadBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const description = String(data.get("description") ?? "").trim();

    if (!description) {
      const field = form.elements.namedItem("description");
      if (field instanceof HTMLTextAreaElement) {
        field.setCustomValidity("Describe your project before downloading the brief.");
        field.reportValidity();
      }
      return;
    }

    const brief = [
      "Azure Sky Developers",
      "Project brief",
      "",
      ...(name ? ["Name", name, ""] : []),
      ...(email ? ["Email", email, ""] : []),
      "Project details",
      description,
      "",
    ].join("\n");
    const url = URL.createObjectURL(new Blob([brief], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "azure-sky-project-brief.txt";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true);
  }

  return (
    <section
      id="project-brief"
      className={styles.section}
      aria-labelledby="project-brief-title"
      tabIndex={-1}
    >
      <div className={styles.intro}>
        <h2 id="project-brief-title">Prepare your project brief.</h2>
        <p>Describe your project and download a text file you can share.</p>
        <noscript><p>Enable JavaScript to download your project brief.</p></noscript>
      </div>
      <form className={styles.form} method="post" onSubmit={downloadBrief}>
        <div className={styles.contactFields}>
          <label>
            <span>Name <span className={styles.optional}>(optional)</span></span>
            <input name="name" autoComplete="name" maxLength={100} />
          </label>
          <label>
            <span>Email <span className={styles.optional}>(optional)</span></span>
            <input name="email" type="email" autoComplete="email" spellCheck={false} maxLength={254} />
          </label>
        </div>
        <label className={styles.description}>
          <span>Project details <span className={styles.optional}>(required)</span></span>
          <textarea
            name="description"
            data-lenis-prevent-wheel
            rows={5}
            maxLength={4000}
            required
            onInput={(event) => { event.currentTarget.setCustomValidity(""); }}
          />
        </label>
        <div className={styles.actions}>
          <button type="submit">
            Download brief
            <span className={styles.downloadIcon} aria-hidden="true" />
          </button>
          <p role="status">{downloaded ? "Your browser is downloading the project brief." : ""}</p>
        </div>
      </form>
    </section>
  );
}
