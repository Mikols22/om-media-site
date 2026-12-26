import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/301-s-broad-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/301-s-broad-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/301-s-broad-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "301-s-broad-st-philadelphia",
  title: "301 S Broad St, Philadelphia",
  description:
    "Real estate photography of a high-rise residence at 301 S Broad St in Philadelphia, PA, with floor-to-ceiling windows and skyline views, listed by Doug Pearson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-06",
      source: { system: "hdphotohub", siteId: 882088 },
    },
  ],

  address: "301 S Broad St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Doug Pearson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 301 S Broad St in March 2023.",
    "The listing shows sweeping views of the Philadelphia skyline and river, a white kitchen with wall-to-wall windows, hardwood floors and a bath with a freestanding tub beside the glass.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Philadelphia skyline seen from the residence"),
    image("main", "02-photo-02.jpg", "View over South Philadelphia rowhomes to the river"),
    image("main", "03-photo-03.jpg", "White kitchen with floor-to-ceiling windows"),
    image("main", "04-photo-04.jpg", "Open kitchen and living area with city views"),
    image("main", "05-photo-05.jpg", "Hallway with white doors and hardwood floors"),
    image("main", "06-photo-06.jpg", "Corner room with floor-to-ceiling windows"),
    image("main", "07-photo-07.jpg", "Freestanding tub beside a window with skyline views"),
    image("main", "08-photo-08.jpg", "Bright empty room with hardwood floors"),
  ],
};
