import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3468-holicong-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3468-holicong-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3468-holicong-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3468-holicong-rd-doylestown",
  title: "3468 Holicong Rd, Doylestown",
  description:
    "3468 Holicong Rd in Doylestown — listing photography for Revi Haviv, May 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-24",
      source: { system: "hdphotohub", siteId: 1490173 },
    },
  ],

  address: "3468 Holicong Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Revi Haviv's listing in May 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3468 Holicong Rd, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "3468 Holicong Rd, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "3468 Holicong Rd, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "3468 Holicong Rd, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "3468 Holicong Rd, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "3468 Holicong Rd, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "3468 Holicong Rd, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "3468 Holicong Rd, Doylestown — photo 8"),
  ],
};
