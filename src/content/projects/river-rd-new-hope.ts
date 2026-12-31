import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/river-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/river-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/river-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "river-rd-new-hope",
  title: "River Rd, New Hope",
  description:
    "Real estate photography of a home on River Rd near the Delaware River with a fireplace living room and garden paths in New Hope, PA, listed by Louise Williamson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-10",
      source: { system: "hdphotohub", siteId: 308212 },
    },
  ],

  address: "River Rd, New Hope, Penn",
  locality: "New Hope, Penn",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this New Hope listing in July 2021. The photos show the Delaware River nearby, a garden gate, a blue living room with a fireplace and built-ins, and bright rooms with hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Delaware River curving between wooded banks"),
    image("main", "02-photo-02.jpg", "Garden gate and path beside the house"),
    image("main", "03-photo-03.jpg", "Wooded view toward the river"),
    image("main", "04-photo-04.jpg", "Built-in shelves and white cabinetry"),
    image("main", "05-photo-05.jpg", "Living room with a fireplace, built-in bookshelves and blue walls"),
    image("main", "06-photo-06.jpg", "Dining area with a round table and garden views"),
    image("main", "07-photo-07.jpg", "Bedroom with white bedding and a rocking chair"),
    image("main", "08-photo-08.jpg", "Sitting area with a stone wall and patterned rug"),
  ],
};
