import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/pavilion-and-cottages-princeton-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/pavilion-and-cottages-princeton-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/pavilion-and-cottages-princeton-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "pavilion-and-cottages-princeton-ford-3",
  title: "A Pavilion & Cottages — Princeton",
  description:
    "A Ford 3 Architects campus in Princeton — a curving glass pavilion under a slatted timber ceiling, and a cluster of small houses around a garden.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "Winter",
      date: "2024-02-08",
      source: { system: "hdphotohub", siteId: 1295610 },
    },
  ],

  locality: "Princeton, NJ",

  industries: ["architecture"],
  services: ["Architectural photography", "Twilight photography", "Aerial photography", "Interior photography"],

  credits: [
    {
      name: "Kristin Convery",
      role: "Architect",
      company: "Ford 3 Architects",
    },
  ],

  intro: [
    "The pavilion is a single curving room wrapped in glass fins under a wave of timber slats, and it is photographed twice: in winter at blue hour, glowing from inside across the frosted grass, and in summer with the meadow planting grown in. From the air its oval roof and solar array read against the landscape.",
    "The cottages are the opposite in spirit — gabled, colourful, close together around a shared garden path — and the set gives them their own frames, plus the interiors of the pavilion where the ceiling does all the work.",
  ],

  images: [
    image("main", "01-pavilion-dusk.jpg", "The glass pavilion glowing at blue hour"),
    image("main", "02-roof-edge.jpg", "The curving roof edge against the evening sky"),
    image("main", "03-pavilion-curve.jpg", "The pavilion's curved glass wall"),
    image("main", "04-aerial-dusk.jpg", "The campus from the air at dusk"),
    image("main", "05-pavilion-interior.jpg", "Inside the pavilion under the slatted ceiling"),
    image("main", "06-ceiling.jpg", "The timber ceiling sweeping over the hall"),
    image("main", "07-slats.jpg", "The timber slats up close"),
    image("main", "08-cottage-doors.jpg", "Coloured front doors on the cottages"),
    image("main", "09-cottage-kitchen.jpg", "A cottage kitchen in navy"),
    image("main", "10-roof-aerial.jpg", "The pavilion roof and solar array from above"),
    image("main", "11-pavilion-summer.jpg", "The pavilion in summer, the meadow grown in"),
    image("main", "12-cottages.jpg", "The cottages around their garden path"),
  ],
};
