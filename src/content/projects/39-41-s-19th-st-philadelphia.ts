import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/39-41-s-19th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/39-41-s-19th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/39-41-s-19th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "39-41-s-19th-st-philadelphia",
  title: "39-41 S 19th St, Philadelphia",
  description:
    "Real estate photography of 39-41 S 19th St, a mixed-use property with a ground-floor bar and apartment above in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-07",
      source: { system: "hdphotohub", siteId: 885047 },
    },
  ],

  address: "39-41 S 19th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 39-41 S 19th St in March 2023.",
    "The listing shows a historic Center City storefront, a long wood-floored bar with a white counter, a rooftop deck, a kitchen and a bold black-walled bedroom upstairs.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Historic storefronts along South 19th Street in Philadelphia"),
    image("main", "02-photo-02.jpg", "Brick storefront entrance with awnings"),
    image("main", "03-photo-03.jpg", "Bar with a white counter, stools and wood floors"),
    image("main", "04-photo-04.jpg", "Bar seating area with high tables and TVs"),
    image("main", "05-photo-05.jpg", "Rooftop deck with chairs and city views"),
    image("main", "06-photo-06.jpg", "Kitchen with wood cabinets and a blue sofa"),
    image("main", "07-photo-07.jpg", "Bedroom with a black accent wall and chandelier"),
    image("main", "08-photo-08.jpg", "Bathroom with pink walls and a pedestal sink"),
  ],
};
