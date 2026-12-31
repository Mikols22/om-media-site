import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/woodworking-shop-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/woodworking-shop-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/woodworking-shop-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "woodworking-shop-washington-crossing",
  title: "A Custom Woodworking Studio — Washington Crossing",
  description:
    "Commercial photography of a custom woodworking studio in Washington Crossing, PA — the benches, machinery and craftsman at work — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-10",
      source: { system: "hdphotohub", siteId: 336024 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Washington Crossing woodworking shop in August 2021. The photos show a bright, organised workshop with industrial machinery, a CNC router and the maker assembling and finishing pieces by hand.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bright workshop with workbenches, tool walls and a polished floor"),
    image("main", "02-photo-02.jpg", "Shop floor with machinery, dust collection and storage"),
    image("main", "03-photo-03.jpg", "Industrial edgebanding machine in the workshop"),
    image("main", "04-photo-04.jpg", "CNC router table with blue gantry and vacuum hoses"),
    image("main", "05-photo-05.jpg", "Craftsman assembling a white cabinet box"),
    image("main", "06-photo-06.jpg", "Edgebander and work area with wood panels"),
    image("main", "07-photo-07.jpg", "Craftsman finishing a white panel at the bench"),
    image("main", "08-photo-08.jpg", "Craftsman at work in a side room of the shop"),
  ],
};
