import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6336-e-valley-green-rd-flourtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6336-e-valley-green-rd-flourtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6336-e-valley-green-rd-flourtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6336-e-valley-green-rd-flourtown",
  title: "6336 E Valley Green Rd, Flourtown",
  description:
    "A colonial in Flourtown with a front porch, a den with built-ins, a beamed bedroom and a deep, green back yard.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-05-11",
      source: { system: "hdphotohub", siteId: 965846 },
    },
  ],

  address: "6336 E Valley Green Rd, Flourtown, PA",
  locality: "Flourtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A classic old house on a village street, decorated with real personality: a dining room in bold red wallpaper, a den with black built-ins, a bedroom under timber beams. The back yard is long and green.",
  ],

  images: [
    image("main", "01-front.jpg", "The house on its street"),
    image("main", "02-porch.jpg", "The front porch"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-den.jpg", "The den and its built-ins"),
    image("main", "05-bedroom.jpg", "A bedroom under the beams"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-dining.jpg", "The dining room in red"),
    image("main", "08-yard.jpg", "The back yard"),
  ],
};
