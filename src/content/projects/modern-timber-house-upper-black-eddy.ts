import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-timber-house-upper-black-eddy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-timber-house-upper-black-eddy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-timber-house-upper-black-eddy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-timber-house-upper-black-eddy",
  title: "A Modern Timber House — Upper Black Eddy",
  description:
    "A modern house in weathered timber above the Delaware in Upper Black Eddy, designed by Wolstenholme Associates.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-06-03",
      source: { system: "hdphotohub", siteId: 1532980 },
    },
  ],

  locality: "Upper Black Eddy, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Twilight photography", "Aerial photography", "Interior photography"],

  credits: [
    {
      name: "John Wolstenholme",
      role: "Architect",
      company: "Wolstenholme Associates",
    },
  ],

  intro: [
    "Clad in grey timber with windows cut in at odd sizes, this house is meant to look like it belongs to the woods, and it does — which makes it hard to see. It is shot at dusk with the inside lit, when the windows turn into the pattern the architect drew, and from the air to show it perched over the river.",
    "Inside it is white, calm and full of trees: a double-height living room behind a wall of glass, a dark stone kitchen, a stair in oak. The interiors are taken toward the windows, because every room was designed around what it looks at.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The timber house at dusk, windows lit"),
    image("main", "02-dusk-side.jpg", "The house and terrace at dusk"),
    image("main", "03-aerial.jpg", "The house in the trees from the air"),
    image("main", "04-river.jpg", "The river at dusk below the house"),
    image("main", "05-blue-hour.jpg", "The house under a blue sky after sunset"),
    image("main", "06-entrance.jpg", "The lit entrance step in the timber cladding"),
    image("main", "07-living-room.jpg", "The double-height living room and its glass wall"),
    image("main", "08-kitchen.jpg", "A dark stone kitchen beneath clerestory windows"),
    image("main", "09-stair.jpg", "The oak stair and dining table"),
    image("main", "10-reading-room.jpg", "A reading room with a picture window onto the woods"),
    image("main", "11-bath.jpg", "A double vanity in dark tile"),
  ],
};
