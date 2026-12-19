import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/19-valley-view-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/19-valley-view-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/19-valley-view-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "19-valley-view-rd-philadelphia",
  title: "19 Valley View Rd, Philadelphia",
  description:
    "19 Valley View Rd in Philadelphia — listing photography for Team Whetzel, December 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2022",
      date: "2022-12-13",
      source: { system: "hdphotohub", siteId: 806205 },
    },
  ],

  address: "19 Valley View Rd, Philadelphia, PA",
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
    "Photographed for Team Whetzel's listing in December 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "19 Valley View Rd, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "19 Valley View Rd, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "19 Valley View Rd, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "19 Valley View Rd, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "19 Valley View Rd, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "19 Valley View Rd, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "19 Valley View Rd, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "19 Valley View Rd, Philadelphia — photo 8"),
  ],
};
