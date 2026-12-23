import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2018-walnut-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2018-walnut-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2018-walnut-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2018-walnut-st-philadelphia",
  title: "2018 Walnut St, Philadelphia",
  description:
    "Real estate photography of 2018 Walnut St, a condominium in a full-service building near Rittenhouse in Philadelphia, PA, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-11",
      source: { system: "hdphotohub", siteId: 1346508 },
    },
  ],

  address: "2018 Walnut St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2018 Walnut St in March 2024.",
    "The photos show the building's canopied entrance and bright lobby, a unit with tall windows and city views, built-in bookshelves, a kitchen with a green tile backsplash and a gallery-like hallway.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Canopied entrance of the building on Walnut Street"),
    image("main", "02-photo-02.jpg", "Bright lobby with a long black runner"),
    image("main", "03-photo-03.jpg", "Living area with bookshelves and city-view windows"),
    image("main", "04-photo-04.jpg", "Living room with bookshelves and artwork"),
    image("main", "05-photo-05.jpg", "Dining area with built-in shelving and a bay of windows"),
    image("main", "06-photo-06.jpg", "Bathroom with a pedestal sink and wood wainscoting"),
    image("main", "07-photo-07.jpg", "Kitchen with dark cabinets and a green tile backsplash"),
    image("main", "08-photo-08.jpg", "Building hallway with framed art"),
  ],
};
