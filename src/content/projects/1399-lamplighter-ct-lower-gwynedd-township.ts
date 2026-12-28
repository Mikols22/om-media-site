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
    "Real estate photography of 1399 Lamplighter Ct, a stone-front colonial on a landscaped lot in Lower Gwynedd Township, PA, listed by Wendie Steffens and photographed by OM Media.",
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
    "OM Media photographed 1399 Lamplighter Ct in May 2022.",
    "The photos show a stone-front colonial across manicured lawns, an open family room and kitchen, a breakfast area with a chandelier, a white staircase, a bedroom with a bold pink accent wall and a lower-level gym.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial among trees and a sweeping lawn"),
    image("main", "02-photo-02.jpg", "Stone-front colonial with a circular drive"),
    image("main", "03-photo-03.jpg", "Rear of the home and striped lawn"),
    image("main", "04-photo-04.jpg", "Family room with a navy sofa and kitchen beyond"),
    image("main", "05-photo-05.jpg", "Breakfast area with a chandelier"),
    image("main", "06-photo-06.jpg", "White staircase with wood treads"),
    image("main", "07-photo-07.jpg", "Bedroom with a pink accent wall"),
    image("main", "08-photo-08.jpg", "Lower-level gym with weight equipment"),
  ],
};
