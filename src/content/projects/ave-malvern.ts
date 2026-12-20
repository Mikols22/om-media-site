import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/ave-malvern";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/ave-malvern/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/ave-malvern.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "ave-malvern",
  title: "AVE Malvern",
  description:
    "Multifamily amenity photography of AVE Malvern, an AVE Communities apartment residence in Malvern, PA — a resort-style pool at dusk, lounges, a conference room and model kitchens.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2024",
      date: "2024-07-11",
      source: { system: "hdphotohub", siteId: 1613990 },
    },
  ],

  locality: "Malvern, PA",

  industries: ["commercial", "hospitality", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "AVE Communities",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed AVE Malvern's amenities and model apartments.",
    "The pool and fountains glowing at twilight lead into a double-height lounge, a glass-walled conference room and bright white kitchens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Resort-style pool and clubhouse at twilight"),
    image("main", "02-photo-02.jpg", "Double-height resident lounge"),
    image("main", "03-photo-03.jpg", "Conference room with a long white table"),
    image("main", "04-photo-04.jpg", "Lounge with glass partitions"),
    image("main", "05-photo-05.jpg", "Model kitchen with white cabinets"),
    image("main", "06-photo-06.jpg", "Apartment kitchen with stainless appliances"),
    image("main", "07-photo-07.jpg", "Kitchen peninsula with grey counters"),
    image("main", "08-photo-08.jpg", "Galley kitchen with white cabinetry"),
  ],
};
