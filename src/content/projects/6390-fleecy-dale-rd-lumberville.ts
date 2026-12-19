import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6390-fleecy-dale-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6390-fleecy-dale-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6390-fleecy-dale-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6390-fleecy-dale-rd-lumberville",
  title: "6390 Fleecy Dale Rd, Lumberville",
  description:
    "A mid-century stone house in the woods at Lumberville — curved stone walls, oak joinery, fireplaces and a creek gorge below.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-08-30",
      source: { system: "hdphotohub", siteId: 744702 },
    },
  ],

  address: "6390 Fleecy Dale Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A mid-century house built of local stone, set over a wooded gorge, and updated with warm oak and modern fittings. The curved stone fireplace walls are the heart of it, and the windows look straight into the trees.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house in the woods"),
    image("main", "02-aerial.jpg", "The house in the trees from above"),
    image("main", "03-fireplace.jpg", "The stone fireplace"),
    image("main", "04-living-room.jpg", "The living room and stair"),
    image("main", "05-primary-bath.jpg", "The primary bath"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom and fireplace"),
    image("main", "07-great-room.jpg", "The great room"),
    image("main", "08-kitchen.jpg", "The kitchen in oak"),
    image("main", "09-dining.jpg", "The dining room"),
    image("main", "10-woods.jpg", "The woods around the house"),
  ],
};
