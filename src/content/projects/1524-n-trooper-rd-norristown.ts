import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1524-n-trooper-rd-norristown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1524-n-trooper-rd-norristown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1524-n-trooper-rd-norristown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1524-n-trooper-rd-norristown",
  title: "1524 N Trooper Rd, Norristown",
  description:
    "1524 N Trooper Rd in Norristown — listing photography for Wendie Steffens, July 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-21",
      source: { system: "hdphotohub", siteId: 665230 },
    },
  ],

  address: "1524 N Trooper Rd, Norristown, PA",
  locality: "Norristown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Wendie Steffens's listing in July 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1524 N Trooper Rd, Norristown — photo 1"),
    image("main", "02-photo-02.jpg", "1524 N Trooper Rd, Norristown — photo 2"),
    image("main", "03-photo-03.jpg", "1524 N Trooper Rd, Norristown — photo 3"),
    image("main", "04-photo-04.jpg", "1524 N Trooper Rd, Norristown — photo 4"),
    image("main", "05-photo-05.jpg", "1524 N Trooper Rd, Norristown — photo 5"),
    image("main", "06-photo-06.jpg", "1524 N Trooper Rd, Norristown — photo 6"),
    image("main", "07-photo-07.jpg", "1524 N Trooper Rd, Norristown — photo 7"),
    image("main", "08-photo-08.jpg", "1524 N Trooper Rd, Norristown — photo 8"),
  ],
};
