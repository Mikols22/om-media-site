import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/62-midwood-terrace-madison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/62-midwood-terrace-madison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/62-midwood-terrace-madison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "62-midwood-terrace-madison",
  title: "62 Midwood Terrace, Madison",
  description:
    "Real estate photography of 62 Midwood Terrace, a white shingle-style home with a gourmet kitchen and a sweeping spiral staircase in Madison, NJ, listed by Kathleen Boyd and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-28",
      source: { system: "hdphotohub", siteId: 408040 },
    },
  ],

  address: "62 Midwood Terrace, Madison, NJ",
  locality: "Madison, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kathleen Boyd",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 62 Midwood Terrace for Kathleen Boyd in October 2021. The listing shows a white shingle-style home with a yellow front door, a cream kitchen with a large granite island, a red dining room with a crystal chandelier and a graceful spiral staircase.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White shingle-style home on a green lawn"),
    image("main", "02-photo-02.jpg", "Entry with a yellow front door and lush plantings"),
    image("main", "03-photo-03.jpg", "Laundry room with white cabinets and shelving"),
    image("main", "04-photo-04.jpg", "Cream kitchen with a large granite island and range hood"),
    image("main", "05-photo-05.jpg", "Bathroom with floral wallpaper and a soaking tub"),
    image("main", "06-photo-06.jpg", "Breakfast nook with a built-in hutch and chandelier"),
    image("main", "07-photo-07.jpg", "Red dining room with a crystal chandelier and upholstered chairs"),
    image("main", "08-photo-08.jpg", "Spiral staircase seen from above"),
  ],
};
