import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/608-w-hartwell-ln-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/608-w-hartwell-ln-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/608-w-hartwell-ln-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "608-w-hartwell-ln-philadelphia",
  title: "608 W Hartwell Ln, Philadelphia",
  description:
    "Real estate photography of 608 W Hartwell Ln, a home on wooded, garden-filled grounds with a swimming pool in Chestnut Hill, Philadelphia, PA, listed by Kim Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-06",
      source: { system: "hdphotohub", siteId: 606659 },
    },
  ],

  address: "608 W Hartwell Ln, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 608 W Hartwell Ln in June 2022.",
    "The photos show a home beneath mature trees, a garden water feature, winding paths through lush plantings, a split-rail gate and a sparkling pool set among the greenery.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home beneath mature trees and a lawn"),
    image("main", "02-photo-02.jpg", "Garden water channel beside a wood bridge"),
    image("main", "03-photo-03.jpg", "Stone path leading through gardens to the home"),
    image("main", "04-photo-04.jpg", "Split-rail gate among flowering shrubs"),
    image("main", "05-photo-05.jpg", "Swimming pool surrounded by lush trees"),
    image("main", "06-photo-06.jpg", "Pool edge framed by greenery"),
    image("main", "07-photo-07.jpg", "Winding path through a shady garden"),
    image("main", "08-photo-08.jpg", "Garden path beneath a green canopy"),
  ],
};
