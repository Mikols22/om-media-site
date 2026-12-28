// Shared payload shapes for forms that submit to the CRM (or, locally, to
// gitignored JSON files when SUBMISSIONS_MODE=local). Keep these in sync with
// whatever the CRM app ends up expecting.

export type BookingService = {
  id: string;
  name: string;
  price: number;
  category: string;
};

export type RealEstateBookingPayload = {
  serviceType: "real-estate";
  services: BookingService[];
  totalPrice: number;
  propertyAddress: string;
  clientName: string;
  // Required as of the CRM's live real-estate endpoint — it hard-rejects
  // submissions missing either with a 400.
  email: string;
  phone: string;
  preferredShootDate: string;
  accessInstructions: string;
  // See REAL_ESTATE_TIMELINE_OPTIONS in src/content/bookingOptions.ts for
  // allowed values. Distinct from ClientInquiryPayload's timeline, which is
  // for consultative project work rather than listing shoot turnaround.
  timeline: string;
};

export type InquiryBookingPayload = {
  serviceType: "inquiry";
  name: string;
  email: string;
  phone: string;
  projectType: string;
  description: string;
  timeline: string;
};

export type ClientInquiryPayload = {
  serviceType: "client-inquiry";
  name: string;
  email: string;
  phone: string;
  message: string;
  // Portfolio category slugs (see industryItems in IndustryGrid.tsx), e.g.
  // ["real-estate", "commercial"].
  projectCategories: string[];
  // See TIMELINE_OPTIONS in src/content/contactOptions.ts for allowed values.
  timeline: string;
  // See LOCATION_OPTIONS in src/content/contactOptions.ts for allowed values.
  location: string;
  locationDetails?: string;
  // Skippable — see BUDGET_OPTIONS in src/content/contactOptions.ts. Omitted
  // (not an empty string or "not-sure") when the user skips this step, so
  // "skipped" and "selected Not Sure Yet" stay distinguishable.
  budget?: string;
  // Skippable — see REFERRAL_OPTIONS in src/content/contactOptions.ts.
  // Omitted when the user skips this step.
  referralSource?: string;
  // Only present when referralSource is "referral" and the user filled in
  // who referred them — optional even then, so omitted rather than sent
  // empty if they leave it blank.
  referralName?: string;
};

export type BookingSubmissionPayload =
  | RealEstateBookingPayload
  | InquiryBookingPayload
  | ClientInquiryPayload;

export type CreatorApplicationPayload = {
  name: string;
  email: string;
  phone: string;
  portfolioLink: string;
  availability: string | null;
  serviceAreas: string[];
  /**
   * Which opening this is for, when it came from /careers/<slug>. Absent on
   * creator applications, which is how the CRM tells the two apart — without
   * it every application lands in one undifferentiated pile.
   */
  role?: string;
  /** Free text from a role application: experience, spend managed, results. */
  experience?: string;
  /** Links to work samples, on roles that ask for them. */
  workSamples?: string;
};

// Sent to the CRM's POST /api/promo/claim — see docs/crm-promo-claim-spec.md.
export type PromoClaimPayload = {
  source: "homepage-promo";
  drawId: string;
  drawnAt: string;
  percent: 10 | 15 | 25;
  email: string;
  // Omitted when blank.
  phone?: string;
  smsConsent: boolean;
  // Both null when smsConsent is false. smsConsentAt is set by the site's
  // server when it receives the claim, not by the browser.
  smsConsentAt: string | null;
  smsConsentText: string | null;
};

// What /api/promo/claim returns to the browser on success.
export type PromoClaimResult = {
  success: true;
  code: string;
  percent: 10 | 15 | 25;
  expiresAt: string;
  emailSent: boolean;
};
