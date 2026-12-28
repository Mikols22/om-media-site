import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/495-shurs-ln-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/495-shurs-ln-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/495-shurs-ln-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "495-shurs-ln-philadelphia",
  title: "495 Shurs Ln, Philadelphia",
  description:
    "Real estate photography of 495 Shurs Ln, a brick twin with a terraced front garden in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-29",
      source: { system: "hdphotohub", siteId: 678943 },
    },
  ],

  address: "495 Shurs Ln, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 495 Shurs Ln in July 2022.",
    "The photos show a brick home above a garden walk, soft blue rooms with hardwood floors and ceiling fans, a white bathroom and a kitchen with stainless appliances.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick home above a terraced front garden and steps"),
    image("main", "02-photo-02.jpg", "Brick exterior seen from the side yard"),
    image("main", "03-photo-03.jpg", "Light blue room with hardwood floors and a ceiling fan"),
    image("main", "04-photo-04.jpg", "Blue bedroom with two windows and a ceiling fan"),
    image("main", "05-photo-05.jpg", "White bathroom with a pedestal sink and wainscoting"),
    image("main", "06-photo-06.jpg", "Living room with blue walls and the staircase beyond"),
    image("main", "07-photo-07.jpg", "Dining area with a chandelier and blue accent wall"),
    image("main", "08-photo-08.jpg", "Kitchen with white cabinets and a stainless refrigerator"),
  ],
};
