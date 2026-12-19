import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1217-river-rd-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1217-river-rd-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1217-river-rd-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1217-river-rd-washington-crossing",
  title: "1217 River Rd, Washington Crossing",
  description:
    "1217 River Rd in Washington Crossing — listing photography for Jay Spaziano, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-26",
      source: { system: "hdphotohub", siteId: 248994 },
    },
  ],

  address: "1217 River Rd, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jay Spaziano's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1217 River Rd, Washington Crossing — photo 1"),
    image("main", "02-photo-02.jpg", "1217 River Rd, Washington Crossing — photo 2"),
    image("main", "03-photo-03.jpg", "1217 River Rd, Washington Crossing — photo 3"),
    image("main", "04-photo-04.jpg", "1217 River Rd, Washington Crossing — photo 4"),
    image("main", "05-photo-05.jpg", "1217 River Rd, Washington Crossing — photo 5"),
    image("main", "06-photo-06.jpg", "1217 River Rd, Washington Crossing — photo 6"),
    image("main", "07-photo-07.jpg", "1217 River Rd, Washington Crossing — photo 7"),
    image("main", "08-photo-08.jpg", "1217 River Rd, Washington Crossing — photo 8"),
  ],
};
