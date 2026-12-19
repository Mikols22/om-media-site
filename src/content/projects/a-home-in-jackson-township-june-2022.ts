import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-jackson-township-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-jackson-township-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-jackson-township-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-jackson-township-june-2022",
  title: "A Home in Jackson Township — June 2022",
  description:
    "A home in Jackson Township, photographed in June 2022.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-24",
      source: { system: "hdphotohub", siteId: 624490 },
    },
  ],

  locality: "Jackson Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Jackson Township: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Jackson Township — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Jackson Township — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Jackson Township — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Jackson Township — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Jackson Township — photo 5"),
    image("main", "06-photo-06.jpg", "A home in Jackson Township — photo 6"),
    image("main", "07-photo-07.jpg", "A home in Jackson Township — photo 7"),
    image("main", "08-photo-08.jpg", "A home in Jackson Township — photo 8"),
  ],
};
