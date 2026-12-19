import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/estate-indoor-pool-new-hope-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/estate-indoor-pool-new-hope-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/estate-indoor-pool-new-hope-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "estate-indoor-pool-new-hope-zaveta",
  title: "An Estate with an Indoor Pool — New Hope",
  description:
    "An estate in New Hope by Zaveta Custom Homes — the house across its lawns, an indoor pool under timber and a panelled office.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-28",
      source: { system: "hdphotohub", siteId: 376842 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "A big house photographed in full: the grounds from the air, the pool hall under a timber roof and the finished rooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "An Estate with an Indoor Pool — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "An Estate with an Indoor Pool — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "An Estate with an Indoor Pool — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "An Estate with an Indoor Pool — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "An Estate with an Indoor Pool — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "An Estate with an Indoor Pool — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "An Estate with an Indoor Pool — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "An Estate with an Indoor Pool — New Hope — photo 8"),
  ],
};
