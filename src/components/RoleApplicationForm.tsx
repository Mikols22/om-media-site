"use client";

import { useState } from "react";
import { SpamGuardFields, useSpamGuard } from "@/components/SpamGuardFields";
import { markFormSubmitted } from "@/lib/visitorFlags";
import type { CreatorApplicationPayload } from "@/types/submissions";

/**
 * Applications for an open role.
 *
 * Posts to /api/submit-application, the same route and the same CRM endpoint
 * the creator applications use, with `role` set. That is deliberate: the CRM
 * endpoint takes named fields off the body and ignores anything it does not
 * recognise, so a brand new field would have been silently dropped and these
 * would have arrived indistinguishable from creator applications. `role` is
 * carried into the CRM's note instead — see the matching change in the CRM's
 * app/api/creators/apply/route.ts, which has to ship for the label to appear.
 * Until it does, applications still save; they just arrive unlabelled.
 *
 * serviceAreas is sent empty. An ads freelancer is remote, so the creator
 * form's travel radius means nothing here, and inventing a value for it would
 * put a misleading line in the CRM note.
 */
export default function RoleApplicationForm({ role }: { role: string }) {
  const [fields, setFields] = useState({
    name: "",
    email: "",
    phone: "",
    portfolioLink: "",
    experience: "",
    availability: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { honeypotRef, guardFields } = useSpamGuard();

  const set = (key: keyof typeof fields, value: string) =>
    setFields((current) => ({ ...current, [key]: value }));

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const payload: CreatorApplicationPayload = {
        name: fields.name,
        email: fields.email,
        phone: fields.phone,
        portfolioLink: fields.portfolioLink,
        availability: fields.availability || null,
        serviceAreas: [],
        role,
        experience: fields.experience,
        ...guardFields(),
      };

      const response = await fetch("/api/submit-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Submission failed");
      }

      markFormSubmitted();
      setIsSuccess(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="border border-white/15 p-8 text-center">
        <p className="font-display text-2xl text-white">Application received</p>
        <p className="mt-3 text-sm text-white/60">
          We read every one. If it looks like a fit you will hear from us
          directly — no automated rejections.
        </p>
      </div>
    );
  }

  const input =
    "w-full border-b border-white/20 bg-transparent py-3 text-white placeholder-white/30 transition-colors focus:border-white focus:outline-none";
  const labelClass =
    "block text-[11px] uppercase tracking-[0.2em] text-white/45";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <SpamGuardFields honeypotRef={honeypotRef} />

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="role-name" className={labelClass}>Name</label>
          <input id="role-name" name="name" type="text" required autoComplete="name"
            value={fields.name} onChange={(e) => set("name", e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="role-email" className={labelClass}>Email</label>
          <input id="role-email" name="email" type="email" required autoComplete="email"
            value={fields.email} onChange={(e) => set("email", e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="role-phone" className={labelClass}>Phone</label>
          <input id="role-phone" name="phone" type="tel" required autoComplete="tel"
            value={fields.phone} onChange={(e) => set("phone", e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="role-portfolio" className={labelClass}>
            Portfolio, case studies or results
          </label>
          <input id="role-portfolio" name="portfolioLink" type="url" required
            placeholder="https://"
            value={fields.portfolioLink} onChange={(e) => set("portfolioLink", e.target.value)} className={input} />
        </div>
      </div>

      <div>
        <label htmlFor="role-experience" className={labelClass}>
          Your Meta ads experience
        </label>
        <p className="mt-2 text-sm text-white/40">
          How long you have run Meta ads, the kind of monthly spend you have
          managed, the industries, and a result you are proud of.
        </p>
        <textarea id="role-experience" name="experience" required rows={5}
          value={fields.experience} onChange={(e) => set("experience", e.target.value)}
          className={`${input} resize-none`} />
      </div>

      <div>
        <label htmlFor="role-availability" className={labelClass}>
          Availability
        </label>
        <p className="mt-2 text-sm text-white/40">
          Roughly how many accounts you could take on, and when you could start.
        </p>
        <input id="role-availability" name="availability" type="text"
          value={fields.availability} onChange={(e) => set("availability", e.target.value)} className={input} />
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button type="submit" disabled={isSubmitting}
        className="border border-white/30 px-10 py-4 text-[11px] uppercase tracking-[0.28em] text-white transition-colors hover:border-white disabled:opacity-40">
        {isSubmitting ? "Sending…" : "Apply"}
      </button>
    </form>
  );
}
