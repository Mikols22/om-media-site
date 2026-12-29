import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2003-e-york-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2003-e-york-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2003-e-york-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2003-e-york-st-philadelphia",
  title: "2003 E York St, Philadelphia",
  description:
    "Real estate photography of 2003 E York St, a modern new-build rowhome with a rooftop deck, dark wood floors and a bright open living area in Philadelphia, PA, listed by Nina Furia. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-19",
      source: { system: "hdphotohub", siteId: 536635 },
    },
  ],

  address: "2003 E York St, Philadelphia, PA",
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
    "OM Media photographed 2003 E York St in April 2022.",
    "The photos show a sleek grey facade, an open living room with dark wood floors, a floating-vanity bath, airy bedrooms and a furnished rooftop deck with skyline views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern grey rowhome between neighboring homes on E York Street"),
    image("main", "02-photo-02.jpg", "Open living room with a grey sofa and dark wood floors"),
    image("main", "03-photo-03.jpg", "Stacked washer and dryer beside a bathroom with a floating vanity"),
    image("main", "04-photo-04.jpg", "Bedroom with white bedding and artwork"),
    image("main", "05-photo-05.jpg", "Sitting area with a cowhide rug and armchair"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan, desk and large windows"),
    image("main", "07-photo-07.jpg", "Rooftop deck with blue outdoor seating and city views"),
    image("main", "08-photo-08.jpg", "Rear patio with fencing and outdoor seating"),
  ],
};
