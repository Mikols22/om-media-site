import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-november-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-november-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-november-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-november-2021-2",
  title: "A White Farmhouse at Twilight — New Hope",
  description:
    "Twilight photography of a white modern farmhouse with stone terraces and a garden fountain in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-16",
      source: { system: "hdphotohub", siteId: 422249 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home at dusk in November 2021. The photos show a white board-and-batten farmhouse glowing under a pink sky, with stone retaining walls, a tiered fountain and a three-car garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse seen through trees at twilight"),
    image("main", "02-photo-02.jpg", "Farmhouse with lit windows above a stone terrace and fountain"),
    image("main", "03-photo-03.jpg", "Garden fountain and stone wall in front of the house at dusk"),
    image("main", "04-photo-04.jpg", "Tiered fountain on a stone terrace in front of the farmhouse"),
    image("main", "05-photo-05.jpg", "Three-car garage wing of the white farmhouse at dusk"),
  ],
};
