import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shingle-house-moorestown-cvl";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shingle-house-moorestown-cvl/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shingle-house-moorestown-cvl.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbto4c017g3mnpijw2ewjr. */
export const project: Project = {
  slug: "shingle-house-moorestown-cvl",
  title: "A New House — CVL Designs",
  description:
    "A new shingle-style house photographed for the designer — a navy library with a rolling ladder, a coffered kitchen, and oak in every bathroom.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-10-07",
      source: { system: "crm", projectId: "cmnnbto4c017g3mnpijw2ewjr" },
    },
  ],

  locality: "Moorestown, NJ",

  industries: ["interior-design"],
  services: ["Interior photography", "Architectural photography"],

  credits: [
    {
      name: "CVL Designs",
      role: "Interior Designer",
    },
  ],

  intro: [
    "A big new house finished to one consistent idea: white millwork, white oak, navy and sage, repeated room to room so the whole house reads as one decision rather than twelve.",
    "The library is the best room in it — navy to the ceiling, shelves on three walls and a ladder on a rail. The bathrooms are worth the frames too; oak vanities in a house this white are what stop it going cold.",
  ],

  images: [
    image("main", "01-front-porch.jpg", "The shingled front elevation with a deep covered porch"),
    image("main", "02-kitchen-navy-island.jpg", "Kitchen with a navy island below a coffered beamed ceiling"),
    image("main", "03-range-mosaic.jpg", "Range wall with a mosaic splashback and white cabinetry"),
    image("main", "04-living-teal-built-ins.jpg", "Living room with teal built-ins either side of the fireplace"),
    image("main", "05-navy-library.jpg", "Navy library with shelves to the ceiling and a rolling ladder"),
    image("main", "06-dining-brass.jpg", "Dark panelled dining room under a brass chandelier"),
    image("main", "07-primary-bath-oak.jpg", "Primary bath with twin oak vanities and a marble floor"),
    image("main", "08-tub-and-desk.jpg", "A freestanding tub beside a built-in desk under the window"),
    image("main", "09-wine-display.jpg", "A glazed wine display set into the cabinetry"),
    image("main", "10-arched-dresser.jpg", "An arched glass-fronted dresser in white millwork"),
  ],
};
