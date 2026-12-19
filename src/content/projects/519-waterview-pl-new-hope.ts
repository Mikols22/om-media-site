import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/519-waterview-pl-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/519-waterview-pl-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/519-waterview-pl-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "519-waterview-pl-new-hope",
  title: "519 Waterview Pl, New Hope",
  description:
    "519 Waterview Pl in New Hope — listing photography for Louise Williamson, February 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-18",
      source: { system: "hdphotohub", siteId: 463134 },
    },
  ],

  address: "519 Waterview Pl, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Louise Williamson's listing in February 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "519 Waterview Pl, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "519 Waterview Pl, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "519 Waterview Pl, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "519 Waterview Pl, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "519 Waterview Pl, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "519 Waterview Pl, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "519 Waterview Pl, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "519 Waterview Pl, New Hope — photo 8"),
  ],
};
