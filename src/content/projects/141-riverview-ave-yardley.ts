import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/141-riverview-ave-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/141-riverview-ave-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/141-riverview-ave-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "141-riverview-ave-yardley",
  title: "141 Riverview Ave, Yardley",
  description:
    "Real estate photography of 141 Riverview Ave, a home with hardwood floors, built-in shelving and a stone fire-pit patio in Yardley, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-11",
      source: { system: "hdphotohub", siteId: 2024091 },
    },
  ],

  address: "141 Riverview Ave, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 141 Riverview Ave in Yardley in March 2025.",
    "The photos show the home at the end of its driveway, an open living area with a curved sofa, a reading room with dark built-in shelves, a bedroom with skylights, a glass shower and a stone patio in the backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a garage at the end of a sloping driveway"),
    image("main", "02-photo-02.jpg", "Open living area with a curved white sofa and kitchen beyond"),
    image("main", "03-photo-03.jpg", "Room with dark built-in shelving and a pink velvet chair"),
    image("main", "04-photo-04.jpg", "Hallway with white closets and a laundry nook"),
    image("main", "05-photo-05.jpg", "Bedroom with skylights and hardwood floors"),
    image("main", "06-photo-06.jpg", "Bathroom with a glass-enclosed shower"),
    image("main", "07-photo-07.jpg", "Round stone patio in the backyard"),
    image("main", "08-photo-08.jpg", "Rear of the home with a sunroom and lawn"),
  ],
};
