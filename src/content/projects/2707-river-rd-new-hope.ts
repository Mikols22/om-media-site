import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2707-river-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2707-river-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2707-river-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2707-river-rd-new-hope",
  title: "2707 River Rd, New Hope",
  description:
    "Real estate photography of 2707 River Rd, a fieldstone estate with a pool, gardens and period interiors on wooded acreage in New Hope, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-30",
      source: { system: "hdphotohub", siteId: 989579 },
    },
    {
      id: "s764083",
      label: "October 2022",
      date: "2022-10-28",
      source: { system: "hdphotohub", siteId: 764083 },
    },
  ],

  address: "2707 River Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this New Hope listing in October 2022 and May 2023.",
    "The photos show a stone manor with porches and a red front door, aerial views of the estate and pool in spring green and autumn colour, a gallery hall lined with art, warm painted rooms and a stone outbuilding.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone manor with long porch and fenced lawn"),
    image("main", "02-photo-02.jpg", "Fieldstone façade with entry and planters"),
    image("main", "03-photo-03.jpg", "Red door in a stone wall"),
    image("main", "04-photo-04.jpg", "Covered stone porch with seating"),
    image("main", "05-photo-05.jpg", "Aerial view of the estate among trees"),
    image("main", "06-photo-06.jpg", "Aerial view of the house, pool and lawns"),
    image("main", "07-photo-07.jpg", "Aerial view of the buildings on wooded land"),
    image("main", "08-photo-08.jpg", "Stone building beside the pool and gardens"),
    image("s764083", "01-photo-01.jpg", "Drive leading toward the house in autumn"),
    image("s764083", "02-photo-02.jpg", "Gallery hallway with art and runner rug"),
    image("s764083", "03-photo-03.jpg", "Room with coral walls and dark furniture"),
    image("s764083", "04-photo-04.jpg", "Bedroom with white bedding and dresser"),
    image("s764083", "05-photo-05.jpg", "Sitting room with patterned rug and green door"),
    image("s764083", "06-photo-06.jpg", "Aerial view of the estate in autumn colour"),
    image("s764083", "07-photo-07.jpg", "Stone outbuilding with garden path"),
    image("s764083", "08-photo-08.jpg", "Victorian-style house among autumn trees"),
  ],
};
