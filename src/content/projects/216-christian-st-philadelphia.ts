import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/216-christian-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/216-christian-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/216-christian-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "216-christian-st-philadelphia",
  title: "216 Christian St, Philadelphia",
  description:
    "Real estate photography of 216 Christian St, a brick townhome with a private patio and parking in Philadelphia, PA, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-16",
      source: { system: "hdphotohub", siteId: 885937 },
    },
  ],

  address: "216 Christian St, Philadelphia, PA",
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
    "OM Media photographed 216 Christian St in March 2023.",
    "The listing shows a brick facade, a bold orange powder room, an open wood kitchen with granite counters, a warm bedroom and a private patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhome with arched windows in Philadelphia"),
    image("main", "02-photo-02.jpg", "Orange powder room with a pedestal sink"),
    image("main", "03-photo-03.jpg", "Kitchen and dining area with wood cabinets"),
    image("main", "04-photo-04.jpg", "Kitchen with granite counters and pendant lights"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood vanity and glass shower"),
    image("main", "06-photo-06.jpg", "Bedroom with a patterned rug and wood dresser"),
    image("main", "07-photo-07.jpg", "Private patio with a table and chairs"),
    image("main", "08-photo-08.jpg", "Rear of the brick townhome with parking"),
  ],
};
