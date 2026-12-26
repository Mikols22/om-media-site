import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-jamison-april-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-jamison-april-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-jamison-april-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-jamison-april-2023",
  title: "A Wooded Colonial by the Creek — Jamison",
  description:
    "Real estate photography of a colonial home on a wooded lot with a creek in Jamison, PA, with a stainless-steel kitchen, a jetted tub and a finished lower level, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-24",
      source: { system: "hdphotohub", siteId: 943574 },
    },
  ],

  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Jamison home in April 2023.",
    "The photos show a colonial set among tall trees beside a rocky creek, a wood-and-stainless kitchen, a corner jetted tub under an arched window and a spacious finished lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home among tall trees in Jamison"),
    image("main", "02-photo-02.jpg", "Rocky creek running through the wooded grounds"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, stainless-steel appliances and granite counters"),
    image("main", "04-photo-04.jpg", "Corner jetted tub beneath an arched window"),
    image("main", "05-photo-05.jpg", "Finished lower level with a bar and media area"),
    image("main", "06-photo-06.jpg", "Entry door with a window and wood trim"),
    image("main", "07-photo-07.jpg", "Colonial home and front garden beneath spring trees"),
    image("main", "08-photo-08.jpg", "Large finished bonus room with carpet and wood-panelled walls"),
  ],
};
