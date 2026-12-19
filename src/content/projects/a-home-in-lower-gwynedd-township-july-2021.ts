import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lower-gwynedd-township-july-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lower-gwynedd-township-july-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lower-gwynedd-township-july-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lower-gwynedd-township-july-2021",
  title: "A Home in Lower Gwynedd Township — July 2021",
  description:
    "A home in Lower Gwynedd Township, photographed in July 2021.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-05",
      source: { system: "hdphotohub", siteId: 304793 },
    },
  ],

  locality: "Lower Gwynedd Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Lower Gwynedd Township: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Lower Gwynedd Township — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Lower Gwynedd Township — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Lower Gwynedd Township — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Lower Gwynedd Township — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Lower Gwynedd Township — photo 5"),
    image("main", "06-photo-06.jpg", "A home in Lower Gwynedd Township — photo 6"),
    image("main", "07-photo-07.jpg", "A home in Lower Gwynedd Township — photo 7"),
    image("main", "08-photo-08.jpg", "A home in Lower Gwynedd Township — photo 8"),
  ],
};
