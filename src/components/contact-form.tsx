"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useActionState, useEffect, useRef, useState, type ChangeEvent } from "react";
import { submitEnquiry, type ContactState } from "@/actions/contact";
import { Arrow } from "@/components/marks";
import { PROJECT_TYPES } from "@/lib/site";
import styles from "./contact-form.module.css";

const initial: ContactState = { ok: false, message: "" };
type ProjectType = (typeof PROJECT_TYPES)[number];

const serviceTypes = new Map<string, ProjectType>([
  ["short films", "Short Film"],
  ["documentaries", "Documentary"],
  ["music videos", "Music Video"],
]);

function ProjectChoices({ preset }: { preset?: ProjectType }) {
  const [selected, setSelected] = useState(preset);

  return (
    <div className={styles.choices}>
      {PROJECT_TYPES.map((type) => (
        <label key={type}>
          <input
            type="radio"
            name="projectType"
            required
            value={type}
            checked={selected === type}
            onChange={() => setSelected(type)}
          />
          <span>{type}</span>
        </label>
      ))}
    </div>
  );
}

function ServiceChoices() {
  const query = useSearchParams().get("type")?.trim().toLowerCase().replaceAll("-", " ") ?? "";
  const preset = serviceTypes.get(query) ?? PROJECT_TYPES.find((type) => type.toLowerCase() === query);
  return <ProjectChoices key={preset} preset={preset} />;
}

export function ContactForm() {
  const [take, setTake] = useState(1);
  return <Enquiry key={take} onRestart={() => setTake(take + 1)} />;
}

function Enquiry({ onRestart }: { onRestart: () => void }) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const feedback = useRef<HTMLParagraphElement>(null);
  // A failed enquiry still resolves the action, so keep the draft through React's form reset.
  const [draft, setDraft] = useState({ name: "", phone: "", email: "", message: "" });

  useEffect(() => {
    if (!pending && state.message) feedback.current?.focus();
  }, [pending, state.message]);

  function updateDraft(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.currentTarget;
    const { name, value, minLength } = field;
    field.setCustomValidity(
      value && value.trim().length < minLength
        ? `Please enter at least ${minLength} characters, excluding spaces at the ends.`
        : "",
    );
    setDraft({ ...draft, [name]: value });
  }

  return (
    <form action={action} className={styles.slate} aria-label="Project enquiry">
      <div className={`eyebrow ${styles.heading}`}>
        <h2>Project enquiry</h2>
        <span>{state.ok ? "Sent" : "All fields required"}</span>
      </div>
      <div hidden aria-hidden="true">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {!state.ok && (
        <>
          <fieldset disabled={pending}>
            <legend className={styles.prompt}>
              <span className="eyebrow" aria-hidden="true">01</span> What are we making?
            </legend>
            <Suspense fallback={<ProjectChoices />}>
              <ServiceChoices />
            </Suspense>
          </fieldset>

          <fieldset disabled={pending}>
            <legend className={styles.prompt}>
              <span className="eyebrow" aria-hidden="true">02</span> Your details
            </legend>
            <div className={styles.details}>
              <label className={styles.field}>
                <span className="eyebrow">Name</span>
                <input
                  required name="name" autoComplete="name" minLength={2} maxLength={80}
                  value={draft.name} onChange={updateDraft} placeholder="Your full name"
                />
              </label>
              <label className={styles.field}>
                <span className="eyebrow">Phone</span>
                <input
                  required type="tel" name="phone" autoComplete="tel" minLength={7} maxLength={20}
                  value={draft.phone} onChange={updateDraft} placeholder="+91 00000 00000"
                />
              </label>
              <label className={styles.field}>
                <span className="eyebrow">Email</span>
                <input
                  required type="email" name="email" autoComplete="email" maxLength={120}
                  pattern=".+@.+\..+" title="Enter an email address such as name@example.com."
                  value={draft.email} onChange={updateDraft} placeholder="you@example.com"
                />
              </label>
            </div>
          </fieldset>

          <label className={styles.field}>
            <span className={styles.prompt}>
              <span className="eyebrow" aria-hidden="true">03</span> Tell us your story
            </span>
            <textarea
              required name="message" minLength={10} maxLength={4000} rows={3}
              value={draft.message} onChange={updateDraft} disabled={pending}
              placeholder="An idea, a date, a location…"
              aria-describedby="message-hint"
            />
          </label>
          <div className={styles.send}>
            <p id="message-hint">10–4,000 characters</p>
            <button type="submit" disabled={pending} className="pill" data-magnetic>
              {pending ? "Sending…" : "Send enquiry"} <Arrow />
            </button>
          </div>
        </>
      )}
      <p
        ref={feedback}
        tabIndex={-1}
        role="status"
        className={pending ? "sr-only" : state.ok ? styles.success : styles.error}
      >
        {pending ? "Sending your enquiry…" : state.message}
      </p>
      {state.ok && (
        <button type="button" onClick={onRestart} className="pill">
          Send another enquiry <Arrow />
        </button>
      )}
    </form>
  );
}
