import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/197-station-dr-dublin";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/197-station-dr-dublin/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/197-station-dr-dublin.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "197-station-dr-dublin",
  title: "197 Station Dr, Dublin",
  description:
    "Real estate photography of 197 Station Dr, a townhome near local parks and shops in Dublin, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-12",
      source: { system: "hdphotohub", siteId: 1353251 },
    },
  ],

  address: "197 Station Dr, Dublin, PA",
  locality: "Dublin, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 197 Station Dr in March 2024.",
    "The photos show a corner townhome, a bright dining and living area, a carpeted staircase, a bath with a tiled shower, and nearby community spots including a park and a shopping center.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome row on a sunny street corner"),
    image("main", "02-photo-02.jpg", "Dining area with a round mirror and bright windows"),
    image("main", "03-photo-03.jpg", "Carpeted staircase in the entry"),
    image("main", "04-photo-04.jpg", "Bathroom with a white vanity and tiled shower"),
    image("main", "05-photo-05.jpg", "Nearby community building with a brick sign"),
    image("main", "06-photo-06.jpg", "Park sign beside a lake"),
    image("main", "07-photo-07.jpg", "Shopping center sign near the neighborhood"),
    image("main", "08-photo-08.jpg", "Front entry of the townhome"),
  ],
};
