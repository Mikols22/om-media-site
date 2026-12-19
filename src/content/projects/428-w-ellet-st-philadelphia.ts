import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/428-w-ellet-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/428-w-ellet-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/428-w-ellet-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "428-w-ellet-st-philadelphia",
  title: "428 W Ellet St, Philadelphia",
  description:
    "A condominium in a stone Tudor building in Mount Airy — an open living, dining and kitchen floor, a sunroom and leafy views.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-05-31",
      source: { system: "hdphotohub", siteId: 592417 },
    },
  ],

  address: "428 W Ellet St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rebecca Morley",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An apartment in a classic stone and half-timbered building: an open main floor with a cherry kitchen, a sunroom office wrapped in windows, and bedrooms looking into the trees.",
  ],

  images: [
    image("main", "01-front.jpg", "The Tudor building and its garden"),
    image("main", "02-entrance.jpg", "The entrance"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-sunroom.jpg", "The sunroom"),
    image("main", "05-kitchen-dining.jpg", "The kitchen and dining area"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-open-plan.jpg", "The open plan"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-bath.jpg", "The bath"),
  ],
};
