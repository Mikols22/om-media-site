import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/20-columbia-dr-bernardsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/20-columbia-dr-bernardsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/20-columbia-dr-bernardsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "20-columbia-dr-bernardsville",
  title: "20 Columbia Dr, Bernardsville",
  description:
    "Real estate photography of 20 Columbia Dr, a split-level home in Bernardsville, NJ, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-20",
      source: { system: "hdphotohub", siteId: 865581 },
    },
  ],

  address: "20 Columbia Dr, Bernardsville, NJ",
  locality: "Bernardsville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 20 Columbia Dr in February 2023.",
    "The listing shows a split-level on a sloping lawn, a bright entry, a living room with wood-look floors, a white kitchen and calm bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Split-level home on a sloping lawn in Bernardsville"),
    image("main", "02-photo-02.jpg", "Entry with a fanlight door and wood stairs"),
    image("main", "03-photo-03.jpg", "Living room with recliners and wood-look floors"),
    image("main", "04-photo-04.jpg", "White kitchen with a breakfast table and stainless appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with grey walls and a large bed"),
    image("main", "06-photo-06.jpg", "Bathroom with a granite vanity"),
    image("main", "07-photo-07.jpg", "Bedroom with patterned pillows and a window"),
    image("main", "08-photo-08.jpg", "Rear of the home with a lawn"),
  ],
};
