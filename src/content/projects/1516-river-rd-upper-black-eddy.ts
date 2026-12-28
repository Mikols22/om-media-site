import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1516-river-rd-upper-black-eddy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1516-river-rd-upper-black-eddy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1516-river-rd-upper-black-eddy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1516-river-rd-upper-black-eddy",
  title: "1516 River Rd, Upper Black Eddy",
  description:
    "Real estate photography of 1516 River Rd, a white farmhouse with a porch near the Delaware River in Upper Black Eddy, PA, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-21",
      source: { system: "hdphotohub", siteId: 572780 },
    },
  ],

  address: "1516 River Rd, Upper Black Eddy, PA",
  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1516 River Rd in May 2022.",
    "The photos show aerial views of the river and village, a white farmhouse with a porch, a winding staircase, a white kitchen with a professional range, a beamed sitting room and a bedroom with a canopy bed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the Delaware River and village"),
    image("main", "02-photo-02.jpg", "White farmhouse with a covered porch"),
    image("main", "03-photo-03.jpg", "Winding white staircase"),
    image("main", "04-photo-04.jpg", "White kitchen with a professional range and red pot"),
    image("main", "05-photo-05.jpg", "Sitting room with ceiling beams and hardwood floors"),
    image("main", "06-photo-06.jpg", "Bedroom with a black canopy bed"),
    image("main", "07-photo-07.jpg", "Bedroom doorways and hardwood floors"),
    image("main", "08-photo-08.jpg", "Canopy bed beneath exposed beams"),
  ],
};
