import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/721-edgewood-rd-riegelsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/721-edgewood-rd-riegelsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/721-edgewood-rd-riegelsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "721-edgewood-rd-riegelsville",
  title: "721 Edgewood Rd, Riegelsville",
  description:
    "Real estate photography of 721 Edgewood Rd, a brick ranch home with a farmhouse kitchen and an in-ground pool in Riegelsville, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-05",
      source: { system: "hdphotohub", siteId: 1122555 },
    },
  ],

  address: "721 Edgewood Rd, Riegelsville, PA",
  locality: "Riegelsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 721 Edgewood Rd in September 2023.",
    "The photos show a brick ranch on a green lawn, a living room with a fireplace, a dining room with a wagon-wheel chandelier, a white kitchen with butcher-block counters, a bright sunroom and a pool with a patio and grill.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick ranch home with a front lawn and trees"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and leather sofa"),
    image("main", "03-photo-03.jpg", "Bedroom with grey curtains and white bedding"),
    image("main", "04-photo-04.jpg", "Dining room with a wagon-wheel chandelier"),
    image("main", "05-photo-05.jpg", "White kitchen with butcher-block counters"),
    image("main", "06-photo-06.jpg", "Sunroom with a white ceiling and windows"),
    image("main", "07-photo-07.jpg", "Patio with a teal umbrella and grill"),
    image("main", "08-photo-08.jpg", "In-ground pool with a patio and lawn"),
  ],
};
