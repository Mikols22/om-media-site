import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8328-new-2nd-st-elkins-park";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8328-new-2nd-st-elkins-park/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8328-new-2nd-st-elkins-park.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8328-new-2nd-st-elkins-park",
  title: "8328 New 2nd St, Elkins Park",
  description:
    "8328 New 2nd St in Elkins Park — listing photography for Caryn Black, November 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-17",
      source: { system: "hdphotohub", siteId: 418590 },
    },
  ],

  address: "8328 New 2nd St, Elkins Park, PA",
  locality: "Elkins Park, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Caryn Black's listing in November 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "8328 New 2nd St, Elkins Park — photo 1"),
    image("main", "02-photo-02.jpg", "8328 New 2nd St, Elkins Park — photo 2"),
    image("main", "03-photo-03.jpg", "8328 New 2nd St, Elkins Park — photo 3"),
    image("main", "04-photo-04.jpg", "8328 New 2nd St, Elkins Park — photo 4"),
    image("main", "05-photo-05.jpg", "8328 New 2nd St, Elkins Park — photo 5"),
    image("main", "06-photo-06.jpg", "8328 New 2nd St, Elkins Park — photo 6"),
    image("main", "07-photo-07.jpg", "8328 New 2nd St, Elkins Park — photo 7"),
    image("main", "08-photo-08.jpg", "8328 New 2nd St, Elkins Park — photo 8"),
  ],
};
