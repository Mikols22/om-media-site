import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/copper-hood-kitchen-devon-village-handcrafted";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/copper-hood-kitchen-devon-village-handcrafted/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/copper-hood-kitchen-devon-village-handcrafted.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "copper-hood-kitchen-devon-village-handcrafted",
  title: "A Copper-Hood Kitchen — Devon",
  description:
    "A kitchen with a copper hood and a walnut bar cabinet in Devon by Village Handcrafted Cabinetry.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2024",
      date: "2024-01-22",
      source: { system: "hdphotohub", siteId: 1275752 },
    },
  ],

  locality: "Devon, PA",

  industries: ["interior-design", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Village Handcrafted Cabinetry",
      role: "Cabinetmaker",
    },
  ],

  intro: [
    "Painted white cabinets around a copper range hood, with a warm walnut bar unit and glass-front display.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Copper-Hood Kitchen — Devon — photo 1"),
    image("main", "02-photo-02.jpg", "A Copper-Hood Kitchen — Devon — photo 2"),
    image("main", "03-photo-03.jpg", "A Copper-Hood Kitchen — Devon — photo 3"),
    image("main", "04-photo-04.jpg", "A Copper-Hood Kitchen — Devon — photo 4"),
    image("main", "05-photo-05.jpg", "A Copper-Hood Kitchen — Devon — photo 5"),
    image("main", "06-photo-06.jpg", "A Copper-Hood Kitchen — Devon — photo 6"),
    image("main", "07-photo-07.jpg", "A Copper-Hood Kitchen — Devon — photo 7"),
    image("main", "08-photo-08.jpg", "A Copper-Hood Kitchen — Devon — photo 8"),
  ],
};
