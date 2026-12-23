import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3735-palisades-dr-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3735-palisades-dr-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3735-palisades-dr-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3735-palisades-dr-philadelphia",
  title: "3735 Palisades Dr, Philadelphia",
  description:
    "Real estate photography of 3735 Palisades Dr, a home with an open living area and a private backyard in Philadelphia, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-08",
      source: { system: "hdphotohub", siteId: 1446072 },
    },
  ],

  address: "3735 Palisades Dr, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3735 Palisades Dr in May 2024.",
    "The photos show a home on a leafy street, a living room with a blue sofa and hardwood floors, a dining area, a kitchen with wood cabinets, a bright bedroom and a reading nook with built-in shelves.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home on a leafy residential street"),
    image("main", "02-photo-02.jpg", "Living room with a blue sofa and hardwood floors"),
    image("main", "03-photo-03.jpg", "Dining area with a wood table beside the stairs"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and white appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with a white bedframe and ceiling fan"),
    image("main", "06-photo-06.jpg", "Reading nook with built-in bookshelves and a white chair"),
    image("main", "07-photo-07.jpg", "Rear of the home with a patio"),
    image("main", "08-photo-08.jpg", "Home and backyard lawn beside neighboring houses"),
  ],
};
