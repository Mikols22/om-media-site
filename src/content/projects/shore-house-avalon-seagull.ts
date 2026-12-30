import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shore-house-avalon-seagull";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shore-house-avalon-seagull/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shore-house-avalon-seagull.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shore-house-avalon-seagull",
  title: "A Bright Shore House — Avalon",
  description:
    "Interior photography of a bright shore house in Avalon, NJ — white shiplap, a linear fireplace and a primary bedroom with a balcony over the bay — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-20",
      source: { system: "hdphotohub", siteId: 549870 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Avalon shore house in April 2022. The photos show a vaulted living room under a starburst of timber beams, a glass-railed staircase and a bedroom that opens straight onto the water.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Loft bedroom with a navy patterned rug, black stair treads, a white dresser and a round mirror"),
    image("main", "02-photo-02.jpg", "Glass-railed staircase landing looking down into a bright white living space"),
    image("main", "03-photo-03.jpg", "Vaulted living room with grey sofas, a linear fireplace below a mounted TV and sliding doors to the deck"),
    image("main", "04-photo-04.jpg", "Living room corner with a fiddle-leaf fig beside the white shiplap fireplace wall"),
    image("main", "05-photo-05.jpg", "Vaulted white shiplap ceiling with wood beams meeting at a gold starburst light"),
    image("main", "06-photo-06.jpg", "Primary bedroom with a built-in arched shelf, a mounted TV and a glass wall onto a balcony over the bay"),
  ],
};
