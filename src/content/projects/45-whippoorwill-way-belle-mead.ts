import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/45-whippoorwill-way-belle-mead";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/45-whippoorwill-way-belle-mead/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/45-whippoorwill-way-belle-mead.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "45-whippoorwill-way-belle-mead",
  title: "45 Whippoorwill Way, Belle Mead",
  description:
    "Real estate photography of 45 Whippoorwill Way, a colonial on a wooded lot in Belle Mead, NJ, listed by Janet Stefandl of Compass and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2024",
      date: "2024-07-02",
      source: { system: "hdphotohub", siteId: 1572225 },
    },
  ],

  address: "45 Whippoorwill Way, Belle Mead, NJ",
  locality: "Belle Mead, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Janet Stefandl-Compass",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 45 Whippoorwill Way in July 2024.",
    "The photos show a white colonial set among mature trees, an entry with a decorative glass door, bright rooms with hardwood floors, a kitchen with cherry cabinets and a blue tile backsplash, a refreshed bath and a broad backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial home on a wooded lot"),
    image("main", "02-photo-02.jpg", "Entry with a wood door with decorative glass and hardwood floors"),
    image("main", "03-photo-03.jpg", "Empty room with hardwood floors and chair rail"),
    image("main", "04-photo-04.jpg", "Kitchen with cherry cabinets and a blue mosaic backsplash"),
    image("main", "05-photo-05.jpg", "Bright room with hardwood floors and white closet doors"),
    image("main", "06-photo-06.jpg", "Bedroom with hardwood floors and sliding closet doors"),
    image("main", "07-photo-07.jpg", "Bathroom with a wood vanity and glass shower"),
    image("main", "08-photo-08.jpg", "Rear of the home with a wide green lawn"),
  ],
};
