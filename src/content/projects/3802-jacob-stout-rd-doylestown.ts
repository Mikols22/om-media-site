import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3802-jacob-stout-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3802-jacob-stout-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3802-jacob-stout-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3802-jacob-stout-rd-doylestown",
  title: "3802 Jacob Stout Rd, Doylestown",
  description:
    "Real estate photography of 3802 Jacob Stout Rd, a stone-and-siding townhome with a white picket fence and a fireplace living room in Doylestown, PA, listed by Robyn O'Hara and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-07",
      source: { system: "hdphotohub", siteId: 362150 },
    },
  ],

  address: "3802 Jacob Stout Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in September 2021. The photos show a classic streetscape with a picket fence, a bright dining room under a chandelier, a living room with a fireplace and an airy primary suite.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of stone and siding townhomes with white picket fences and flower beds"),
    image("main", "02-photo-02.jpg", "Dining room with a long table, chandelier and tall windows"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace, wall-mounted TV and plush carpet"),
    image("main", "04-photo-04.jpg", "Entry hall with a carpeted staircase and white trim"),
    image("main", "05-photo-05.jpg", "Primary bedroom with a tray ceiling, ceiling fan and bright windows"),
    image("main", "06-photo-06.jpg", "Nursery with a white crib, glider chair and blue curtains"),
    image("main", "07-photo-07.jpg", "Bedroom with a skylight, tall windows and soft carpet"),
    image("main", "08-photo-08.jpg", "Rear garage and driveway with landscaped shrubs"),
  ],
};
