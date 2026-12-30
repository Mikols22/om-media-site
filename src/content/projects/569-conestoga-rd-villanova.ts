import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/569-conestoga-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/569-conestoga-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/569-conestoga-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "569-conestoga-rd-villanova",
  title: "569 Conestoga Rd, Villanova",
  description:
    "Real estate photography of 569 Conestoga Rd, a classic home with a fireplace, a screened porch and a garden pool in Villanova, PA, listed by Mark Hildebrand and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-15",
      source: { system: "hdphotohub", siteId: 394849 },
    },
  ],

  address: "569 Conestoga Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 569 Conestoga Rd for Mark Hildebrand in October 2021. The listing shows a dining room with a deep fireplace, a wood-panelled fireplace wall, a long screened porch and a rectangular pool set in lush gardens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dining room with a large fireplace and hardwood floors"),
    image("main", "02-photo-02.jpg", "Living room fireplace with wood panelling and built-in shelves"),
    image("main", "03-photo-03.jpg", "Long screened porch with a blue floor and seating"),
    image("main", "04-photo-04.jpg", "Sitting room with a teal door and armchair"),
    image("main", "05-photo-05.jpg", "Bedroom with a dormer window and teal doors"),
    image("main", "06-photo-06.jpg", "Rectangular pool in a lush garden"),
    image("main", "07-photo-07.jpg", "Aerial view of the home, pool and grounds"),
    image("main", "08-photo-08.jpg", "Brick path through gardens beside the house"),
  ],
};
