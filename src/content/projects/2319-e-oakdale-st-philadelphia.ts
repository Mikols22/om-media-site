import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2319-e-oakdale-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2319-e-oakdale-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2319-e-oakdale-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2319-e-oakdale-st-philadelphia",
  title: "2319 E Oakdale St, Philadelphia",
  description:
    "Real estate photography of 2319 E Oakdale St, a porch-front rowhome with a fenced backyard in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-20",
      source: { system: "hdphotohub", siteId: 1018232 },
    },
  ],

  address: "2319 E Oakdale St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in June 2023.",
    "The photos show a covered front porch with seating, a bright living room and staircase, a kitchen with sunny yellow walls, a clean bath and a green fenced yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front porch with chairs and house numbers"),
    image("main", "02-photo-02.jpg", "Porch-front rowhome on the street"),
    image("main", "03-photo-03.jpg", "Living room with staircase and ceiling fan"),
    image("main", "04-photo-04.jpg", "Living area with windows and front door"),
    image("main", "05-photo-05.jpg", "Kitchen with yellow walls and white cabinets"),
    image("main", "06-photo-06.jpg", "Bathroom with shower stall and vanity"),
    image("main", "07-photo-07.jpg", "Fenced backyard with lawn"),
    image("main", "08-photo-08.jpg", "Backyard view toward the rear of the home"),
  ],
};
