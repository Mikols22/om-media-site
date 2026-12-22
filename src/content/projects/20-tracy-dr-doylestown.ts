import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/20-tracy-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/20-tracy-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/20-tracy-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "20-tracy-dr-doylestown",
  title: "20 Tracy Dr, Doylestown",
  description:
    "Real estate photography of 20 Tracy Dr, a colonial home near the water with a finished lower level in Doylestown, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-07",
      source: { system: "hdphotohub", siteId: 1751735 },
    },
  ],

  address: "20 Tracy Dr, Doylestown, PA",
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
    "OM Media photographed 20 Tracy Dr in October 2024.",
    "The photos show a white colonial on a landscaped lot, a bright entry staircase, a kitchen with wood cabinets and a dining table, a spa-style bath, a finished media room and a drone view over the nearby lake.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial home with a landscaped front lawn"),
    image("main", "02-photo-02.jpg", "Entry hall with a white staircase and wood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and a breakfast table"),
    image("main", "04-photo-04.jpg", "Mudroom with a bench and wood floors"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub and a long vanity"),
    image("main", "06-photo-06.jpg", "Finished lower level with a wall-mounted TV and carpet"),
    image("main", "07-photo-07.jpg", "Rear of the home with a lawn and evergreens"),
    image("main", "08-photo-08.jpg", "Aerial view of the lake near the home"),
  ],
};
