import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/121-manor-ave-downingtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/121-manor-ave-downingtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/121-manor-ave-downingtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "121-manor-ave-downingtown",
  title: "121 Manor Ave, Downingtown",
  description:
    "Real estate photography of 121 Manor Ave, a historic white colonial with a brick fireplace and covered porch in Downingtown, PA, listed by Mark Hildebrand and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-19",
      source: { system: "hdphotohub", siteId: 456581 },
    },
  ],

  address: "121 Manor Ave, Downingtown, PA",
  locality: "Downingtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 121 Manor Ave for Mark Hildebrand in January 2022. The listing shows a white colonial with black shutters and a covered entry porch, a deep brick fireplace and spacious rooms with paneled doors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial home with black shutters and a front porch"),
    image("main", "02-photo-02.jpg", "Covered entry porch with white columns and stone steps"),
    image("main", "03-photo-03.jpg", "Brick fireplace with a white mantel beside a window"),
    image("main", "04-photo-04.jpg", "Large room with patterned carpet and paneled doors"),
    image("main", "05-photo-05.jpg", "Spacious room with paneled pocket doors and patterned carpet"),
    image("main", "06-photo-06.jpg", "Bathroom with a tall window and a radiator"),
    image("main", "07-photo-07.jpg", "Room with built-in white panelling and a window"),
    image("main", "08-photo-08.jpg", "Side view of the home with a porch and garden beds"),
  ],
};
