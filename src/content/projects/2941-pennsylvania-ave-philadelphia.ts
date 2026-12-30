import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2941-pennsylvania-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2941-pennsylvania-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2941-pennsylvania-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2941-pennsylvania-ave-philadelphia",
  title: "2941 Pennsylvania Ave, Philadelphia",
  description:
    "Real estate photography of 2941 Pennsylvania Ave, a brick rowhome in Philadelphia, PA, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-10",
      source: { system: "hdphotohub", siteId: 471679 },
    },
  ],

  address: "2941 Pennsylvania Ave, Philadelphia, PA",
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
    "OM Media photographed 2941 Pennsylvania Ave for Melanie Stecura in February 2022. The listing shows a classic brick facade, a cozy living room with hardwood floors, a kitchen with a hand-painted floral tile backsplash and a canopy bed in the main bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhome facade with arched doorways and a bare tree in front"),
    image("main", "02-photo-02.jpg", "Living room with a beige sofa set, round coffee table and hardwood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with a hand-painted floral tile backsplash above a gas cooktop"),
    image("main", "04-photo-04.jpg", "Home office with a desk, a green card table and two wooden chairs"),
    image("main", "05-photo-05.jpg", "Bedroom with a blue quilt, wood dresser and navy rug"),
    image("main", "06-photo-06.jpg", "Bedroom with a four-poster canopy bed and a white wardrobe"),
    image("main", "07-photo-07.jpg", "Bathroom with a tub, wood vanity and pink flowers"),
    image("main", "08-photo-08.jpg", "Rear parking area behind the row of homes"),
  ],
};
