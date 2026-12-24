import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/17-easthill-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/17-easthill-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/17-easthill-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "17-easthill-dr-doylestown",
  title: "17 Easthill Dr, Doylestown",
  description:
    "Real estate photography of 17 Easthill Dr, a Craftsman-style home with a pool and a stone-accented exterior in Doylestown, PA, listed by Amy Emery and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-31",
      source: { system: "hdphotohub", siteId: 1063566 },
    },
  ],

  address: "17 Easthill Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amy Emery",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 17 Easthill Dr in July 2023.",
    "The photos show an aerial view of the neighbourhood, the Craftsman-style home with stone accents, a dining area with a driftwood chandelier, a staircase with built-ins, a black-tiled shower, a bright bedroom and a pool with a lounge area.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home and wooded neighbourhood"),
    image("main", "02-photo-02.jpg", "Craftsman-style home with stone accents and a garage"),
    image("main", "03-photo-03.jpg", "Dining area with a driftwood chandelier and wood table"),
    image("main", "04-photo-04.jpg", "Staircase with white built-ins"),
    image("main", "05-photo-05.jpg", "Bathroom with a black-tiled shower"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and upholstered bed"),
    image("main", "07-photo-07.jpg", "Pool with lounge chairs and umbrella"),
    image("main", "08-photo-08.jpg", "Aerial view of the home and pool"),
  ],
};
