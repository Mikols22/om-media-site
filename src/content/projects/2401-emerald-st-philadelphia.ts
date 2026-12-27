import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2401-emerald-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2401-emerald-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2401-emerald-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2401-emerald-st-philadelphia",
  title: "2401 Emerald St, Philadelphia",
  description:
    "Real estate photography of 2401 Emerald St, a modern building with a weathered-steel facade and a fitness center in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-18",
      source: { system: "hdphotohub", siteId: 826171 },
    },
  ],

  address: "2401 Emerald St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2401 Emerald St in January 2023.",
    "The photos show the building's rust-toned steel facade with round windows, its brick-and-glass neighbor and an equipped fitness room with an open staircase.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Street view of the building's rust-toned steel facade"),
    image("main", "02-photo-02.jpg", "Facade with round porthole windows and modern balconies"),
    image("main", "03-photo-03.jpg", "Building corner with weathered steel and brick sections"),
    image("main", "04-photo-04.jpg", "Angled view of the facade along the street"),
    image("main", "05-photo-05.jpg", "Fitness room with weight machines beside an open staircase"),
    image("main", "06-photo-06.jpg", "Gym with treadmills and a cable machine"),
    image("main", "07-photo-07.jpg", "Fitness area with a weight bench and floating stairs"),
    image("main", "08-photo-08.jpg", "Brick-and-glass building on the corner under blue sky"),
  ],
};
