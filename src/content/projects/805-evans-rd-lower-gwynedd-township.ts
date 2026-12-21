import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/805-evans-rd-lower-gwynedd-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/805-evans-rd-lower-gwynedd-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/805-evans-rd-lower-gwynedd-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "805-evans-rd-lower-gwynedd-township",
  title: "805 Evans Rd, Lower Gwynedd Township",
  description:
    "Real estate photography of 805 Evans Rd, a stone manor with a pond, courtyard gardens and a covered terrace in Lower Gwynedd Township, PA, listed by Melissa Klick and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-23",
      source: { system: "hdphotohub", siteId: 2040276 },
    },
  ],

  address: "805 Evans Rd, Lower Gwynedd Township, PA",
  locality: "Lower Gwynedd Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melissa Klick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 805 Evans Rd in Lower Gwynedd Township in April 2025.",
    "The photos show the stone manor and grounds, a kitchen with a long island, a marble bath, aerial views over the pond and gardens, a formal courtyard and a covered stone terrace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone manor house behind a wide lawn and mature trees"),
    image("main", "02-photo-02.jpg", "Kitchen with a long granite island and white cabinetry"),
    image("main", "03-photo-03.jpg", "Marble bathroom with a soaking tub"),
    image("main", "04-photo-04.jpg", "Aerial view of the house, pond and wooded grounds"),
    image("main", "05-photo-05.jpg", "Formal courtyard with a lawn panel and stone entrance"),
    image("main", "06-photo-06.jpg", "Green lawn with trees and gardens"),
    image("main", "07-photo-07.jpg", "Covered stone terrace with seating"),
    image("main", "08-photo-08.jpg", "Aerial view over green treetops to the horizon"),
  ],
};
