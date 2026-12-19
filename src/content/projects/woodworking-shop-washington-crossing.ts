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
  title: "A Woodworking Shop — Washington Crossing",
  description:
    "A woodworker's shop in Washington Crossing — the benches, the machines and the maker at work.",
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
    "A workshop photographed for the craftsman who runs it: the space, the tools and the hands-on work.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Woodworking Shop — Washington Crossing — photo 1"),
    image("main", "02-photo-02.jpg", "A Woodworking Shop — Washington Crossing — photo 2"),
    image("main", "03-photo-03.jpg", "A Woodworking Shop — Washington Crossing — photo 3"),
    image("main", "04-photo-04.jpg", "A Woodworking Shop — Washington Crossing — photo 4"),
    image("main", "05-photo-05.jpg", "A Woodworking Shop — Washington Crossing — photo 5"),
    image("main", "06-photo-06.jpg", "A Woodworking Shop — Washington Crossing — photo 6"),
    image("main", "07-photo-07.jpg", "A Woodworking Shop — Washington Crossing — photo 7"),
    image("main", "08-photo-08.jpg", "A Woodworking Shop — Washington Crossing — photo 8"),
  ],
};
