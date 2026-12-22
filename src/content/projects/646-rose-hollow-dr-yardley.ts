import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/646-rose-hollow-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/646-rose-hollow-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/646-rose-hollow-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "646-rose-hollow-dr-yardley",
  title: "646 Rose Hollow Dr, Yardley",
  description:
    "Real estate photography of 646 Rose Hollow Dr, a gray-sided home with a cozy fireplace living room in Yardley, PA, listed by Mary Mazza and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-21",
      source: { system: "hdphotohub", siteId: 1927374 },
    },
  ],

  address: "646 Rose Hollow Dr, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 646 Rose Hollow Dr in January 2025.",
    "The photos show a welcoming entry with a red front door, a living room with a fireplace, a kitchen with cream cabinets and granite counters, a home office, comfortable bedrooms and an organized garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry with a red front door, tile floor and a sitting area"),
    image("main", "02-photo-02.jpg", "Living room with a lit fireplace, sofas and a wall-mounted TV"),
    image("main", "03-photo-03.jpg", "Kitchen with cream cabinets, dark granite counters and a stainless range"),
    image("main", "04-photo-04.jpg", "Home office with a multi-monitor desk setup and a chandelier"),
    image("main", "05-photo-05.jpg", "Bedroom with a patchwork quilt and bright windows"),
    image("main", "06-photo-06.jpg", "Bedroom with a wood dresser and a view into a blue room"),
    image("main", "07-photo-07.jpg", "Garage with storage shelving and a white overhead door"),
    image("main", "08-photo-08.jpg", "Rear of the gray-sided home with a white picket fence"),
  ],
};
