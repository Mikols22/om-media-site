import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/210-hillendale-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/210-hillendale-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/210-hillendale-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "210-hillendale-dr-doylestown",
  title: "210 Hillendale Dr, Doylestown",
  description:
    "Real estate photography of 210 Hillendale Dr, a white colonial with a sunlit family room and in-ground pool beside a golf course in Doylestown, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-04",
      source: { system: "hdphotohub", siteId: 928056 },
    },
  ],

  address: "210 Hillendale Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in May 2023.",
    "The photos show a white colonial among mature trees, a bright foyer, a family room with French doors, a bedroom with a reading nook, a pool in the backyard and an aerial view of a nearby green.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial among mature trees"),
    image("main", "02-photo-02.jpg", "Foyer with staircase and wood floors"),
    image("main", "03-photo-03.jpg", "Hallway with mirror and doorway"),
    image("main", "04-photo-04.jpg", "Family room with French doors and leather armchairs"),
    image("main", "05-photo-05.jpg", "Bedroom with window seat and white furniture"),
    image("main", "06-photo-06.jpg", "Bathroom with window and vanity"),
    image("main", "07-photo-07.jpg", "Backyard pool beside the house"),
    image("main", "08-photo-08.jpg", "Aerial view of a golf green and bunkers"),
  ],
};
