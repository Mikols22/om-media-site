import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3281-lower-mountain-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3281-lower-mountain-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3281-lower-mountain-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3281-lower-mountain-rd-furlong",
  title: "3281 Lower Mountain Rd, Furlong",
  description:
    "Real estate photography of 3281 Lower Mountain Rd, a stone home with a red door, fireplace and wood-ceilinged loft in Furlong, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-12",
      source: { system: "hdphotohub", siteId: 764331 },
    },
  ],

  address: "3281 Lower Mountain Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3281 Lower Mountain Rd in October 2022.",
    "The photos show a red front door with a horse-head knocker, a piano room, an open kitchen, a stone fireplace, a primary bedroom with teal walls and a loft with a wood-plank ceiling.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red front door with a horse-head knocker set in stone"),
    image("main", "02-photo-02.jpg", "Living room with a grand piano and blue accent wall"),
    image("main", "03-photo-03.jpg", "Open kitchen with dark counters and a breakfast bar"),
    image("main", "04-photo-04.jpg", "Stone fireplace with a framed painting above"),
    image("main", "05-photo-05.jpg", "Bedroom with teal walls and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Loft with a wood-plank ceiling and blue sofa"),
    image("main", "07-photo-07.jpg", "Laundry room with wood cabinets and a farmhouse sink"),
    image("main", "08-photo-08.jpg", "Stone exterior with a red door and garden"),
  ],
};
