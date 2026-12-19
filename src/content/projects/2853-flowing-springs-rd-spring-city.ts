import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2853-flowing-springs-rd-spring-city";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2853-flowing-springs-rd-spring-city/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2853-flowing-springs-rd-spring-city.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2853-flowing-springs-rd-spring-city",
  title: "2853 Flowing Springs Rd, Spring City",
  description:
    "2853 Flowing Springs Rd in Spring City — listing photography for Mark Hildebrand, November 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-02",
      source: { system: "hdphotohub", siteId: 1197187 },
    },
  ],

  address: "2853 Flowing Springs Rd, Spring City, PA",
  locality: "Spring City, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Mark Hildebrand's listing in November 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2853 Flowing Springs Rd, Spring City — photo 1"),
    image("main", "02-photo-02.jpg", "2853 Flowing Springs Rd, Spring City — photo 2"),
    image("main", "03-photo-03.jpg", "2853 Flowing Springs Rd, Spring City — photo 3"),
    image("main", "04-photo-04.jpg", "2853 Flowing Springs Rd, Spring City — photo 4"),
    image("main", "05-photo-05.jpg", "2853 Flowing Springs Rd, Spring City — photo 5"),
    image("main", "06-photo-06.jpg", "2853 Flowing Springs Rd, Spring City — photo 6"),
    image("main", "07-photo-07.jpg", "2853 Flowing Springs Rd, Spring City — photo 7"),
    image("main", "08-photo-08.jpg", "2853 Flowing Springs Rd, Spring City — photo 8"),
  ],
};
