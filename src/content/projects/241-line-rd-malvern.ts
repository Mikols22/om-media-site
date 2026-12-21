import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/241-line-rd-malvern";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/241-line-rd-malvern/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/241-line-rd-malvern.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "241-line-rd-malvern",
  title: "241 Line Rd, Malvern",
  description:
    "Real estate photography of 241 Line Rd, a white colonial with an in-ground pool, gazebo and gardens in Malvern, PA, listed by Kim Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-03",
      source: { system: "hdphotohub", siteId: 2333429 },
    },
  ],

  address: "241 Line Rd, Malvern, PA",
  locality: "Malvern, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 241 Line Rd in Malvern in July 2025.",
    "The photos show the white colonial on a tree-shaded lawn, French doors opening to a pool and gazebo, a wood kitchen with an island and stainless appliances, and a multi-jet shower.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial home with a green lawn and mature trees"),
    image("main", "02-photo-02.jpg", "French doors opening onto a patio, pool and gazebo"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, stainless appliances and an island with stools"),
    image("main", "04-photo-04.jpg", "Tiled shower with multiple body-spray jets"),
    image("main", "05-photo-05.jpg", "Rear deck with white railings overlooking the lawn"),
    image("main", "06-photo-06.jpg", "In-ground pool with a gazebo and fenced garden"),
    image("main", "07-photo-07.jpg", "Pool surrounded by stone and lush trees"),
    image("main", "08-photo-08.jpg", "Unfinished lower level with a staircase and storage shelving"),
  ],
};
