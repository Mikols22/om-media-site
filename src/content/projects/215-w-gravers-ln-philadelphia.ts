import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/215-w-gravers-ln-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/215-w-gravers-ln-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/215-w-gravers-ln-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "215-w-gravers-ln-philadelphia",
  title: "215 W Gravers Ln, Philadelphia",
  description:
    "Real estate photography of 215 W Gravers Ln, a stone home with a landscaped patio in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-10",
      source: { system: "hdphotohub", siteId: 899224 },
    },
  ],

  address: "215 W Gravers Ln, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 215 W Gravers Ln in April 2023.",
    "The listing shows a classic stone facade, a garden patio with blue lounge seating, a wainscoted entry, a white kitchen and a striking navy upholstered bed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone home with gables and spring landscaping in Philadelphia"),
    image("main", "02-photo-02.jpg", "Garden patio with blue lounge seating"),
    image("main", "03-photo-03.jpg", "Entry hall with wainscoting, framed art and a grandfather clock"),
    image("main", "04-photo-04.jpg", "White kitchen with glass-front cabinets and a window"),
    image("main", "05-photo-05.jpg", "Mudroom with built-in cabinets and tile floor"),
    image("main", "06-photo-06.jpg", "Bedroom with white bedding and windows"),
    image("main", "07-photo-07.jpg", "Bedroom with a navy upholstered bed and patterned wallpaper"),
    image("main", "08-photo-08.jpg", "Lantern post among garden greenery"),
  ],
};
