import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/corporate-headshots-cranford";

function image(file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/main/${file}`, `/images/projects/corporate-headshots-cranford/main/${file}`),
    alt,
    shootId: "main",
  };
}

/** Generated from project-selections/corporate-headshots-cranford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmsow08b3000bl404rq019l1s. */
export const project: Project = {
  slug: "corporate-headshots-cranford",
  title: "Corporate Headshots — Cranford, NJ",
  description:
    "A full-team corporate headshot day shot on location in Cranford, New Jersey — one lighting setup, one backdrop, every portrait matching.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-09-15",
      source: { system: "crm", projectId: "cmsow08b3000bl404rq019l1s" },
    },
  ],

  locality: "Cranford, NJ",

  industries: ["headshots", "commercial"],
  services: ["Corporate headshots", "On-location portraiture"],


  intro: [
    "A whole office in a single session, photographed on location rather than in a studio. The backdrop and the lighting are set once and not touched again, which is the only way a team page ends up looking like a team page.",
    "Head-and-shoulders for everyone, three-quarter and full-length for those who needed them. Same height, same distance, same key — so a portrait taken at nine in the morning sits next to one taken at four without anyone noticing.",
    "Consistency across a full team is the entire job on a corporate headshot day. Individual frames are easy; forty frames that match are not.",
  ],

  images: [
    image("01-headshot-01.jpg", "Corporate headshot on a grey-blue backdrop, head and shoulders, soft key from the left"),
    image("02-headshot-02.jpg", "Corporate headshot in a dark suit and tie against a graduated grey-blue backdrop"),
    image("03-headshot-03.jpg", "Corporate headshot in navy, head and shoulders, matching backdrop and lighting"),
    image("04-headshot-04.jpg", "Corporate headshot on the grey-blue backdrop, three-quarter turn to camera"),
    image("05-headshot-05.jpg", "Corporate headshot in a pinstripe top against the graduated backdrop"),
    image("06-headshot-06.jpg", "Corporate headshot in a dark blazer, head and shoulders, even key lighting"),
    image("07-headshot-07.jpg", "Corporate headshot in black, three-quarter length against the grey-blue backdrop"),
    image("08-headshot-08.jpg", "Corporate headshot in a dark blazer with the same backdrop and key"),
    image("09-portrait-full-01.jpg", "Full-length corporate portrait in a dark suit on the grey-blue backdrop"),
    image("10-portrait-full-02.jpg", "Full-length corporate portrait, hands clasped, matching the rest of the set"),
  ],
};
