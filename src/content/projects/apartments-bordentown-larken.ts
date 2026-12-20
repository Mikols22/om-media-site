import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartments-bordentown-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartments-bordentown-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartments-bordentown-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "apartments-bordentown-larken",
  title: "A New Apartment Community — Bordentown",
  description:
    "Multifamily photography of a new Larken Associates apartment community in Bordentown, NJ — residential buildings, a clubhouse, a fire-pit courtyard and finished units.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-24",
      source: { system: "hdphotohub", siteId: 962493 },
    },
  ],

  locality: "Bordentown, NJ",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this Bordentown community for Larken Associates as it opened for leasing.",
    "The set covers the four-storey buildings and clubhouse under a bright sky, the courtyard with Adirondack chairs and fire pits, and the kitchens and finishes inside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Apartment kitchen with dark cabinets and stainless appliances"),
    image("main", "02-photo-02.jpg", "Panelled interior door with black hardware"),
    image("main", "03-photo-03.jpg", "Tiled shower with a corner niche"),
    image("main", "04-photo-04.jpg", "Clubhouse with a covered entry and landscaping"),
    image("main", "05-photo-05.jpg", "Courtyard with Adirondack chairs and fire pits"),
    image("main", "06-photo-06.jpg", "Four-storey apartment buildings along the street"),
    image("main", "07-photo-07.jpg", "Clubhouse and buildings from across the drive"),
    image("main", "08-photo-08.jpg", "Apartment building under a blue sky"),
  ],
};
