import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6-woodstream-court-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6-woodstream-court-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6-woodstream-court-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6-woodstream-court-lambertville",
  title: "6 Woodstream Court, Lambertville",
  description:
    "6 Woodstream Court in Lambertville — listing photography for Beth Danese, January 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-13",
      source: { system: "hdphotohub", siteId: 194681 },
    },
  ],

  address: "6 Woodstream Court, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Beth Danese's listing in January 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "6 Woodstream Court, Lambertville — photo 1"),
    image("main", "02-photo-02.jpg", "6 Woodstream Court, Lambertville — photo 2"),
    image("main", "03-photo-03.jpg", "6 Woodstream Court, Lambertville — photo 3"),
    image("main", "04-photo-04.jpg", "6 Woodstream Court, Lambertville — photo 4"),
    image("main", "05-photo-05.jpg", "6 Woodstream Court, Lambertville — photo 5"),
    image("main", "06-photo-06.jpg", "6 Woodstream Court, Lambertville — photo 6"),
    image("main", "07-photo-07.jpg", "6 Woodstream Court, Lambertville — photo 7"),
    image("main", "08-photo-08.jpg", "6 Woodstream Court, Lambertville — photo 8"),
  ],
};
