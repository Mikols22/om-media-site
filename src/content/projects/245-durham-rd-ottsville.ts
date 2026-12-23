import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/245-durham-rd-ottsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/245-durham-rd-ottsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/245-durham-rd-ottsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "245-durham-rd-ottsville",
  title: "245 Durham Rd, Ottsville",
  description:
    "Real estate photography of 245 Durham Rd, a historic mixed-use building with a restaurant, bar and living quarters in Ottsville, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-08",
      source: { system: "hdphotohub", siteId: 1201981 },
    },
  ],

  address: "245 Durham Rd, Ottsville, PA",
  locality: "Ottsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 245 Durham Rd in November 2023.",
    "The photos show a classic white building on a village corner, a covered porch with dining tables, a warm wood-trimmed dining room and bar, a commercial kitchen and bright residential rooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Historic white building on a village corner"),
    image("main", "02-photo-02.jpg", "Covered porch with outdoor dining tables and a red door"),
    image("main", "03-photo-03.jpg", "Dining room with wood tables and pendant lights"),
    image("main", "04-photo-04.jpg", "Wood bar with stools and a coffered ceiling"),
    image("main", "05-photo-05.jpg", "Commercial kitchen with stainless equipment"),
    image("main", "06-photo-06.jpg", "Side of the building with evergreens and parking"),
    image("main", "07-photo-07.jpg", "Kitchen with white cabinets and a red counter"),
    image("main", "08-photo-08.jpg", "Bedroom with a window and red bedding"),
  ],
};
