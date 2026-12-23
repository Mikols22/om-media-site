import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-delran-february-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-delran-february-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-delran-february-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-delran-february-2024",
  title: "A Bright Townhome — Delran",
  description:
    "Real estate photography of a bright townhome with rich wood floors and a white kitchen in Delran, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-19",
      source: { system: "hdphotohub", siteId: 1314046 },
    },
  ],

  locality: "Delran, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Delran home in February 2024.",
    "The photos show a townhome with a garage, open living spaces with dark wood floors, a white kitchen, bedrooms with ceiling fans, a laundry room and a fenced backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome with a garage under a blue sky"),
    image("main", "02-photo-02.jpg", "Living room with dark wood floors and a staircase"),
    image("main", "03-photo-03.jpg", "Dining area with a chandelier and patio door"),
    image("main", "04-photo-04.jpg", "White kitchen with dark counters"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and wood floors"),
    image("main", "06-photo-06.jpg", "Bedroom with a window and blue curtains"),
    image("main", "07-photo-07.jpg", "Laundry room with washer and dryer"),
    image("main", "08-photo-08.jpg", "Backyard with a large tree and fence"),
  ],
};
