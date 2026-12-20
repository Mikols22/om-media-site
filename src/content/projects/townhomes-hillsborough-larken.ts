import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/townhomes-hillsborough-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/townhomes-hillsborough-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/townhomes-hillsborough-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "townhomes-hillsborough-larken",
  title: "A Townhome Community — Hillsborough",
  description:
    "Multifamily photography of a Larken Associates townhome community in Hillsborough, NJ — clubhouse, pool, fitness centre and streets of new townhomes from the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-20",
      source: { system: "hdphotohub", siteId: 746766 },
    },
  ],

  locality: "Hillsborough Township, NJ",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this Hillsborough community for Larken Associates.",
    "The clubhouse with its lounge and chandelier, a resort-style pool, a fitness centre and aerials of the townhome streets show what renters get.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Clubhouse and entrance drive"),
    image("main", "02-photo-02.jpg", "Clubhouse lounge with blue booths"),
    image("main", "03-photo-03.jpg", "Sculptural pendant chandelier"),
    image("main", "04-photo-04.jpg", "Pool deck surrounded by townhomes"),
    image("main", "05-photo-05.jpg", "Fitness centre with cardio and strength equipment"),
    image("main", "06-photo-06.jpg", "Aerial view of the townhome community"),
    image("main", "07-photo-07.jpg", "Rows of new townhomes along the street"),
    image("main", "08-photo-08.jpg", "Townhome building with porches"),
  ],
};
