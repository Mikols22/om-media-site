import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/602-platte-rd-fairless-hills";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/602-platte-rd-fairless-hills/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/602-platte-rd-fairless-hills.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "602-platte-rd-fairless-hills",
  title: "602 Platte Rd, Fairless Hills",
  description:
    "602 Platte Rd in Fairless Hills — listing photography for Madeline Jones, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-27",
      source: { system: "hdphotohub", siteId: 350119 },
    },
  ],

  address: "602 Platte Rd, Fairless Hills, PA",
  locality: "Fairless Hills, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Madeline Jones's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "602 Platte Rd, Fairless Hills — photo 1"),
    image("main", "02-photo-02.jpg", "602 Platte Rd, Fairless Hills — photo 2"),
    image("main", "03-photo-03.jpg", "602 Platte Rd, Fairless Hills — photo 3"),
    image("main", "04-photo-04.jpg", "602 Platte Rd, Fairless Hills — photo 4"),
    image("main", "05-photo-05.jpg", "602 Platte Rd, Fairless Hills — photo 5"),
    image("main", "06-photo-06.jpg", "602 Platte Rd, Fairless Hills — photo 6"),
    image("main", "07-photo-07.jpg", "602 Platte Rd, Fairless Hills — photo 7"),
    image("main", "08-photo-08.jpg", "602 Platte Rd, Fairless Hills — photo 8"),
  ],
};
