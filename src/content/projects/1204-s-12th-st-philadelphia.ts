import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1204-s-12th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1204-s-12th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1204-s-12th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1204-s-12th-st-philadelphia",
  title: "1204 S 12th St, Philadelphia",
  description:
    "Real estate photography of 1204 S 12th St, a modern townhome with a garage, hardwood floors and a rooftop deck in Philadelphia, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-29",
      source: { system: "hdphotohub", siteId: 2253173 },
    },
  ],

  address: "1204 S 12th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1204 S 12th St in Philadelphia in May 2025.",
    "The photos show a red front door beside a covered garage, hardwood floors with dark stair treads, an open kitchen and dining area and a rooftop deck with skyline views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Covered garage and red front door with potted plants"),
    image("main", "02-photo-02.jpg", "Entry hall with hardwood floors and white doors"),
    image("main", "03-photo-03.jpg", "Open kitchen with wood cabinets and a dining table"),
    image("main", "04-photo-04.jpg", "Bedroom with light blue walls and a navy bedspread"),
    image("main", "05-photo-05.jpg", "Bathroom glimpsed beyond a hallway and stairs"),
    image("main", "06-photo-06.jpg", "Staircase with dark wood treads and white walls"),
    image("main", "07-photo-07.jpg", "Rooftop deck with city views under a blue sky"),
    image("main", "08-photo-08.jpg", "Modern townhome exterior with grey siding on a city street"),
  ],
};
