import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/720-s-2nd-st-g-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/720-s-2nd-st-g-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/720-s-2nd-st-g-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "720-s-2nd-st-g-philadelphia",
  title: "720 S 2nd St #G, Philadelphia",
  description:
    "Real estate photography of 720 S 2nd St #G, a new-construction Philadelphia home with a grey and marble kitchen, black pendant lights and modern finishes, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-13",
      source: { system: "hdphotohub", siteId: 1043557 },
    },
  ],

  address: "720 S 2nd St #G, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in July 2023.",
    "Highlights include a sleek grey kitchen with marble waterfall island and black pendants, a white range set against a marble backsplash and bright, minimalist bedrooms and baths.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living area with black-framed windows opening to the kitchen"),
    image("main", "02-photo-02.jpg", "Grey kitchen with marble island and black pendant lights"),
    image("main", "03-photo-03.jpg", "Range hood and pendant over the marble counters"),
    image("main", "04-photo-04.jpg", "White range against a marble-look backsplash"),
    image("main", "05-photo-05.jpg", "Kitchen island with pendants and grey cabinetry"),
    image("main", "06-photo-06.jpg", "Bathroom vanity with backlit mirror"),
    image("main", "07-photo-07.jpg", "Hallway with black stair railing and bathroom beyond"),
    image("main", "08-photo-08.jpg", "Bright empty bedroom with black-framed windows"),
  ],
};
