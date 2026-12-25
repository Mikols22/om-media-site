import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-upper-black-eddy-june-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-upper-black-eddy-june-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-upper-black-eddy-june-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-upper-black-eddy-june-2023",
  title: "A Riverside Village Home with a Pool — Upper Black Eddy",
  description:
    "Photography of a village home with a kidney-shaped pool, beamed kitchen and covered-bridge setting in Upper Black Eddy, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-20",
      source: { system: "hdphotohub", siteId: 1017672 },
    },
  ],

  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Upper Black Eddy home in June 2023.",
    "The photos show the house set beside a red covered bridge, a sunny kitchen with timber beams, a board-and-batten cottage with a blue door and a sparkling pool in a leafy yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home, pool and outbuildings"),
    image("main", "02-photo-02.jpg", "Home on a stone-walled lot among trees"),
    image("main", "03-photo-03.jpg", "Porch view toward a red covered bridge"),
    image("main", "04-photo-04.jpg", "Kitchen with timber beams and breakfast table by windows"),
    image("main", "05-photo-05.jpg", "Bathroom with wood vanity and window to the garden"),
    image("main", "06-photo-06.jpg", "Board-and-batten cottage with blue door"),
    image("main", "07-photo-07.jpg", "Kidney-shaped pool in a green yard"),
    image("main", "08-photo-08.jpg", "Home beside the covered bridge and lane"),
  ],
};
