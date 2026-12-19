import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bayfront-interiors-avalon-outside-interiors";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bayfront-interiors-avalon-outside-interiors/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bayfront-interiors-avalon-outside-interiors.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bayfront-interiors-avalon-outside-interiors",
  title: "Bayfront Interiors — Avalon",
  description:
    "Interiors by Outside Interiors in a new bayfront house in Avalon — walnut, navy and cane, with the design team photographed in the rooms.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-09-13",
      source: { system: "hdphotohub", siteId: 1089234 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["interior-design"],
  services: ["Interior photography", "Brand photography", "Styling photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
  ],

  intro: [
    "The house sits on the bay with glass on every side, and the designers ran walnut through it — slatted ceilings, a floating stair in walnut and black steel, a wall of built-ins — against white and soft blue. The wide frames are taken toward the water; the close ones pick out the walnut and the cane.",
    "Part of the day was a brand shoot for the firm, so the team is photographed together on the sofa and individually against the walnut, giving the studio portraits that match its portfolio.",
  ],

  images: [
    image("main", "01-great-room.jpg", "The great room under a slatted walnut ceiling"),
    image("main", "02-kitchen.jpg", "The kitchen and its walnut ceiling"),
    image("main", "03-dining.jpg", "The dining table by the windows on the bay"),
    image("main", "04-family-room.jpg", "Family room with blue built-ins"),
    image("main", "05-stair.jpg", "The floating walnut and steel stair"),
    image("main", "06-deck.jpg", "The deck over the bay"),
    image("main", "07-bedroom.jpg", "A bedroom with a painted headboard wall"),
    image("main", "08-pendant.jpg", "A sculptural pendant against walnut slats"),
    image("main", "09-team.jpg", "The design team in the living room"),
    image("main", "10-portrait.jpg", "A designer against the walnut wall"),
  ],
};
