import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1310-hope-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1310-hope-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1310-hope-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1310-hope-st-philadelphia",
  title: "1310 Hope St, Philadelphia",
  description:
    "Real estate photography of 1310 Hope St, a modern townhome with a rooftop deck and skyline views in Philadelphia, PA, listed by Nina Furia. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-20",
      source: { system: "hdphotohub", siteId: 226651 },
    },
  ],

  address: "1310 Hope St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1310 Hope St for Nina Furia in March 2021.",
    "The photos show an open kitchen with dark cabinetry and stainless appliances, a whimsical forest-wallpaper bedroom and a rooftop deck with city views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern townhome facade with garage and balconies"),
    image("main", "02-photo-02.jpg", "Living area with a navy accent wall and open kitchen"),
    image("main", "03-photo-03.jpg", "Kitchen with dark cabinetry, stainless appliances and a breakfast bar"),
    image("main", "04-photo-04.jpg", "Bedroom with birch forest wallpaper and a twin bed"),
    image("main", "05-photo-05.jpg", "Bathroom with a floating white vanity and tile walls"),
    image("main", "06-photo-06.jpg", "Balcony walkway with black railings beside neighbouring townhomes"),
    image("main", "07-photo-07.jpg", "Rooftop deck with seating and city views"),
    image("main", "08-photo-08.jpg", "Bathroom with a double vanity and glass shower"),
  ],
};
