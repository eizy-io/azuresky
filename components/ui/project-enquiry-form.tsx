"use client";

import { useState, type SubmitEvent } from "react";
import type { AzureEnquiryService } from "@/types/azure-enquiry";
import { ActionButton } from "./action";
import styles from "./project-enquiry-form.module.css";

interface ProjectEnquiryFormProps {
  readonly email: string;
  readonly services: readonly AzureEnquiryService[];
}

export function ProjectEnquiryForm({ email, services }: ProjectEnquiryFormProps) {
  const [draftRequested, setDraftRequested] = useState(false);
  const emailDraft = "mailto:" + email + "?subject=Project%20enquiry";

  function openDraft(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const fields = new FormData(event.currentTarget);
    const body = [
      "Name: " + fields.get("Name"),
      "Email: " + fields.get("Email"),
      "Service: " + (fields.get("Service") || "To be discussed"),
      "",
      "Project details",
      String(fields.get("Project details")).trim(),
    ].join("\r\n");

    setDraftRequested(true);
    window.location.href = emailDraft + "&body=" + encodeURIComponent(body);
  }

  return (
    <form
      className={styles.form}
      action={emailDraft}
      method="post"
      encType="text/plain"
      aria-labelledby="project-enquiry-title"
      onSubmit={openDraft}
    >
      <div className={styles.identity}>
        <label className={styles.field}>
          Name
          <input type="text" name="Name" autoComplete="name" maxLength={100} required />
        </label>
        <label className={styles.field}>
          Email
          <input type="email" name="Email" autoComplete="email" spellCheck={false} maxLength={254} required />
        </label>
      </div>

      <label className={styles.field}>
        <span>Service <span className={styles.optional}>(optional)</span></span>
        <select name="Service" defaultValue="">
          <option value="">Select a service</option>
          {services.map(({ label }) => <option key={label}>{label}</option>)}
        </select>
      </label>

      <label className={styles.field}>
        Project details
        <textarea name="Project details" rows={4} maxLength={1000} required />
      </label>

      <div className={styles.actions}>
        <ActionButton type="submit" aria-describedby="enquiry-draft-help">Open email draft</ActionButton>
        <p className={styles.help} id="enquiry-draft-help" role="status">
          {draftRequested
            ? "Review and send the draft in your email app."
            : "Your email app opens with your enquiry ready to send."}
        </p>
      </div>
    </form>
  );
}
