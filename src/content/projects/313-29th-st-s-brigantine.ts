import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/313-29th-st-s-brigantine";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/313-29th-st-s-brigantine/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/313-29th-st-s-brigantine.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "313-29th-st-s-brigantine",
  title: "313 29th St S, Brigantine",
  description:
    "Real estate photography of 313 29th St S, a multi-level shore home with ocean-view balconies steps from the beach in Brigantine, NJ, listed by Maryanne Gallagher and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-20",
      source: { system: "hdphotohub", siteId: 349110 },
    },
  ],

  address: "313 29th St S, Brigantine, NJ",
  locality: "Brigantine, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Maryanne Gallagher",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Brigantine listing in August 2021. Highlights include the wide sandy beach nearby, stacked balconies with ocean views, two fireplaces and a dramatic dusk exterior.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Wide sandy beach and ocean under a blue sky"),
    image("main", "02-photo-02.jpg", "Family room with a stacked stone fireplace, wet bar and beverage fridge"),
    image("main", "03-photo-03.jpg", "Grey shingle shore home with stacked balconies and a chimney"),
    image("main", "04-photo-04.jpg", "Covered balcony with seating and views over the rooftops toward the water"),
    image("main", "05-photo-05.jpg", "Herringbone marble tile detail"),
    image("main", "06-photo-06.jpg", "Stacked balconies with white railings"),
    image("main", "07-photo-07.jpg", "Open living room with a fireplace, hardwood floors and kitchen beyond"),
    image("main", "08-photo-08.jpg", "Shore home lit up at dusk with balconies glowing"),
  ],
};
