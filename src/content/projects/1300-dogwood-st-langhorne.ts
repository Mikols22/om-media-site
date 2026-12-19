import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1300-dogwood-st-langhorne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1300-dogwood-st-langhorne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1300-dogwood-st-langhorne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1300-dogwood-st-langhorne",
  title: "1300 Dogwood St., Langhorne",
  description:
    "1300 Dogwood St. in Langhorne — listing photography for Dave Marcolla, March 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-31",
      source: { system: "hdphotohub", siteId: 232695 },
    },
  ],

  address: "1300 Dogwood St., Langhorne, PA",
  locality: "Langhorne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dave Marcolla's listing in March 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1300 Dogwood St., Langhorne — photo 1"),
    image("main", "02-photo-02.jpg", "1300 Dogwood St., Langhorne — photo 2"),
    image("main", "03-photo-03.jpg", "1300 Dogwood St., Langhorne — photo 3"),
    image("main", "04-photo-04.jpg", "1300 Dogwood St., Langhorne — photo 4"),
    image("main", "05-photo-05.jpg", "1300 Dogwood St., Langhorne — photo 5"),
    image("main", "06-photo-06.jpg", "1300 Dogwood St., Langhorne — photo 6"),
    image("main", "07-photo-07.jpg", "1300 Dogwood St., Langhorne — photo 7"),
    image("main", "08-photo-08.jpg", "1300 Dogwood St., Langhorne — photo 8"),
  ],
};
