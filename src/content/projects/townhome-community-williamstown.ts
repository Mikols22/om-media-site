import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/townhome-community-williamstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/townhome-community-williamstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/townhome-community-williamstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "townhome-community-williamstown",
  title: "A Townhome Community — Williamstown",
  description:
    "Drone and construction photography of a new Ryan Homes townhome community in Williamstown, NJ, captured in winter.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-02",
      source: { system: "hdphotohub", siteId: 2762655 },
    },
  ],

  locality: "Williamstown, NJ",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Ryan Homes community from the air in the snow.",
    "The set shows rows of new townhomes taking shape, the site plan and the entrance sign.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "New townhomes in the snow"),
    image("main", "02-photo-02.jpg", "Aerial view of the community under construction"),
    image("main", "03-photo-03.jpg", "Townhome rows from above"),
    image("main", "04-photo-04.jpg", "White townhomes and snowy lots"),
    image("main", "05-photo-05.jpg", "Site work in the snow from above"),
    image("main", "06-photo-06.jpg", "Community entrance sign"),
    image("main", "07-photo-07.jpg", "Aerial view of the development"),
    image("main", "08-photo-08.jpg", "Finished townhome row"),
  ],
};
