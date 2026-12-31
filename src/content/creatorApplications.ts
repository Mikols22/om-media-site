/**
 * Whether the site takes creator applications.
 *
 * Paused 31 Dec 2026: more were coming in than OM Media could read. While
 * this is false the footer link and sitemap entry are gone, /creators sends
 * visitors to the homepage, and /api/submit-application turns away anything
 * without a `role`. Job applications from /careers/* are not affected.
 * Set it to true to bring all of it back.
 */
export const CREATOR_APPLICATIONS_OPEN: boolean = false;
