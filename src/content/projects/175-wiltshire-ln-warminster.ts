import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/175-wiltshire-ln-warminster";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/175-wiltshire-ln-warminster/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/175-wiltshire-ln-warminster.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "175-wiltshire-ln-warminster",
  title: "175 Wiltshire Ln, Warminster",
  description:
    "Real estate photography of 175 Wiltshire Ln, a two-story home with a fireplace family room and a dark double-vanity bath in Warminster, PA, listed by Stacy Hilman and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-04",
      source: { system: "hdphotohub", siteId: 2029751 },
    },
  ],

  address: "175 Wiltshire Ln, Warminster, PA",
  locality: "Warminster, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 175 Wiltshire Ln in Warminster in April 2025.",
    "The photos show the home and two-car garage, a foyer with an open staircase, a family room with a fireplace, a cosy loft, a bedroom with an iron bed and a bath with a dark double vanity.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home with a two-car garage and front lawn"),
    image("main", "02-photo-02.jpg", "Foyer with a console table, artwork and staircase"),
    image("main", "03-photo-03.jpg", "Family room with a fireplace, blue rug and sofa"),
    image("main", "04-photo-04.jpg", "Powder room with a pedestal sink and round mirror"),
    image("main", "05-photo-05.jpg", "Loft with a floral armchair and white banister"),
    image("main", "06-photo-06.jpg", "Bedroom with an iron bed and white dresser"),
    image("main", "07-photo-07.jpg", "Bathroom with a dark double vanity and glass shower"),
    image("main", "08-photo-08.jpg", "Stone community entrance sign with homes beyond"),
  ],
};
