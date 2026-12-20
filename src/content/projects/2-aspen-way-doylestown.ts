import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-aspen-way-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-aspen-way-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-aspen-way-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-aspen-way-doylestown",
  title: "2 Aspen Way, Doylestown",
  description:
    "Real estate photography of 2 Aspen Way, a townhome surrounded by gardens in Doylestown, PA, listed by Lorraine Eastman.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-06",
      source: { system: "hdphotohub", siteId: 2567706 },
    },
  ],

  address: "2 Aspen Way, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lorraine Eastman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown townhome in October 2025.",
    "Lush gardens, a private deck, a maple kitchen and bright living spaces give it a peaceful, tucked-away feel.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome entry framed by gardens"),
    image("main", "02-photo-02.jpg", "Living and dining room"),
    image("main", "03-photo-03.jpg", "Maple kitchen with stainless appliances"),
    image("main", "04-photo-04.jpg", "Laundry room with shelving"),
    image("main", "05-photo-05.jpg", "Bath with a wood vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with a bookcase"),
    image("main", "07-photo-07.jpg", "Garden with banana plants and red flowers"),
    image("main", "08-photo-08.jpg", "Private deck with ferns"),
  ],
};
