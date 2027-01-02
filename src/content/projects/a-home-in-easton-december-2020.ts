import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-easton-december-2020";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-easton-december-2020/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-easton-december-2020.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-easton-december-2020",
  title: "A Riverview Home with Classic Character — Easton",
  description:
    "Photography of a classic home with a sunlit dining room, ornate chandeliers and a wooded lot overlooking the river in Easton, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2020",
      date: "2020-12-30",
      source: { system: "hdphotohub", siteId: 186979 },
    },
  ],

  locality: "Easton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Easton home in December 2020.",
    "The photos show a bright dining room with a brass chandelier, classic ceiling medallions, a spacious attic and wooded grounds above the river valley.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Classic home on a lawn with bare trees"),
    image("main", "02-photo-02.jpg", "Dining room with a brass chandelier and large windows"),
    image("main", "03-photo-03.jpg", "Wooded backyard overlooking the river valley"),
    image("main", "04-photo-04.jpg", "Spacious attic with exposed rafters"),
    image("main", "05-photo-05.jpg", "Ornate chandelier with a ceiling medallion"),
    image("main", "06-photo-06.jpg", "River view from the property through the trees"),
    image("main", "07-photo-07.jpg", "Covered porch entry with a lantern"),
    image("main", "08-photo-08.jpg", "Path along the edge of the wooded property"),
  ],
};
