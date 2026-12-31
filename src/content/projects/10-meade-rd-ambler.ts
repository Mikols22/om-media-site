import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-meade-rd-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-meade-rd-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-meade-rd-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-meade-rd-ambler",
  title: "10 Meade Rd, Ambler",
  description:
    "Real estate photography of 10 Meade Rd, a stone colonial with a rocking-chair porch, white kitchen and fire pit in Ambler, PA, listed by Rachel Crowl-McGrath and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-17",
      source: { system: "hdphotohub", siteId: 348533 },
    },
  ],

  address: "10 Meade Rd, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rachel Crowl-McGrath",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Ambler listing in August 2021. The photos show a stone colonial with a welcoming front porch, a white kitchen with a butcher-block island and a stone fire pit surrounded by Adirondack chairs.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone colonial with an attached garage and landscaped lawn"),
    image("main", "02-photo-02.jpg", "Stone front porch with white rocking chairs and a red door"),
    image("main", "03-photo-03.jpg", "White kitchen with a butcher-block island and pendant lights"),
    image("main", "04-photo-04.jpg", "Laundry area with white cabinetry and framed art"),
    image("main", "05-photo-05.jpg", "Bedroom with a dark wood bed, patterned rug and hardwood floors"),
    image("main", "06-photo-06.jpg", "Bathroom with aqua walls and a white vanity"),
    image("main", "07-photo-07.jpg", "Gravel fire pit area with white Adirondack chairs"),
    image("main", "08-photo-08.jpg", "Broad green lawn with mature trees and neighbouring homes"),
  ],
};
