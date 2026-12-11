/**
 * A single shoot, presented as its own page at /work/<slug>.
 *
 * Projects are the content; industries are a view over them. A project is
 * deliberately NOT nested under one industry — a country club shoot is golf
 * and hospitality and food & beverage at once, and filing it under a single
 * parent would misrepresent most of the photographs on the page.
 *
 * Shape mirrors the CRM's Project model so the sync can map across without
 * translation: `type` is the CRM's `projectType`, `address` its `address`.
 *
 * A project is a PROPERTY or a JOB, not a single visit. 2710 River Rd was
 * shot twice — winter aerials in Feb 2026, then summer aerials and interiors
 * in May — and those live in two different systems because we changed CRM
 * mid-year. Splitting that into two pages would put two thin pages in front
 * of the same query and cut the story in half, so a project carries a list of
 * `shoots` instead of one date, and each image records which shoot it came
 * from. The source system is recorded per shoot, which is also what lets an
 * importer recognise work it has already pulled.
 */

/** The CRM's job categories (lib/project-type.ts over there). */
export const PROJECT_TYPES = ["Real Estate", "Commercial", "Social Media"] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];

/** Where a shoot's files came from, and its id there. Used for de-duplication. */
export type ProjectSource =
  | { system: "hdphotohub"; siteId: number }
  | { system: "crm"; projectId: string }
  | { system: "manual" };

export type ProjectShoot = {
  /** Key referenced by images, e.g. "winter-2026". Unique within the project. */
  id: string;
  /**
   * Shown only when a project has more than one shoot — "Winter", "Summer",
   * "Phase 2". A single-shoot project needs no label and renders none.
   */
  label?: string;
  /**
   * ISO date (YYYY-MM-DD). Optional because a wrong date is worse than none:
   * HDPhotoHub often has no shoot date, in which case the capture timestamp in
   * the camera filename (DJI_20260209...) is real evidence and a guess is not.
   */
  date?: string;
  source: ProjectSource;
};

/**
 * A video for the project page.
 *
 * Two hosts, because the sources differ: blog and episode content is on
 * YouTube, while HDPhotoHub puts property films on Cloudflare Stream and
 * hands back an embed uid. Both are iframes; neither is a file we serve.
 * The delivery masters in the CRM are 300MB-950MB and have no business on a
 * web page.
 */
export type ProjectVideo = {
  title: string;
  /** YouTube video id, for anything published there. */
  youTubeId?: string;
  /** Cloudflare Stream uid, as HDPhotoHub's media url exposes it. */
  streamUid?: string;
  /** Portrait films (reels, FPV verticals) need a different frame. */
  orientation?: "landscape" | "portrait";
};

export type ProjectImage = {
  src: string;
  alt: string;
  /** Optional line under the image. Omit unless it says something the alt doesn't. */
  caption?: string;
  /** Which shoot this came from. Omit on single-shoot projects. */
  shootId?: string;
};

/**
 * Credit for someone else who worked on the job — the builder, designer,
 * architect, or the listing agent. `url` is what earns the link back, so
 * prefer a profile or company page.
 *
 * Deliberately no email or phone field. Publishing an agent's address on a
 * public page gets it harvested by spambots within weeks, and it would be
 * this site that caused it. Name, company and a link give the same credit
 * and the same SEO value without that.
 */
export type ProjectCredit = {
  name: string;
  /** "Listing Agent", "Builder", "Interior Designer", "Architect". */
  role: string;
  company?: string;
  url?: string;
};

export type Project = {
  slug: string;
  /**
   * Real Estate leads with the address ("144 89th St, Avalon NJ").
   * Everything else describes the work and credits the client
   * ("Doylestown Modern Custom Home — Zaveta Custom Homes").
   */
  title: string;
  /** Meta description and the card excerpt. Under ~160 chars. */
  description: string;
  type: ProjectType;
  /** Every visit to this property or job, oldest first. At least one. */
  shoots: ProjectShoot[];

  /**
   * Street address. Rendered in full ONLY for Real Estate, where a public
   * listing address helps the agent market the property. For Commercial and
   * Social Media the street is never shown — see `displayLocation`.
   */
  address?: string;
  /** "Doylestown, PA". Always safe to render, whatever the type. */
  locality: string;

  /** Portfolio category slugs this belongs to. A project may span several. */
  industries: string[];
  /** "Interior photography", "Drone", "Video" — what was actually shot. */
  services: string[];

  credits?: ProjectCredit[];
  intro: string[];
  images: ProjectImage[];
  /**
   * Floor plans are kept apart from `images` rather than mixed in: they are
   * diagrams, not photographs, and a white line drawing dropped into a gallery
   * of twilight exteriors reads as a mistake.
   */
  floorPlans?: ProjectImage[];
  /**
   * A project can have several films — a client testimonial and a project
   * highlight are different pieces doing different jobs, and a commercial
   * client usually wants both on the page.
   */
  videos?: ProjectVideo[];
  /** Pulls it to the front of /work regardless of date. */
  featured?: boolean;
};

/**
 * What the page is allowed to show as the location.
 *
 * The rule is driven by `type` rather than a per-project flag on purpose: a
 * flag is something a person can forget to set, and the cost of forgetting is
 * publishing a private client's home address. Real Estate opts in by being
 * Real Estate; nothing else can leak a street.
 */
export function displayLocation(project: Project): string {
  if (project.type === "Real Estate" && project.address) return project.address;
  return project.locality;
}

/**
 * The project's date for sorting and display: its most recent shoot. A project
 * whose shoots are all undated returns undefined and sorts last.
 */
export function projectDate(project: Project): string | undefined {
  return project.shoots
    .map((shoot) => shoot.date)
    .filter((date): date is string => Boolean(date))
    .sort()
    .pop();
}

/** True when the page should label its images by shoot. */
export function hasMultipleShoots(project: Project): boolean {
  return project.shoots.length > 1;
}

/** Images belonging to a shoot, in the order they were listed. */
export function imagesForShoot(project: Project, shootId: string): ProjectImage[] {
  return project.images.filter((image) => image.shootId === shootId);
}
