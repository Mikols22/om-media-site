import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/230-jackson-st-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/230-jackson-st-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/230-jackson-st-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "230-jackson-st-lambertville",
  title: "230 Jackson St, Lambertville",
  description:
    "Real estate photography of 230 Jackson St, a stone-front colonial with an outdoor kitchen pavilion, formal dining room and home office in Lambertville, NJ, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-11",
      source: { system: "hdphotohub", siteId: 1002957 },
    },
  ],

  address: "230 Jackson St, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Lambertville listing in June 2023.",
    "Highlights include a stone and siding colonial with a three-car garage, a covered outdoor kitchen with ceiling fans, a family room with leather seating, a formal dining room with a crystal chandelier and an office under an arched window.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front colonial with three-car garage"),
    image("main", "02-photo-02.jpg", "Covered outdoor kitchen and bar with ceiling fans"),
    image("main", "03-photo-03.jpg", "Outdoor kitchen pavilion with built-in grill"),
    image("main", "04-photo-04.jpg", "Family room with leather sofas and wood floors"),
    image("main", "05-photo-05.jpg", "Formal dining room with china cabinet and chandelier"),
    image("main", "06-photo-06.jpg", "Kitchen with glass pendants and breakfast area"),
    image("main", "07-photo-07.jpg", "Bathroom with tiled backsplash and vanity"),
    image("main", "08-photo-08.jpg", "Home office with arched window and wood desk"),
  ],
};
