import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/532-skunk-hollow-road-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/532-skunk-hollow-road-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/532-skunk-hollow-road-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "532-skunk-hollow-road-chalfont",
  title: "532 Skunk Hollow Road, Chalfont",
  description:
    "Real estate photography of 532 Skunk Hollow Road, a white farmhouse with a wood-stove sunroom, patio pergola and open acreage in Chalfont, PA, listed by Martin Millner.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-13",
      source: { system: "hdphotohub", siteId: 239723 },
    },
  ],

  address: "532 Skunk Hollow Road, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 532 Skunk Hollow Road in Chalfont in April 2021.",
    "A white farmhouse on open grounds, a patio pergola, a vaulted sunroom with a wood stove and an aerial of the property stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse across a green lawn"),
    image("main", "02-photo-02.jpg", "Patio with a pergola beside the house"),
    image("main", "03-photo-03.jpg", "Family room with a leather sofa and wood cabinet"),
    image("main", "04-photo-04.jpg", "Vaulted sunroom with a wood stove and windows"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and wood bed"),
    image("main", "06-photo-06.jpg", "Bedroom with a blue armchair and white dresser"),
    image("main", "07-photo-07.jpg", "Garage and long driveway"),
    image("main", "08-photo-08.jpg", "Aerial of the home on open, tree-dotted acreage"),
  ],
};
