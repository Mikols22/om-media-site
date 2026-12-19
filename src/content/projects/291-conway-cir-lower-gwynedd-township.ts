import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/291-conway-cir-lower-gwynedd-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/291-conway-cir-lower-gwynedd-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/291-conway-cir-lower-gwynedd-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "291-conway-cir-lower-gwynedd-township",
  title: "291 Conway Cir, Lower Gwynedd Township",
  description:
    "291 Conway Cir in Lower Gwynedd Township — listing photography for Wendie Steffens, February 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-23",
      source: { system: "hdphotohub", siteId: 868976 },
    },
  ],

  address: "291 Conway Cir, Lower Gwynedd Township, PA",
  locality: "Lower Gwynedd Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Wendie Steffens's listing in February 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "291 Conway Cir, Lower Gwynedd Township — photo 1"),
    image("main", "02-photo-02.jpg", "291 Conway Cir, Lower Gwynedd Township — photo 2"),
    image("main", "03-photo-03.jpg", "291 Conway Cir, Lower Gwynedd Township — photo 3"),
    image("main", "04-photo-04.jpg", "291 Conway Cir, Lower Gwynedd Township — photo 4"),
    image("main", "05-photo-05.jpg", "291 Conway Cir, Lower Gwynedd Township — photo 5"),
    image("main", "06-photo-06.jpg", "291 Conway Cir, Lower Gwynedd Township — photo 6"),
    image("main", "07-photo-07.jpg", "291 Conway Cir, Lower Gwynedd Township — photo 7"),
    image("main", "08-photo-08.jpg", "291 Conway Cir, Lower Gwynedd Township — photo 8"),
  ],
};
