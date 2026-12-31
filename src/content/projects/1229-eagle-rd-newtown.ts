import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1229-eagle-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1229-eagle-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1229-eagle-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1229-eagle-rd-newtown",
  title: "1229 Eagle Rd, Newtown",
  description:
    "Real estate photography of 1229 Eagle Rd, a white farmhouse with a pool, carriage barn and coffered ceilings in Newtown, PA, listed by Gina Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-05",
      source: { system: "hdphotohub", siteId: 334844 },
    },
  ],

  address: "1229 Eagle Rd, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Newtown listing in August 2021. The photos show a white farmhouse among trees, a stone patio, coffered-ceiling rooms and a pool beside a dark carriage barn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse among trees on a curving drive"),
    image("main", "02-photo-02.jpg", "Teal bar stools beside a dark wood cabinet"),
    image("main", "03-photo-03.jpg", "Stone patio and wall with seating beside the house"),
    image("main", "04-photo-04.jpg", "Breakfast nook with a round table and coffered ceiling"),
    image("main", "05-photo-05.jpg", "Bedroom with a coffered ceiling and upholstered headboard"),
    image("main", "06-photo-06.jpg", "Pool in front of a dark carriage barn"),
    image("main", "07-photo-07.jpg", "Carriage barn with a cupola and garage doors"),
    image("main", "08-photo-08.jpg", "Aerial view of the farmhouse and its curving drive"),
  ],
};
