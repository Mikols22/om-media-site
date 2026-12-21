import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4-steeplechase-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4-steeplechase-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4-steeplechase-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4-steeplechase-dr-doylestown",
  title: "4 Steeplechase Dr, Doylestown",
  description:
    "Real estate photography of 4 Steeplechase Dr, a colonial with an in-ground pool and an outdoor kitchen in Doylestown, PA, listed by Caitlin Deppeler and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-05",
      source: { system: "hdphotohub", siteId: 2157638 },
    },
  ],

  address: "4 Steeplechase Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caitlin Deppeler",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4 Steeplechase Dr in Doylestown in May 2025.",
    "The photos show a formal dining room, a kitchen with a cherry island and stainless hood, a family room with a fireplace, a spa-style bath and a backyard with a stone outdoor kitchen and pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a long driveway and mature trees"),
    image("main", "02-photo-02.jpg", "Dining room with a chandelier and china cabinet"),
    image("main", "03-photo-03.jpg", "Kitchen with a cherry island, granite counters and stainless hood"),
    image("main", "04-photo-04.jpg", "Family room with a fireplace and ceiling fan"),
    image("main", "05-photo-05.jpg", "Bathroom with a glass shower and wood vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and windows"),
    image("main", "07-photo-07.jpg", "Stone outdoor kitchen with a pergola on the patio"),
    image("main", "08-photo-08.jpg", "In-ground pool with patio and privacy fence"),
  ],
};
