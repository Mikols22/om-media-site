import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lafayette-hill-november-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lafayette-hill-november-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lafayette-hill-november-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lafayette-hill-november-2023",
  title: "A Home in Lafayette Hill — November 2023",
  description:
    "A home in Lafayette Hill, photographed in November 2023.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-02",
      source: { system: "hdphotohub", siteId: 1189892 },
    },
  ],

  locality: "Lafayette Hill, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Lafayette Hill: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Lafayette Hill — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Lafayette Hill — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Lafayette Hill — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Lafayette Hill — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Lafayette Hill — photo 5"),
    image("main", "06-photo-06.jpg", "A home in Lafayette Hill — photo 6"),
    image("main", "07-photo-07.jpg", "A home in Lafayette Hill — photo 7"),
    image("main", "08-photo-08.jpg", "A home in Lafayette Hill — photo 8"),
  ],
};
