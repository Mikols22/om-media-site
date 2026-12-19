import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/431-paxinosa-rd-e-easton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/431-paxinosa-rd-e-easton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/431-paxinosa-rd-e-easton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "431-paxinosa-rd-e-easton",
  title: "431 Paxinosa Rd E, Easton",
  description:
    "A mid-century hillside house on College Hill in Easton — walls of glass, a library with a stone fireplace, long balconies and views over the valley.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-10-06",
      source: { system: "hdphotohub", siteId: 383815 },
    },
  ],

  address: "431 Paxinosa Rd E, Easton, PA",
  locality: "Easton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A contemporary built into a wooded hillside, all wood and glass. A music room and library with a stone fireplace, a warm wooden kitchen, and long balconies looking out over the trees to the valley below. Shot at dusk and by day.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house in the trees at dusk"),
    image("main", "02-view.jpg", "The view over the valley"),
    image("main", "03-stairs.jpg", "The garden stairs"),
    image("main", "04-entrance.jpg", "The entrance"),
    image("main", "05-music-room.jpg", "The music room"),
    image("main", "06-library.jpg", "The library and stone fireplace"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-balcony.jpg", "The long balcony"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-porch.jpg", "The covered porch"),
  ],
};
