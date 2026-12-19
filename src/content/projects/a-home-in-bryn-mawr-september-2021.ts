import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-bryn-mawr-september-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-bryn-mawr-september-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-bryn-mawr-september-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-bryn-mawr-september-2021",
  title: "A Home in Bryn Mawr — September 2021",
  description:
    "A home in Bryn Mawr, photographed in September 2021.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-29",
      source: { system: "hdphotohub", siteId: 283828 },
    },
  ],

  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Bryn Mawr: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Bryn Mawr — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Bryn Mawr — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Bryn Mawr — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Bryn Mawr — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Bryn Mawr — photo 5"),
    image("main", "06-photo-06.jpg", "A home in Bryn Mawr — photo 6"),
    image("main", "07-photo-07.jpg", "A home in Bryn Mawr — photo 7"),
    image("main", "08-photo-08.jpg", "A home in Bryn Mawr — photo 8"),
  ],
};
