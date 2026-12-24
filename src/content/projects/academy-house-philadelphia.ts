import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/academy-house-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/academy-house-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/academy-house-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "academy-house-philadelphia",
  title: "Academy House, Philadelphia",
  description:
    "Real estate photography of a residence at Academy House, a high-rise with skyline views, a balcony and an indoor pool in Philadelphia, PA, listed by Katy Keyes and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-25",
      source: { system: "hdphotohub", siteId: 1148191 },
    },
  ],

  address: "Academy House, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Academy House residence in September 2023.",
    "The photos show a bright bathroom and powder room, a wood kitchen with stainless appliances, open rooms with floor-to-ceiling windows, a balcony overlooking city towers and the building's indoor pool and fitness room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bathroom with a tiled wall and stacked laundry"),
    image("main", "02-photo-02.jpg", "Powder room with a granite vanity and plant"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "04-photo-04.jpg", "Empty room with a wall of windows"),
    image("main", "05-photo-05.jpg", "Balcony with plants looking out to city high-rises"),
    image("main", "06-photo-06.jpg", "Bright room with large black-framed windows"),
    image("main", "07-photo-07.jpg", "Indoor swimming pool in the building"),
    image("main", "08-photo-08.jpg", "Fitness room with equipment and a television"),
  ],
};
