import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5074-upper-mountain-rd-holicong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5074-upper-mountain-rd-holicong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5074-upper-mountain-rd-holicong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5074-upper-mountain-rd-holicong",
  title: "5074 Upper Mountain Rd, Holicong",
  description:
    "5074 Upper Mountain Rd in Holicong — listing photography for Dana Lansing, October 2020.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2020",
      date: "2020-10-07",
      source: { system: "hdphotohub", siteId: 160705 },
    },
  ],

  address: "5074 Upper Mountain Rd, Holicong, PA",
  locality: "Holicong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dana Lansing's listing in October 2020: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "5074 Upper Mountain Rd, Holicong — photo 1"),
    image("main", "02-photo-02.jpg", "5074 Upper Mountain Rd, Holicong — photo 2"),
    image("main", "03-photo-03.jpg", "5074 Upper Mountain Rd, Holicong — photo 3"),
    image("main", "04-photo-04.jpg", "5074 Upper Mountain Rd, Holicong — photo 4"),
    image("main", "05-photo-05.jpg", "5074 Upper Mountain Rd, Holicong — photo 5"),
    image("main", "06-photo-06.jpg", "5074 Upper Mountain Rd, Holicong — photo 6"),
    image("main", "07-photo-07.jpg", "5074 Upper Mountain Rd, Holicong — photo 7"),
    image("main", "08-photo-08.jpg", "5074 Upper Mountain Rd, Holicong — photo 8"),
  ],
};
