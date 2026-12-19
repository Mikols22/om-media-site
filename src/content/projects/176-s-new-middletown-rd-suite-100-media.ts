import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/176-s-new-middletown-rd-suite-100-media";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/176-s-new-middletown-rd-suite-100-media/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/176-s-new-middletown-rd-suite-100-media.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "176-s-new-middletown-rd-suite-100-media",
  title: "176 S New Middletown Rd suite 100, Media",
  description:
    "176 S New Middletown Rd suite 100 in Media — listing photography for Juliana Martell, June 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-27",
      source: { system: "hdphotohub", siteId: 1566881 },
    },
  ],

  address: "176 S New Middletown Rd suite 100, Media, PA",
  locality: "Media, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in June 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "176 S New Middletown Rd suite 100, Media — photo 1"),
    image("main", "02-photo-02.jpg", "176 S New Middletown Rd suite 100, Media — photo 2"),
    image("main", "03-photo-03.jpg", "176 S New Middletown Rd suite 100, Media — photo 3"),
    image("main", "04-photo-04.jpg", "176 S New Middletown Rd suite 100, Media — photo 4"),
    image("main", "05-photo-05.jpg", "176 S New Middletown Rd suite 100, Media — photo 5"),
    image("main", "06-photo-06.jpg", "176 S New Middletown Rd suite 100, Media — photo 6"),
    image("main", "07-photo-07.jpg", "176 S New Middletown Rd suite 100, Media — photo 7"),
    image("main", "08-photo-08.jpg", "176 S New Middletown Rd suite 100, Media — photo 8"),
  ],
};
