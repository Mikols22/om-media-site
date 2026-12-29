import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3589-aquetong-rd-carversville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3589-aquetong-rd-carversville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3589-aquetong-rd-carversville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3589-aquetong-rd-carversville",
  title: "3589 Aquetong Rd, Carversville",
  description:
    "Real estate photography of 3589 Aquetong Rd, a white farmhouse with a stone fireplace, pergola-covered patio and creekside acreage in Carversville, PA, listed by Ali Jankowski. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-20",
      source: { system: "hdphotohub", siteId: 542203 },
    },
  ],

  address: "3589 Aquetong Rd, Carversville, PA",
  locality: "Carversville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3589 Aquetong Rd in April 2022.",
    "Highlights include wide-plank wood floors, a stone fireplace, a string-lit pergola over a stone patio and a stream winding through the wooded grounds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the white farmhouse on green, tree-lined acreage"),
    image("main", "02-photo-02.jpg", "Entry hall with a white staircase, bench and round mirror"),
    image("main", "03-photo-03.jpg", "Living and dining area with wide-plank floors and warm red walls"),
    image("main", "04-photo-04.jpg", "Family room with a stone fireplace and seating"),
    image("main", "05-photo-05.jpg", "Sitting room with a tiled fireplace and leafy plant"),
    image("main", "06-photo-06.jpg", "Stream running through a grassy, wooded part of the property"),
    image("main", "07-photo-07.jpg", "Pergola with string lights over a stone patio and outdoor dining table"),
    image("main", "08-photo-08.jpg", "Green lawn and trees with the farmhouse in the distance"),
  ],
};
