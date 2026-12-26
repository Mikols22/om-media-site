import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2016-bainbridge-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2016-bainbridge-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2016-bainbridge-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2016-bainbridge-st-philadelphia",
  title: "2016 Bainbridge St, Philadelphia",
  description:
    "Real estate photography of 2016 Bainbridge St, a red-brick rowhome with a private garden in Philadelphia, PA, listed by Allen Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-01",
      source: { system: "hdphotohub", siteId: 948978 },
    },
  ],

  address: "2016 Bainbridge St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2016 Bainbridge St in May 2023.",
    "The listing shows a classic brick facade, a leafy walled garden, rich hardwood floors and a white kitchen with a butcher-block island.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick rowhomes along Bainbridge Street in Philadelphia"),
    image("main", "02-photo-02.jpg", "Front door with a stone stoop and brick facade"),
    image("main", "03-photo-03.jpg", "Walled back garden with greenery and a patio"),
    image("main", "04-photo-04.jpg", "Garden path with planters and a wood fence"),
    image("main", "05-photo-05.jpg", "Bright room with hardwood floors and white walls"),
    image("main", "06-photo-06.jpg", "Bathroom with a white vanity and tiled walls"),
    image("main", "07-photo-07.jpg", "Staircase with white walls and hardwood floors"),
    image("main", "08-photo-08.jpg", "White kitchen with a butcher-block island and stainless-steel refrigerator"),
  ],
};
