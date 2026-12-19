import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1399-lamplighter-ct-lower-gwynedd-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1399-lamplighter-ct-lower-gwynedd-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1399-lamplighter-ct-lower-gwynedd-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1399-lamplighter-ct-lower-gwynedd-township",
  title: "1399 Lamplighter Ct, Lower Gwynedd Township",
  description:
    "1399 Lamplighter Ct in Lower Gwynedd Township — listing photography for Wendie Steffens, May 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-23",
      source: { system: "hdphotohub", siteId: 588841 },
    },
  ],

  address: "1399 Lamplighter Ct, Lower Gwynedd Township, PA",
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
    "Photographed for Wendie Steffens's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1399 Lamplighter Ct, Lower Gwynedd Township — photo 1"),
    image("main", "02-photo-02.jpg", "1399 Lamplighter Ct, Lower Gwynedd Township — photo 2"),
    image("main", "03-photo-03.jpg", "1399 Lamplighter Ct, Lower Gwynedd Township — photo 3"),
    image("main", "04-photo-04.jpg", "1399 Lamplighter Ct, Lower Gwynedd Township — photo 4"),
    image("main", "05-photo-05.jpg", "1399 Lamplighter Ct, Lower Gwynedd Township — photo 5"),
    image("main", "06-photo-06.jpg", "1399 Lamplighter Ct, Lower Gwynedd Township — photo 6"),
    image("main", "07-photo-07.jpg", "1399 Lamplighter Ct, Lower Gwynedd Township — photo 7"),
    image("main", "08-photo-08.jpg", "1399 Lamplighter Ct, Lower Gwynedd Township — photo 8"),
  ],
};
