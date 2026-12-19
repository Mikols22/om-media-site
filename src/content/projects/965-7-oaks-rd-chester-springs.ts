import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/965-7-oaks-rd-chester-springs";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/965-7-oaks-rd-chester-springs/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/965-7-oaks-rd-chester-springs.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "965-7-oaks-rd-chester-springs",
  title: "965 7 Oaks Rd, Chester Springs",
  description:
    "965 7 Oaks Rd in Chester Springs — listing photography for Franz Rabauer, August 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-14",
      source: { system: "hdphotohub", siteId: 1071524 },
    },
  ],

  address: "965 7 Oaks Rd, Chester Springs, PA",
  locality: "Chester Springs, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Franz Rabauer's listing in August 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "965 7 Oaks Rd, Chester Springs — photo 1"),
    image("main", "02-photo-02.jpg", "965 7 Oaks Rd, Chester Springs — photo 2"),
    image("main", "03-photo-03.jpg", "965 7 Oaks Rd, Chester Springs — photo 3"),
    image("main", "04-photo-04.jpg", "965 7 Oaks Rd, Chester Springs — photo 4"),
    image("main", "05-photo-05.jpg", "965 7 Oaks Rd, Chester Springs — photo 5"),
    image("main", "06-photo-06.jpg", "965 7 Oaks Rd, Chester Springs — photo 6"),
    image("main", "07-photo-07.jpg", "965 7 Oaks Rd, Chester Springs — photo 7"),
    image("main", "08-photo-08.jpg", "965 7 Oaks Rd, Chester Springs — photo 8"),
  ],
};
