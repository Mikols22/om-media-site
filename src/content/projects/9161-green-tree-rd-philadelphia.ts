import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9161-green-tree-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9161-green-tree-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9161-green-tree-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9161-green-tree-rd-philadelphia",
  title: "9161 Green Tree Rd, Philadelphia",
  description:
    "Real estate photography of 9161 Green Tree Rd, a storybook A-frame home with a white kitchen and wooded grounds in Philadelphia, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-01",
      source: { system: "hdphotohub", siteId: 406808 },
    },
  ],

  address: "9161 Green Tree Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 9161 Green Tree Rd for Cary Simons in November 2021. The listing shows a steep-roofed A-frame home among autumn trees, a white kitchen with a red backsplash, a loft with timber railings and built-in shelving.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A-frame home with a steep roof among autumn trees"),
    image("main", "02-photo-02.jpg", "Garden and patio behind the home"),
    image("main", "03-photo-03.jpg", "White kitchen with a red backsplash and an island cooktop"),
    image("main", "04-photo-04.jpg", "Bathroom with a wood door and a skylight"),
    image("main", "05-photo-05.jpg", "Lawn seen from the steep A-frame roofline"),
    image("main", "06-photo-06.jpg", "Loft with timber railings and a desk"),
    image("main", "07-photo-07.jpg", "Aerial view of the home among autumn foliage"),
    image("main", "08-photo-08.jpg", "Built-in white shelving with displayed pottery"),
  ],
};
