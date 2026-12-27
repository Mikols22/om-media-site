import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3940-thisal-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3940-thisal-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3940-thisal-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3940-thisal-ln-doylestown",
  title: "3940 Thisal Ln, Doylestown",
  description:
    "Real estate photography of 3940 Thisal Ln, a wooded property with a white farmhouse and garden in Doylestown, PA, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2022",
      date: "2022-12-01",
      source: { system: "hdphotohub", siteId: 753028 },
    },
  ],

  address: "3940 Thisal Ln, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3940 Thisal Ln in December 2022.",
    "The photos show a home set in autumn woods, a white farmhouse on a broad lawn, warm wood interiors with a red-carpeted staircase and leafy aerial views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Grey home set among autumn trees"),
    image("main", "02-photo-02.jpg", "Interior with wood floors and a red-carpeted staircase"),
    image("main", "03-photo-03.jpg", "Utility room with storage"),
    image("main", "04-photo-04.jpg", "White farmhouse on a sunny lawn"),
    image("main", "05-photo-05.jpg", "Laundry room with white cabinets and a window"),
    image("main", "06-photo-06.jpg", "Hallway with a white staircase and wood floors"),
    image("main", "07-photo-07.jpg", "Aerial view of the property among green trees"),
    image("main", "08-photo-08.jpg", "Small room with a window and a red door"),
  ],
};
