import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/345-pineville-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/345-pineville-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/345-pineville-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "345-pineville-rd-newtown",
  title: "345 Pineville Rd, Newtown",
  description:
    "345 Pineville Rd in Newtown — listing photography for Jay Spaziano, July 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-21",
      source: { system: "hdphotohub", siteId: 2397191 },
    },
  ],

  address: "345 Pineville Rd, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jay Spaziano's listing in July 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "345 Pineville Rd, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "345 Pineville Rd, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "345 Pineville Rd, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "345 Pineville Rd, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "345 Pineville Rd, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "345 Pineville Rd, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "345 Pineville Rd, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "345 Pineville Rd, Newtown — photo 8"),
  ],
};
