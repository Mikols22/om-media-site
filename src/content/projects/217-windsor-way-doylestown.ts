import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/217-windsor-way-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/217-windsor-way-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/217-windsor-way-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "217-windsor-way-doylestown",
  title: "217 Windsor Way, Doylestown",
  description:
    "Real estate photography of 217 Windsor Way, a stone-front colonial with a granite kitchen and an in-ground pool in Doylestown, PA, listed by Susan Langenstein and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-23",
      source: { system: "hdphotohub", siteId: 1088473 },
    },
  ],

  address: "217 Windsor Way, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Susan Langenstein",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 217 Windsor Way in August 2023.",
    "The photos show a stone-front colonial on a manicured lawn, a family room with a fireplace, a white kitchen with a granite island, a vaulted primary bedroom, a guest bedroom and a free-form pool with a flagstone surround.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a manicured front lawn"),
    image("main", "02-photo-02.jpg", "Stone-front entrance framed by shrubs"),
    image("main", "03-photo-03.jpg", "Family room with a fireplace and sectional sofa"),
    image("main", "04-photo-04.jpg", "White kitchen with a granite island and chandelier"),
    image("main", "05-photo-05.jpg", "Vaulted primary bedroom with a fireplace"),
    image("main", "06-photo-06.jpg", "Bedroom with a leather armchair"),
    image("main", "07-photo-07.jpg", "Free-form pool with a flagstone surround"),
    image("main", "08-photo-08.jpg", "Pool and lawn behind the home"),
  ],
};
