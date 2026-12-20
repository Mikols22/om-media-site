import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartments-pohatcong-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartments-pohatcong-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartments-pohatcong-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "apartments-pohatcong-larken",
  title: "An Amenity-Rich Apartment Community — Pohatcong",
  description:
    "Multifamily photography of a new Larken Associates apartment community in Pohatcong Township, NJ — the buildings, a resort-style pool, a timber-beamed clubhouse lounge and model units.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-24",
      source: { system: "hdphotohub", siteId: 1799492 },
    },
  ],

  locality: "Pohatcong Township, NJ",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this Pohatcong community for Larken Associates in October 2024.",
    "Model kitchens and baths, stacked laundry and a clubhouse lounge with a stone fireplace and timber beams are paired with a drone view straight down onto the pool courtyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Apartment buildings in autumn light"),
    image("main", "02-photo-02.jpg", "Model kitchen with dark cabinets and white counters"),
    image("main", "03-photo-03.jpg", "Stacked washer and dryer in a bright unit"),
    image("main", "04-photo-04.jpg", "Bath with a glass shower and wood vanity"),
    image("main", "05-photo-05.jpg", "Bath with a tub and grey tile surround"),
    image("main", "06-photo-06.jpg", "Clubhouse lounge with timber beams and a sectional"),
    image("main", "07-photo-07.jpg", "Clubhouse lounge with a fireplace and built-ins"),
    image("main", "08-photo-08.jpg", "Overhead drone view of the pool courtyard"),
  ],
};
