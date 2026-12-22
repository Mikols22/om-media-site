import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-bouvant-dr-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-bouvant-dr-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-bouvant-dr-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-bouvant-dr-princeton",
  title: "7 Bouvant Dr, Princeton",
  description:
    "Real estate photography of 7 Bouvant Dr, a contemporary home with a sunken living room and an in-ground pool in Princeton, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-13",
      source: { system: "hdphotohub", siteId: 1896727 },
    },
  ],

  address: "7 Bouvant Dr, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7 Bouvant Dr in January 2025.",
    "The photos show a gray contemporary home on a wooded lot, a sunroom-style entry, a sunken living room with a sleek fireplace, bright rooms with wood floors and a backyard pool under winter covers.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Contemporary gray home with angled rooflines on a snowy wooded lot"),
    image("main", "02-photo-02.jpg", "Glass-roofed entry hall with white tile floor"),
    image("main", "03-photo-03.jpg", "Open staircase with wood treads and white walls"),
    image("main", "04-photo-04.jpg", "Sunken living room with a modern fireplace and wood floors"),
    image("main", "05-photo-05.jpg", "Bright room with a wood-paneled fireplace wall and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Room with a skylight and white walls"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity and a glass shower"),
    image("main", "08-photo-08.jpg", "Rear of the home with a covered pool in a snowy yard"),
  ],
};
