import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/730-church-rd-st-davids";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/730-church-rd-st-davids/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/730-church-rd-st-davids.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "730-church-rd-st-davids",
  title: "730 Church Rd, St Davids",
  description:
    "730 Church Rd in St Davids — listing photography for Ali Ogelsby, September 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-08",
      source: { system: "hdphotohub", siteId: 745866 },
    },
  ],

  address: "730 Church Rd, St Davids, PA",
  locality: "St Davids, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Ogelsby's listing in September 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "730 Church Rd, St Davids — photo 1"),
    image("main", "02-photo-02.jpg", "730 Church Rd, St Davids — photo 2"),
    image("main", "03-photo-03.jpg", "730 Church Rd, St Davids — photo 3"),
    image("main", "04-photo-04.jpg", "730 Church Rd, St Davids — photo 4"),
    image("main", "05-photo-05.jpg", "730 Church Rd, St Davids — photo 5"),
    image("main", "06-photo-06.jpg", "730 Church Rd, St Davids — photo 6"),
    image("main", "07-photo-07.jpg", "730 Church Rd, St Davids — photo 7"),
    image("main", "08-photo-08.jpg", "730 Church Rd, St Davids — photo 8"),
  ],
};
