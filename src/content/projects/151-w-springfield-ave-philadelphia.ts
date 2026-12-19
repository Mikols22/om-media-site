import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/151-w-springfield-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/151-w-springfield-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/151-w-springfield-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "151-w-springfield-ave-philadelphia",
  title: "151 W Springfield Ave, Philadelphia",
  description:
    "151 W Springfield Ave in Philadelphia — listing photography for Team Whetzel, April 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-10",
      source: { system: "hdphotohub", siteId: 918914 },
    },
  ],

  address: "151 W Springfield Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Team Whetzel's listing in April 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "151 W Springfield Ave, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "151 W Springfield Ave, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "151 W Springfield Ave, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "151 W Springfield Ave, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "151 W Springfield Ave, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "151 W Springfield Ave, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "151 W Springfield Ave, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "151 W Springfield Ave, Philadelphia — photo 8"),
  ],
};
