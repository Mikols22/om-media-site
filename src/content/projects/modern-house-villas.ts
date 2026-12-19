import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-house-villas";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-house-villas/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-house-villas.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-house-villas",
  title: "A Modern House — Villas",
  description:
    "A modern bayside house in Villas, NJ, designed by OSK Architecture and built by D.L. Miner Construction — timber ceilings, a glass stair and decks over the water.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-13",
      source: { system: "hdphotohub", siteId: 1664082 },
    },
    {
      id: "s1537249",
      label: "June 2024",
      date: "2024-06-10",
      source: { system: "hdphotohub", siteId: 1537249 },
    },
  ],

  locality: "Villas, NJ",

  industries: ["commercial", "architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "D.L. Miner Construction",
      role: "Builder",
    },
    {
      name: "Paul Kiss",
      role: "Architect",
      company: "OSK Architecture",
    },
  ],

  intro: [
    "Clean modern lines on the Delaware Bay: dark cladding outside, warm timber and glass inside, and decks that look straight out to the water.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Modern House — Villas — photo 1"),
    image("main", "02-photo-02.jpg", "A Modern House — Villas — photo 2"),
    image("main", "03-photo-03.jpg", "A Modern House — Villas — photo 3"),
    image("main", "04-photo-04.jpg", "A Modern House — Villas — photo 4"),
    image("main", "05-photo-05.jpg", "A Modern House — Villas — photo 5"),
    image("main", "06-photo-06.jpg", "A Modern House — Villas — photo 6"),
    image("main", "07-photo-07.jpg", "A Modern House — Villas — photo 7"),
    image("main", "08-photo-08.jpg", "A Modern House — Villas — photo 8"),
    image("s1537249", "01-photo-01.jpg", "A Modern House — Villas — photo 1"),
    image("s1537249", "02-photo-02.jpg", "A Modern House — Villas — photo 2"),
    image("s1537249", "03-photo-03.jpg", "A Modern House — Villas — photo 3"),
    image("s1537249", "04-photo-04.jpg", "A Modern House — Villas — photo 4"),
    image("s1537249", "05-photo-05.jpg", "A Modern House — Villas — photo 5"),
    image("s1537249", "06-photo-06.jpg", "A Modern House — Villas — photo 6"),
    image("s1537249", "07-photo-07.jpg", "A Modern House — Villas — photo 7"),
    image("s1537249", "08-photo-08.jpg", "A Modern House — Villas — photo 8"),
  ],
};
