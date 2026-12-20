import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/15137-ina-dr-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/15137-ina-dr-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/15137-ina-dr-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "15137-ina-dr-philadelphia",
  title: "15137 Ina Dr, Philadelphia",
  description:
    "Real estate photography of 15137 Ina Dr, a family home in Northeast Philadelphia, listed by Martin Millner.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-29",
      source: { system: "hdphotohub", siteId: 2631796 },
    },
  ],

  address: "15137 Ina Dr, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia home in October 2025.",
    "The set covers the living room, updated kitchen, bath and bedrooms, plus the lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of 15137 Ina Dr with a lawn"),
    image("main", "02-photo-02.jpg", "Living room with a leather sofa"),
    image("main", "03-photo-03.jpg", "Second view of the living room"),
    image("main", "04-photo-04.jpg", "Kitchen with stainless appliances"),
    image("main", "05-photo-05.jpg", "Bath with white wainscoting"),
    image("main", "06-photo-06.jpg", "Bedroom with blue walls"),
    image("main", "07-photo-07.jpg", "Nursery with a pink crib"),
    image("main", "08-photo-08.jpg", "Lower level with laundry"),
  ],
};
