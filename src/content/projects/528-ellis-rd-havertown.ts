import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/528-ellis-rd-havertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/528-ellis-rd-havertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/528-ellis-rd-havertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "528-ellis-rd-havertown",
  title: "528 Ellis Rd, Havertown",
  description:
    "Real estate photography of 528 Ellis Rd, a home with a covered rear deck and a warm wood kitchen in Havertown, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-16",
      source: { system: "hdphotohub", siteId: 1780288 },
    },
  ],

  address: "528 Ellis Rd, Havertown, PA",
  locality: "Havertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 528 Ellis Rd in October 2024.",
    "The photos show the home in autumn color, a family room with leather sofas, a kitchen with wood cabinets and an island, a covered deck, comfortable bedrooms and a walk-in closet.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the home on a corner lot with autumn foliage"),
    image("main", "02-photo-02.jpg", "Family room with brown leather sofas and a patterned rug"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, a gray island and pendant lights"),
    image("main", "04-photo-04.jpg", "Covered wood deck with rocking chairs and a dining area"),
    image("main", "05-photo-05.jpg", "Laundry area with a stainless refrigerator and front-loading machines by a dark door"),
    image("main", "06-photo-06.jpg", "Bedroom with a wood dresser, ceiling fan and floral bedding"),
    image("main", "07-photo-07.jpg", "Bedroom with gray bedding and a bright window"),
    image("main", "08-photo-08.jpg", "Walk-in closet with hanging clothes and shelves"),
  ],
};
