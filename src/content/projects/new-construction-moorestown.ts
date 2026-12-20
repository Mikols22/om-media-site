import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-construction-moorestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-construction-moorestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-construction-moorestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "new-construction-moorestown",
  title: "New Construction Homes — Moorestown",
  description:
    "New construction photography in Moorestown, NJ for a Christine Leigh development — a craftsman-style home with a white kitchen and open plan.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-03",
      source: { system: "hdphotohub", siteId: 219243 },
    },
  ],

  locality: "Moorestown, NJ",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Christine Leigh",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this new home in Moorestown for the developer's sales and marketing.",
    "A craftsman exterior, a white kitchen with a dark island, a finished basement and new townhomes in the community.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "New craftsman-style home with a front porch"),
    image("main", "02-photo-02.jpg", "White kitchen with a dark island and pendants"),
    image("main", "03-photo-03.jpg", "Finished lower level with a stair"),
    image("main", "04-photo-04.jpg", "Entry stair with white balusters"),
    image("main", "05-photo-05.jpg", "Open lot and new construction views"),
    image("main", "06-photo-06.jpg", "New townhomes with blue siding"),
    image("main", "07-photo-07.jpg", "Unfinished garage interior"),
    image("main", "08-photo-08.jpg", "Mechanical room with new HVAC"),
  ],
};
