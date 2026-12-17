import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/329-sherwood-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/329-sherwood-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/329-sherwood-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "329-sherwood-dr-yardley",
  title: "329 Sherwood Dr, Yardley",
  description:
    "A colonial in Yardley — cherry kitchen, a beamed family room with a white brick chimney, and a deep back garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-02-18",
      source: { system: "hdphotohub", siteId: 2822203 },
    },
  ],

  address: "329 Sherwood Dr, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Exterior photography"],

  credits: [
    {
      name: "Charlie Rushing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Half of this house was furnished and half was not, which is the most common situation on a listing shoot and the one most likely to produce an inconsistent set. The fix is to stop trying to hide it: the furnished rooms are shot as rooms, the empty ones are shot as volume and floor, and neither pretends to be the other.",
    "The family room carries the house. Dark beams, a white-painted brick chimney and skylights overhead give it more character than the elevation suggests, and it is photographed from low enough that the ceiling does the talking.",
    "February exteriors in a suburb are a question of what the grass is doing. These were taken on a clear, flat day, and the back of the house — patio, fire pit, the long run of lawn to the treeline — gets as much attention as the front, because it is the better half of the property.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "The house from the street"),
    image("main", "02-front-door.jpg", "The front entry"),
    image("main", "03-kitchen.jpg", "The kitchen in cherry"),
    image("main", "04-family-room.jpg", "The family room and brick chimney"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom under its beams"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-patio.jpg", "The patio and its seating"),
    image("main", "09-fire-pit.jpg", "The fire pit"),
    image("main", "10-rear-elevation.jpg", "The back of the house and the lawn"),
  ],
};
