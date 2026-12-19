import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/200-e-hillcrest-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/200-e-hillcrest-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/200-e-hillcrest-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "200-e-hillcrest-ave-philadelphia",
  title: "200 E Hillcrest Ave, Philadelphia",
  description:
    "200 E Hillcrest Ave in Philadelphia — listing photography for Kim Whetzel, March 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-13",
      source: { system: "hdphotohub", siteId: 2043998 },
    },
  ],

  address: "200 E Hillcrest Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kim Whetzel's listing in March 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "200 E Hillcrest Ave, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "200 E Hillcrest Ave, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "200 E Hillcrest Ave, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "200 E Hillcrest Ave, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "200 E Hillcrest Ave, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "200 E Hillcrest Ave, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "200 E Hillcrest Ave, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "200 E Hillcrest Ave, Philadelphia — photo 8"),
  ],
};
