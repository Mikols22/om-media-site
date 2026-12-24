import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/44-stacey-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/44-stacey-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/44-stacey-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "44-stacey-dr-doylestown",
  title: "44 Stacey Dr, Doylestown",
  description:
    "Real estate photography of 44 Stacey Dr, a family home with a bright dining room and a patio garden in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-02",
      source: { system: "hdphotohub", siteId: 1157641 },
    },
  ],

  address: "44 Stacey Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 44 Stacey Dr in October 2023.",
    "The photos show the home behind a green lawn, a dining room with a chandelier and garden view, a white kitchen with a mosaic backsplash, a playful kids' room and a stone patio with an umbrella table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a green front lawn and mature trees"),
    image("main", "02-photo-02.jpg", "Dining room with a chandelier, wood table and large window"),
    image("main", "03-photo-03.jpg", "White kitchen with a mosaic backsplash and stainless appliances"),
    image("main", "04-photo-04.jpg", "Bathroom with a glass shower and dark vanity"),
    image("main", "05-photo-05.jpg", "Upstairs hallway with a wood staircase railing"),
    image("main", "06-photo-06.jpg", "Colourful kids' bedroom with bookshelves"),
    image("main", "07-photo-07.jpg", "Entry with a burgundy front door and coat hooks"),
    image("main", "08-photo-08.jpg", "Stone patio with an umbrella table and play set"),
  ],
};
