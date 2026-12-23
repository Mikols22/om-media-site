import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/169-deep-run-rd-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/169-deep-run-rd-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/169-deep-run-rd-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "169-deep-run-rd-perkasie",
  title: "169 Deep Run Rd, Perkasie",
  description:
    "Real estate photography of 169 Deep Run Rd, a ranch home with colorful rooms on a wide tree-lined lot in Perkasie, PA, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-09",
      source: { system: "hdphotohub", siteId: 1372318 },
    },
  ],

  address: "169 Deep Run Rd, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 169 Deep Run Rd in April 2024.",
    "The photos show a ranch home on a broad lawn, a family room with a brick fireplace, a sunny yellow kitchen, a mint-green bedroom, a home office and a spacious yard framed by mature trees and a split-rail fence.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home on a wide lawn with tall trees"),
    image("main", "02-photo-02.jpg", "Family room with a brick fireplace and teal sofa"),
    image("main", "03-photo-03.jpg", "Kitchen with yellow walls and white cabinets"),
    image("main", "04-photo-04.jpg", "Kitchen with yellow walls opening to the living area"),
    image("main", "05-photo-05.jpg", "Mint-green bedroom with a plaid rug"),
    image("main", "06-photo-06.jpg", "Home office with a desk and window"),
    image("main", "07-photo-07.jpg", "Backyard lawn with a split-rail fence and trees"),
    image("main", "08-photo-08.jpg", "Spacious yard lined with mature trees"),
  ],
};
