import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/14-ledge-lane-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/14-ledge-lane-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/14-ledge-lane-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "14-ledge-lane-pipersville",
  title: "14 Ledge Lane, Pipersville",
  description:
    "Real estate photography of 14 Ledge Lane, a cottage-style home with a yellow front door and wooded grounds in Pipersville, PA, listed by Georgi Sensing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-18",
      source: { system: "hdphotohub", siteId: 1991387 },
    },
  ],

  address: "14 Ledge Lane, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Georgi Sensing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 14 Ledge Lane in February 2025.",
    "The photos show a cottage with a cheerful yellow door, a kitchen with wood cabinetry and a white island, a vaulted wood-ceiling dining room, sunny bedrooms and a detached garage set among the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a cottage-style home with a bright yellow front door and wooded lot"),
    image("main", "02-photo-02.jpg", "Kitchen with white cabinetry, stainless appliances and a window over the sink"),
    image("main", "03-photo-03.jpg", "Kitchen with warm wood cabinets, an island and pendant lighting"),
    image("main", "04-photo-04.jpg", "Dining area beneath a vaulted wood ceiling with a wood table and chairs"),
    image("main", "05-photo-05.jpg", "Bedroom with a wood bed, red pillows and a wall of windows"),
    image("main", "06-photo-06.jpg", "Sitting room with large windows, a patterned rug and wood floors"),
    image("main", "07-photo-07.jpg", "Wooded backyard with tall trees and a deck"),
    image("main", "08-photo-08.jpg", "Detached garage with a red door set among the trees"),
  ],
};
