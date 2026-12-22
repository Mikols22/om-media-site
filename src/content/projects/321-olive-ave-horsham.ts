import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/321-olive-ave-horsham";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/321-olive-ave-horsham/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/321-olive-ave-horsham.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "321-olive-ave-horsham",
  title: "321 Olive Ave, Horsham",
  description:
    "Real estate photography of 321 Olive Ave, a Cape Cod home with a renovated kitchen and a landscaped backyard in Horsham, PA, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-23",
      source: { system: "hdphotohub", siteId: 1780856 },
    },
  ],

  address: "321 Olive Ave, Horsham, PA",
  locality: "Horsham, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 321 Olive Ave in October 2024.",
    "The photos show a Cape Cod with a curving walk, a bright white kitchen, sage-green living spaces, a rear deck and a fenced backyard with a lawn and patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cape Cod home with a curving stone walk and front lawn"),
    image("main", "02-photo-02.jpg", "Bright white kitchen with stainless appliances and an island"),
    image("main", "03-photo-03.jpg", "Living room with sage-green walls, a ceiling fan and wood floors"),
    image("main", "04-photo-04.jpg", "Room with a ceiling fan and wood-look flooring"),
    image("main", "05-photo-05.jpg", "Rear deck with seating beneath autumn trees"),
    image("main", "06-photo-06.jpg", "Fenced side yard with autumn leaves"),
    image("main", "07-photo-07.jpg", "Rear of the home with a deck and stairs to the yard"),
    image("main", "08-photo-08.jpg", "Fenced backyard with a green lawn, patio and plantings"),
  ],
};
