import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/520-madison-ave-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/520-madison-ave-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/520-madison-ave-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "520-madison-ave-fort-washington",
  title: "520 Madison Ave, Fort Washington",
  description:
    "Real estate photography of 520 Madison Ave, a ranch home on a wide lawn in Fort Washington, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-18",
      source: { system: "hdphotohub", siteId: 581302 },
    },
  ],

  address: "520 Madison Ave, Fort Washington, PA",
  locality: "Fort Washington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 520 Madison Ave in May 2022.",
    "The photos show a ranch home on a broad lawn, a dining area with a chandelier, a family room with a leather sectional, a bright bath, a seafoam bedroom and a lower-level game room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home on a broad lawn"),
    image("main", "02-photo-02.jpg", "Backyard lawn and trees"),
    image("main", "03-photo-03.jpg", "Dining area with a chandelier"),
    image("main", "04-photo-04.jpg", "Family room with a leather sectional"),
    image("main", "05-photo-05.jpg", "Living room with a wood coffee table"),
    image("main", "06-photo-06.jpg", "Bathroom with a glass shower"),
    image("main", "07-photo-07.jpg", "Bedroom with seafoam walls and ceiling fan"),
    image("main", "08-photo-08.jpg", "Lower-level game room with a pool table"),
  ],
};
