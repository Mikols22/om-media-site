import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/242-paxson-lane-langhorne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/242-paxson-lane-langhorne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/242-paxson-lane-langhorne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "242-paxson-lane-langhorne",
  title: "242 Paxson Lane, Langhorne",
  description:
    "Real estate photography of 242 Paxson Lane, a classic two-storey colonial with a large rear deck and wide lawn in Langhorne, PA, listed by Martin Millner. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-31",
      source: { system: "hdphotohub", siteId: 236148 },
    },
  ],

  address: "242 Paxson Lane, Langhorne, PA",
  locality: "Langhorne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 242 Paxson Lane for Martin Millner in March 2021.",
    "The photos show a rich jewel-toned study, a kitchen with stainless appliances and tile backsplash, warm bedrooms and a spacious deck overlooking the backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey colonial with a broad front lawn and mature trees"),
    image("main", "02-photo-02.jpg", "Study with rich patterned wallpaper, leather seating and a lantern light"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinetry, stainless appliances and a tiled backsplash"),
    image("main", "04-photo-04.jpg", "Bedroom with a sleigh bed, ceiling fan and warm gold walls"),
    image("main", "05-photo-05.jpg", "Bedroom with sage walls and a golden bedspread"),
    image("main", "06-photo-06.jpg", "Primary bedroom with a sleigh bed and blue bedding"),
    image("main", "07-photo-07.jpg", "Rear deck with outdoor dining sets"),
    image("main", "08-photo-08.jpg", "Back of the home with a large deck and green lawn"),
  ],
};
