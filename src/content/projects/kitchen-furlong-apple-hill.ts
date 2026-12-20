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
    "Kitchen and appliance photography at Apple Hill in Furlong, PA — a professional range with red knobs, integrated dishwashers and reclaimed-wood and stone finishes.",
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
    "OM Media photographed this Furlong kitchen over three visits in January and February 2026.",
    "A pro-style range, a stone and reclaimed-wood hearth wall and panel-ready dishwashers give the kitchen a rustic, chef-ready character.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with reclaimed wood cabinetry and an open dishwasher"),
    image("main", "02-photo-02.jpg", "Pro range under a stone hearth wall"),
    image("main", "03-photo-03.jpg", "Red range knobs and stainless handle detail"),
    image("main", "04-photo-04.jpg", "Open dishwasher racks from above"),
    image("main", "05-photo-05.jpg", "Dishwasher opened beside wood cabinetry"),
    image("main", "06-photo-06.jpg", "Professional range with red knobs"),
    image("main", "07-photo-07.jpg", "White kitchen with a wood island"),
    image("main", "08-photo-08.jpg", "Kitchen with stone wall and range"),
    image("s2785609", "01-photo-01.jpg", "Wood cabinetry and open dishwasher"),
    image("s2785609", "02-photo-02.jpg", "Stone hearth over the range"),
    image("s2785609", "03-photo-03.jpg", "Kitchen with reclaimed wood cabinetry and an open dishwasher"),
    image("s2785609", "04-photo-04.jpg", "Pro range under a stone hearth wall"),
    image("s2785609", "05-photo-05.jpg", "Red range knobs and stainless handle detail"),
    image("s2785609", "06-photo-06.jpg", "Open dishwasher racks from above"),
    image("s2785609", "07-photo-07.jpg", "Dishwasher opened beside wood cabinetry"),
    image("s2785609", "08-photo-08.jpg", "Professional range with red knobs"),
    image("s2758850", "01-photo-01.jpg", "White kitchen with a wood island"),
    image("s2758850", "02-photo-02.jpg", "Kitchen with stone wall and range"),
    image("s2758850", "03-photo-03.jpg", "Wood cabinetry and open dishwasher"),
    image("s2758850", "04-photo-04.jpg", "Stone hearth over the range"),
    image("s2758850", "05-photo-05.jpg", "Kitchen with reclaimed wood cabinetry and an open dishwasher"),
    image("s2758850", "06-photo-06.jpg", "Pro range under a stone hearth wall"),
    image("s2758850", "07-photo-07.jpg", "Red range knobs and stainless handle detail"),
    image("s2758850", "08-photo-08.jpg", "Open dishwasher racks from above"),
  ],
};
