import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/28-w-bridge-st-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/28-w-bridge-st-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/28-w-bridge-st-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "28-w-bridge-st-new-hope",
  title: "28 W Bridge St, New Hope",
  description:
    "28 W Bridge St in New Hope — listing photography for Caryn Black, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-12",
      source: { system: "hdphotohub", siteId: 340525 },
    },
    {
      id: "s307606",
      label: "June 2021",
      date: "2021-06-29",
      source: { system: "hdphotohub", siteId: 307606 },
    },
  ],

  address: "28 W Bridge St, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Caryn Black's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "28 W Bridge St, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "28 W Bridge St, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "28 W Bridge St, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "28 W Bridge St, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "28 W Bridge St, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "28 W Bridge St, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "28 W Bridge St, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "28 W Bridge St, New Hope — photo 8"),
    image("s307606", "01-photo-01.jpg", "28 W Bridge St, New Hope — photo 1"),
    image("s307606", "02-photo-02.jpg", "28 W Bridge St, New Hope — photo 2"),
    image("s307606", "03-photo-03.jpg", "28 W Bridge St, New Hope — photo 3"),
    image("s307606", "04-photo-04.jpg", "28 W Bridge St, New Hope — photo 4"),
    image("s307606", "05-photo-05.jpg", "28 W Bridge St, New Hope — photo 5"),
    image("s307606", "06-photo-06.jpg", "28 W Bridge St, New Hope — photo 6"),
    image("s307606", "07-photo-07.jpg", "28 W Bridge St, New Hope — photo 7"),
    image("s307606", "08-photo-08.jpg", "28 W Bridge St, New Hope — photo 8"),
  ],
};
