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
  title: "Townhomes — Hillsborough",
  description:
    "A townhome community in Hillsborough by Larken Associates — the streetscape from the air and the model interiors.",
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

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "New townhomes photographed for leasing: aerials of the community and the finished model.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhomes — Hillsborough — photo 1"),
    image("main", "02-photo-02.jpg", "Townhomes — Hillsborough — photo 2"),
    image("main", "03-photo-03.jpg", "Townhomes — Hillsborough — photo 3"),
    image("main", "04-photo-04.jpg", "Townhomes — Hillsborough — photo 4"),
    image("main", "05-photo-05.jpg", "Townhomes — Hillsborough — photo 5"),
    image("main", "06-photo-06.jpg", "Townhomes — Hillsborough — photo 6"),
    image("main", "07-photo-07.jpg", "Townhomes — Hillsborough — photo 7"),
    image("main", "08-photo-08.jpg", "Townhomes — Hillsborough — photo 8"),
  ],
};
