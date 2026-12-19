import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/corporate-headshots-cranford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/corporate-headshots-cranford/${shoot}/${file}`),
    alt,
    shootId: shoot,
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
    {
      id: "crm-2026-07",
      label: "July 2026",
      date: "2026-07-10",
      source: { system: "crm", projectId: "cmqpxerm10001l9048xvj8p19" },
    },
  ],

  locality: "Cranford, NJ",

  industries: ["headshots"],
  services: ["Corporate headshots", "On-location portraiture"],


  intro: [
    "A whole office in a single session, photographed on location rather than in a studio. The backdrop and the lighting are set once and not touched again, which is the only way a team page ends up looking like a team page.",
    "Head-and-shoulders for everyone, three-quarter and full-length for those who needed them. Same height, same distance, same key — so a portrait taken at nine in the morning sits next to one taken at four without anyone noticing.",
    "Consistency across a full team is the entire job on a corporate headshot day. Individual frames are easy; forty frames that match are not.",
  ],

  images: [
    image("main", "01-headshot-01.jpg", "Corporate headshot on a grey-blue backdrop, head and shoulders, soft key from the left"),
    image("main", "02-headshot-02.jpg", "Corporate headshot in a dark suit and tie against a graduated grey-blue backdrop"),
    image("main", "03-headshot-03.jpg", "Corporate headshot in navy, head and shoulders, matching backdrop and lighting"),
    image("main", "04-headshot-04.jpg", "Corporate headshot on the grey-blue backdrop, three-quarter turn to camera"),
    image("main", "05-headshot-05.jpg", "Corporate headshot in a pinstripe top against the graduated backdrop"),
    image("main", "06-headshot-06.jpg", "Corporate headshot in a dark blazer, head and shoulders, even key lighting"),
    image("main", "07-headshot-07.jpg", "Corporate headshot in black, three-quarter length against the grey-blue backdrop"),
    image("main", "08-headshot-08.jpg", "Corporate headshot in a dark blazer with the same backdrop and key"),
    image("main", "09-portrait-full-01.jpg", "Full-length corporate portrait in a dark suit on the grey-blue backdrop"),
    image("main", "10-portrait-full-02.jpg", "Full-length corporate portrait, hands clasped, matching the rest of the set"),
    image("crm-2026-07", "01-photo-01.jpg", "Corporate Headshots — Cranford, NJ — photo 1"),
    image("crm-2026-07", "02-photo-02.jpg", "Corporate Headshots — Cranford, NJ — photo 2"),
    image("crm-2026-07", "03-photo-03.jpg", "Corporate Headshots — Cranford, NJ — photo 3"),
    image("crm-2026-07", "04-photo-04.jpg", "Corporate Headshots — Cranford, NJ — photo 4"),
    image("crm-2026-07", "05-photo-05.jpg", "Corporate Headshots — Cranford, NJ — photo 5"),
    image("crm-2026-07", "06-photo-06.jpg", "Corporate Headshots — Cranford, NJ — photo 6"),
    image("crm-2026-07", "07-photo-07.jpg", "Corporate Headshots — Cranford, NJ — photo 7"),
    image("crm-2026-07", "08-photo-08.jpg", "Corporate Headshots — Cranford, NJ — photo 8"),
    image("crm-2026-07", "09-photo-09.jpg", "Corporate Headshots — Cranford, NJ — photo 9"),
    image("crm-2026-07", "10-photo-10.jpg", "Corporate Headshots — Cranford, NJ — photo 10"),
  ],
};
