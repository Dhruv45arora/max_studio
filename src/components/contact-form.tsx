"use client";

import { useActionState } from "react";
import { submitEnquiry, type ContactState } from "@/actions/contact";
import { PROJECT_TYPES } from "@/lib/site";

const initial: ContactState = { ok: false, message: "" };

export function ContactForm() {
  const [state, action, pending] = useActionState(submitEnquiry, initial);

  return (
    <form action={action} className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-sm uppercase tracking-[0.14em]">Name</span>
        <input required name="name" className="w-full border border-[var(--frame)] bg-white px-3 py-2" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm uppercase tracking-[0.14em]">Phone</span>
        <input required name="phone" className="w-full border border-[var(--frame)] bg-white px-3 py-2" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm uppercase tracking-[0.14em]">Email</span>
        <input required type="email" name="email" className="w-full border border-[var(--frame)] bg-white px-3 py-2" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm uppercase tracking-[0.14em]">Project type</span>
        <select required name="projectType" className="w-full border border-[var(--frame)] bg-white px-3 py-2">
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block text-sm uppercase tracking-[0.14em]">Message</span>
        <textarea required name="message" rows={6} className="w-full border border-[var(--frame)] bg-white px-3 py-2" />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="border border-pine bg-pine px-5 py-3 text-sm uppercase tracking-[0.16em] text-mist disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>
      {state.message ? (
        <p className={state.ok ? "text-pine" : "text-tally"} role="status">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
