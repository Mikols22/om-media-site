import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-avalon-january-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-avalon-january-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-avalon-january-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-avalon-january-2023",
  title: "A Crisp Navy-and-White Kitchen — Avalon",
  description:
    "Real estate photography of a bright navy-and-white kitchen in a shore home in Avalon, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-25",
      source: { system: "hdphotohub", siteId: 846602 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Avalon, NJ home in January 2023.",
    "The photos focus on a white kitchen with a large island, navy bar stools and cabinetry, and blue glass pendant lights.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen view toward a glass door, with navy cabinets, white counters and a large framed coastal print"),
    image("main", "02-photo-02.jpg", "White kitchen island with four navy bar stools beneath blue glass pendant lights"),
    image("main", "03-photo-03.jpg", "White range wall with a stainless steel oven and a wood-trimmed hood"),
    image("main", "04-photo-04.jpg", "Long white island with seating under pendant lights, windows along the back wall"),
    image("main", "05-photo-05.jpg", "Navy glass-front cabinets beside a white counter and a striped runner"),
  ],
};
