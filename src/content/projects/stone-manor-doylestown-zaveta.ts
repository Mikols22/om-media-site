import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/stone-manor-doylestown-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/stone-manor-doylestown-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/stone-manor-doylestown-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "stone-manor-doylestown-zaveta",
  title: "A Stone Manor — Doylestown",
  description:
    "A large stone manor in Doylestown built by Zaveta Custom Homes — the build from the air, a library two storeys high, a glass conservatory and a vaulted great room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-09-25",
      source: { system: "hdphotohub", siteId: 1142335 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Aerial photography", "Interior photography", "Construction progress photography"],

  credits: [
    {
      name: "Travis Hutchison",
      role: "Builder",
      company: "Zaveta Custom Homes",
    },
  ],

  intro: [
    "The scale of this house is the story, so the set opens from the air: the site during construction, then the finished house in snow with its slate roofs and a glass conservatory set into the plan.",
    "Inside, each room was built as its own piece of craft — a two-storey library in stained wood with a spiral stair, a great room under a vaulted ceiling with a stone fireplace, a kitchen in walnut and white, a conservatory full of plants on a checkerboard floor. The frames are wide enough to read the joinery and the height.",
  ],

  images: [
    image("main", "01-house.jpg", "The finished stone house in snow"),
    image("main", "02-aerial.jpg", "The house and its slate roofs from above"),
    image("main", "03-conservatory-roof.jpg", "The conservatory's glass roof from the air"),
    image("main", "04-construction.jpg", "The house under construction"),
    image("main", "05-library.jpg", "The two-storey library"),
    image("main", "06-library-detail.jpg", "Library shelving and the spiral stair"),
    image("main", "07-great-room.jpg", "The great room and its stone fireplace"),
    image("main", "08-kitchen.jpg", "The kitchen in walnut and white"),
    image("main", "09-conservatory.jpg", "The conservatory on a checkerboard floor"),
    image("main", "10-tower-room.jpg", "A blue tower room with stained glass"),
    image("main", "11-bar.jpg", "The lower-level bar and stone archway"),
    image("main", "12-front-door.jpg", "The arched front doors"),
  ],
};
