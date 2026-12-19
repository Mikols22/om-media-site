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
    "A bright shore house in Avalon — a white living room with a fireplace wall and a bedroom over the bay.",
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
    "Light, layered interiors photographed for the client.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Bright Shore House — Avalon — photo 1"),
    image("main", "02-photo-02.jpg", "A Bright Shore House — Avalon — photo 2"),
    image("main", "03-photo-03.jpg", "A Bright Shore House — Avalon — photo 3"),
    image("main", "04-photo-04.jpg", "A Bright Shore House — Avalon — photo 4"),
    image("main", "05-photo-05.jpg", "A Bright Shore House — Avalon — photo 5"),
    image("main", "06-photo-06.jpg", "A Bright Shore House — Avalon — photo 6"),
  ],
};
