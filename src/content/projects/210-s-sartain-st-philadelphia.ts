import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/210-s-sartain-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/210-s-sartain-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/210-s-sartain-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "210-s-sartain-st-philadelphia",
  title: "210 S Sartain St, Philadelphia",
  description:
    "Real estate photography of 210 S Sartain St, a modern brick townhouse with a fireplace and walls of glass in Philadelphia, PA, listed by Kristen Foote and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-02",
      source: { system: "hdphotohub", siteId: 452704 },
    },
  ],

  address: "210 S Sartain St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kristen Foote",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 210 S Sartain St for Kristen Foote in February 2022. The listing shows a contemporary interior of blond wood, a fireplace set into a wood-panelled wall, floor-to-ceiling sliding glass doors and a red-brick facade with a rooftop addition.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry with a glowing amber sculpture, blond wood cabinetry and a staircase"),
    image("main", "02-photo-02.jpg", "Living and dining room with a fireplace in a blond wood wall and green armchairs"),
    image("main", "03-photo-03.jpg", "Living room with floor-to-ceiling sliding glass doors to a snowy courtyard"),
    image("main", "04-photo-04.jpg", "Bathroom with a glass shower, grey tile and a red vanity"),
    image("main", "05-photo-05.jpg", "Double-height living space with an orange chair beside the fireplace"),
    image("main", "06-photo-06.jpg", "Bedroom with built-in blond wood wardrobes"),
    image("main", "07-photo-07.jpg", "Corner office with a desk and floor-to-ceiling windows facing city towers"),
    image("main", "08-photo-08.jpg", "Red-brick townhouse facade with a rooftop addition"),
  ],
};
