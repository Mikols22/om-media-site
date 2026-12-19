import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2500-three-mile-run-rd-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2500-three-mile-run-rd-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2500-three-mile-run-rd-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2500-three-mile-run-rd-perkasie",
  title: "2500 Three Mile Run Rd, Perkasie",
  description:
    "2500 Three Mile Run Rd in Perkasie — listing photography for Dana Lansing, November 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-02",
      source: { system: "hdphotohub", siteId: 409970 },
    },
  ],

  address: "2500 Three Mile Run Rd, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dana Lansing's listing in November 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2500 Three Mile Run Rd, Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "2500 Three Mile Run Rd, Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "2500 Three Mile Run Rd, Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "2500 Three Mile Run Rd, Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "2500 Three Mile Run Rd, Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "2500 Three Mile Run Rd, Perkasie — photo 6"),
    image("main", "07-photo-07.jpg", "2500 Three Mile Run Rd, Perkasie — photo 7"),
    image("main", "08-photo-08.jpg", "2500 Three Mile Run Rd, Perkasie — photo 8"),
  ],
};
