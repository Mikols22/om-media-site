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
    "Real estate photography of 2853 Flowing Springs Rd, a white home on rolling autumn acreage in Spring City, PA, listed by Mark Hildebrand and photographed by OM Media.",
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
    "OM Media photographed 2853 Flowing Springs Rd in November 2023.",
    "The photos show a white home on a lawn framed by autumn trees, a family room with tile floors, a sunny sitting room, bedrooms with soft colors and aerial views over the fall landscape.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home on a lawn among autumn trees"),
    image("main", "02-photo-02.jpg", "Family room with tile floors and a television"),
    image("main", "03-photo-03.jpg", "Sitting room with French doors and an area rug"),
    image("main", "04-photo-04.jpg", "Bedroom with sage walls"),
    image("main", "05-photo-05.jpg", "Room with French doors and tile floors"),
    image("main", "06-photo-06.jpg", "Lawn with Adirondack chairs and fall foliage"),
    image("main", "07-photo-07.jpg", "Aerial view of the property in autumn"),
    image("main", "08-photo-08.jpg", "Open meadow and autumn trees"),
  ],
};
