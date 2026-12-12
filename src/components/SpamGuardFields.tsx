"use client";

import { useRef, useState } from "react";
import { HONEYPOT_FIELD, RENDERED_AT_FIELD } from "@/lib/spamGuardFields";

/**
 * Hidden fields the server-side spam guard reads. Render inside every public
 * form and spread the values returned by `useSpamGuard` into the payload.
 *
 * The honeypot is hidden three ways on purpose: off-screen so it cannot be
 * seen, `tabIndex={-1}` so it cannot be tabbed into, and `aria-hidden` so a
 * screen reader never announces it. `display: none` alone is not used, since
 * some bots skip fields hidden that way — which defeats the point.
 */
export function SpamGuardFields({ honeypotRef }: { honeypotRef: React.RefObject<HTMLInputElement | null> }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", top: 0, width: 1, height: 1, overflow: "hidden" }}>
      <label htmlFor={HONEYPOT_FIELD}>Company website (leave blank)</label>
      <input
        ref={honeypotRef}
        id={HONEYPOT_FIELD}
        name={HONEYPOT_FIELD}
        type="text"
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );
}

/** Pairs with SpamGuardFields: gives the ref and the payload fields to send. */
export function useSpamGuard() {
  const honeypotRef = useRef<HTMLInputElement | null>(null);
  // Captured once, on the first render — this is the "when was the form
  // rendered" clock that the server's minimum-age check reads.
  //
  // A lazy useState initializer rather than useRef(Date.now()). The ref
  // version re-evaluated Date.now() on every render and threw the result
  // away each time, which react-hooks/purity flags as calling an impure
  // function during render. The value it kept was right, so this was never
  // a live bug — but next build does not run ESLint, so it sat here unseen.
  //
  // An effect would be wrong here, not just different: guardFields() can run
  // before an effect has fired, and a zero timestamp reads to the server as
  // a form rendered in 1970 — past the 24-hour ceiling, so a real
  // submission would be discarded as spam.
  const [renderedAt] = useState(() => Date.now());

  return {
    honeypotRef,
    guardFields: () => ({
      [HONEYPOT_FIELD]: honeypotRef.current?.value ?? "",
      [RENDERED_AT_FIELD]: renderedAt,
    }),
  };
}
