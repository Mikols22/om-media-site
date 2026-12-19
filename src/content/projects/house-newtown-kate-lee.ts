import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/house-newtown-kate-lee";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/house-newtown-kate-lee/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/house-newtown-kate-lee.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "house-newtown-kate-lee",
  title: "A House in Newtown — Kate Lee Designs",
  description:
    "Interiors by Kate Lee Designs in a large Newtown house — navy velvet, black iron, pop art and a covered outdoor room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-05-22",
      source: { system: "hdphotohub", siteId: 2193774 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Styling photography", "Aerial photography"],

  credits: [
    {
      name: "Kate Lee",
      role: "Interior Designer",
      company: "Kate Lee Designs",
    },
  ],

  intro: [
    "The designer worked with strong contrasts here — white walls against near-black floors, a black iron stair rail, navy velvet, and big, colourful art — so the set is shot to keep the blacks deep and the whites clean without either one swallowing the other.",
    "The art is part of the scheme and is given room in the frames, and so is the dog, who has the run of the house and belongs in the portfolio as much as the furniture does.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house and its lawn from the air"),
    image("main", "02-stair.jpg", "The curving stair with a black iron rail"),
    image("main", "03-dining.jpg", "The dining room and a crystal chandelier"),
    image("main", "04-family-room.jpg", "Family room in navy velvet by the windows"),
    image("main", "05-kitchen.jpg", "The kitchen island under glass pendants"),
    image("main", "06-great-room.jpg", "The great room under timber beams"),
    image("main", "07-living-room.jpg", "A living room in grey and fur throws"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-bath.jpg", "A bath under a crystal chandelier on a patterned floor"),
    image("main", "10-outdoor-room.jpg", "The covered outdoor room with a stone fireplace"),
    image("main", "11-dog.jpg", "The family's French bulldog"),
  ],
};
