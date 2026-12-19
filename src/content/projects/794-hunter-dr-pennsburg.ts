import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/794-hunter-dr-pennsburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/794-hunter-dr-pennsburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/794-hunter-dr-pennsburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "794-hunter-dr-pennsburg",
  title: "794 Hunter Dr, Pennsburg",
  description:
    "A colonial in Pennsburg with an open kitchen and family room, four bedrooms and a big, open back yard.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-05",
      source: { system: "hdphotohub", siteId: 2279946 },
    },
  ],

  address: "794 Hunter Dr, Pennsburg, PA",
  locality: "Pennsburg, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A straightforward family house shown clean and empty-bright: the open kitchen and dining area, the family room onto the yard, the bedrooms, and a big flat lawn out back.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its garage"),
    image("main", "02-porch.jpg", "The front porch"),
    image("main", "03-foyer.jpg", "The foyer and stair"),
    image("main", "04-dining.jpg", "The dining area"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-family-room.jpg", "The family room"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-rear.jpg", "The back of the house and yard"),
  ],
};
