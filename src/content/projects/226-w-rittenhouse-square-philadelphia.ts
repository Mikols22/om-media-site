import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/226-w-rittenhouse-square-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/226-w-rittenhouse-square-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/226-w-rittenhouse-square-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "226-w-rittenhouse-square-philadelphia",
  title: "226 W Rittenhouse Square, Philadelphia",
  description:
    "Real estate photography of a residence at 226 W Rittenhouse Square, a high-rise with a rooftop pool and skyline views in Philadelphia, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-14",
      source: { system: "hdphotohub", siteId: 659848 },
    },
  ],

  address: "226 W Rittenhouse Square, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 226 W Rittenhouse Square in July 2022.",
    "The photos show a residence with warm wood built-ins, a balcony overlooking Center City, a rooftop pool, a fitness center and the tower rising above the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bathroom with a wood vanity and glass shower"),
    image("main", "02-photo-02.jpg", "Bedroom with a plaid blanket and wood built-in shelves"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and built-in cabinetry"),
    image("main", "04-photo-04.jpg", "Balcony with views of the Center City skyline"),
    image("main", "05-photo-05.jpg", "Rooftop pool overlooking the city"),
    image("main", "06-photo-06.jpg", "Panoramic view across Philadelphia"),
    image("main", "07-photo-07.jpg", "Fitness center with weight machines"),
    image("main", "08-photo-08.jpg", "The residential tower seen from street level"),
  ],
};
