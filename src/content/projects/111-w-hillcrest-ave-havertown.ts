import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/111-w-hillcrest-ave-havertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/111-w-hillcrest-ave-havertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/111-w-hillcrest-ave-havertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "111-w-hillcrest-ave-havertown",
  title: "111 W Hillcrest Ave, Havertown",
  description:
    "A stone cottage in Havertown with a front porch, a bright white kitchen and a bedroom under the roof.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-24",
      source: { system: "hdphotohub", siteId: 2304081 },
    },
  ],

  address: "111 W Hillcrest Ave, Havertown, PA",
  locality: "Havertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Katz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A classic stone and shingle Havertown cottage, updated simply: white walls, black fixtures, a crisp kitchen, and a bedroom tucked under the roof. The front porch and the back garden finish it.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone cottage"),
    image("main", "02-porch.jpg", "The front porch"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-bedroom.jpg", "A bedroom"),
    image("main", "07-attic-bedroom.jpg", "The bedroom under the roof"),
    image("main", "08-bath.jpg", "The bath"),
    image("main", "09-rear.jpg", "The back garden"),
  ],
};
