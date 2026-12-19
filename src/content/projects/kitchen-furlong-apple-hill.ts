import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-furlong-apple-hill";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-furlong-apple-hill/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-furlong-apple-hill.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-furlong-apple-hill",
  title: "A Kitchen at Apple Hill — Furlong",
  description:
    "A rustic-modern kitchen in Furlong with cabinetry by Village Handcrafted, built by Worthington & Shagen — photographed for a design contest.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-02",
      source: { system: "hdphotohub", siteId: 2788066 },
    },
    {
      id: "s2785609",
      label: "January 2026",
      date: "2026-01-30",
      source: { system: "hdphotohub", siteId: 2785609 },
    },
    {
      id: "s2758850",
      label: "January 2026",
      date: "2026-01-23",
      source: { system: "hdphotohub", siteId: 2758850 },
    },
  ],

  locality: "Furlong, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Worthington & Shagen",
      role: "Builder",
    },
    {
      name: "Village Handcrafted Cabinetry",
      role: "Cabinetmaker",
    },
    {
      name: "Wolstenholme Associates",
      role: "Architect",
    },
  ],

  intro: [
    "Rift oak and reclaimed timber, a pro range and a glass-front wine fridge, shot in detail for the contest entry.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Kitchen at Apple Hill — Furlong — photo 1"),
    image("main", "02-photo-02.jpg", "A Kitchen at Apple Hill — Furlong — photo 2"),
    image("main", "03-photo-03.jpg", "A Kitchen at Apple Hill — Furlong — photo 3"),
    image("main", "04-photo-04.jpg", "A Kitchen at Apple Hill — Furlong — photo 4"),
    image("main", "05-photo-05.jpg", "A Kitchen at Apple Hill — Furlong — photo 5"),
    image("main", "06-photo-06.jpg", "A Kitchen at Apple Hill — Furlong — photo 6"),
    image("main", "07-photo-07.jpg", "A Kitchen at Apple Hill — Furlong — photo 7"),
    image("main", "08-photo-08.jpg", "A Kitchen at Apple Hill — Furlong — photo 8"),
    image("s2785609", "01-photo-01.jpg", "A Kitchen at Apple Hill — Furlong — photo 1"),
    image("s2785609", "02-photo-02.jpg", "A Kitchen at Apple Hill — Furlong — photo 2"),
    image("s2785609", "03-photo-03.jpg", "A Kitchen at Apple Hill — Furlong — photo 3"),
    image("s2785609", "04-photo-04.jpg", "A Kitchen at Apple Hill — Furlong — photo 4"),
    image("s2785609", "05-photo-05.jpg", "A Kitchen at Apple Hill — Furlong — photo 5"),
    image("s2785609", "06-photo-06.jpg", "A Kitchen at Apple Hill — Furlong — photo 6"),
    image("s2785609", "07-photo-07.jpg", "A Kitchen at Apple Hill — Furlong — photo 7"),
    image("s2785609", "08-photo-08.jpg", "A Kitchen at Apple Hill — Furlong — photo 8"),
    image("s2758850", "01-photo-01.jpg", "A Kitchen at Apple Hill — Furlong — photo 1"),
    image("s2758850", "02-photo-02.jpg", "A Kitchen at Apple Hill — Furlong — photo 2"),
    image("s2758850", "03-photo-03.jpg", "A Kitchen at Apple Hill — Furlong — photo 3"),
    image("s2758850", "04-photo-04.jpg", "A Kitchen at Apple Hill — Furlong — photo 4"),
    image("s2758850", "05-photo-05.jpg", "A Kitchen at Apple Hill — Furlong — photo 5"),
    image("s2758850", "06-photo-06.jpg", "A Kitchen at Apple Hill — Furlong — photo 6"),
    image("s2758850", "07-photo-07.jpg", "A Kitchen at Apple Hill — Furlong — photo 7"),
    image("s2758850", "08-photo-08.jpg", "A Kitchen at Apple Hill — Furlong — photo 8"),
  ],
};
