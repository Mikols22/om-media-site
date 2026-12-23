import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1101-washington-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1101-washington-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1101-washington-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1101-washington-ave-philadelphia",
  title: "1101 Washington Ave, Philadelphia",
  description:
    "Real estate photography of 1101 Washington Ave, a brick warehouse converted into loft residences with a fitness center and skyline views in Philadelphia, PA, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-09",
      source: { system: "hdphotohub", siteId: 1403577 },
    },
    {
      id: "s361291",
      label: "September 2021",
      date: "2021-09-03",
      source: { system: "hdphotohub", siteId: 361291 },
    },
  ],

  address: "1101 Washington Ave, Philadelphia, PA",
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
    "OM Media photographed 1101 Washington Ave in September 2021 and April 2024.",
    "The photos show the brick loft building, units with exposed beams and brick, tall factory windows and modern kitchens, a fitness center and rooftop views across the city.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick loft building on Washington Avenue"),
    image("main", "02-photo-02.jpg", "Loft kitchen with exposed beams and a wood breakfast bar"),
    image("main", "03-photo-03.jpg", "Loft living area with a stair rail and tall windows"),
    image("main", "04-photo-04.jpg", "Loft with exposed beams and a staircase"),
    image("main", "05-photo-05.jpg", "Bathroom with white tile and a floating vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with white closet doors and wood floors"),
    image("main", "07-photo-07.jpg", "Metal staircase in a loft unit"),
    image("main", "08-photo-08.jpg", "Fitness center with treadmills and weights"),
    image("s361291", "01-photo-01.jpg", "Brick building on a sunny corner"),
    image("s361291", "02-photo-02.jpg", "Bathroom with a glass shower and white tile"),
    image("s361291", "03-photo-03.jpg", "Living room with exposed brick and factory windows"),
    image("s361291", "04-photo-04.jpg", "Brick building with a modern rooftop addition"),
    image("s361291", "05-photo-05.jpg", "Bedroom with tall windows and exposed ductwork"),
    image("s361291", "06-photo-06.jpg", "Kitchen with a wood island and exposed brick"),
    image("s361291", "07-photo-07.jpg", "Open loft living area with tall ceilings"),
    image("s361291", "08-photo-08.jpg", "Rooftop view across the Philadelphia skyline"),
  ],
};
