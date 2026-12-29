import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/193-n-clinton-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/193-n-clinton-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/193-n-clinton-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "193-n-clinton-st-doylestown",
  title: "193 N Clinton St, Doylestown",
  description:
    "Real estate photography of 193 N Clinton St, a storybook cottage-style home with a white picket fence, a red-walled fireplace room and a stone patio garden in Doylestown, PA, listed by Jeff Lavine. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-13",
      source: { system: "hdphotohub", siteId: 522792 },
    },
  ],

  address: "193 N Clinton St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 193 N Clinton St in April 2022.",
    "The photos capture a brick path through a picket fence, a vaulted family room with a red accent wall and fireplace, a planked wooden door with iron strap hinges and a terraced stone patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cottage-style home behind a white picket fence and brick path"),
    image("main", "02-photo-02.jpg", "Sitting room with warm yellow walls and wood floors"),
    image("main", "03-photo-03.jpg", "Vaulted family room with a red accent wall and fireplace"),
    image("main", "04-photo-04.jpg", "Planked wood door with a diamond window and iron strap hinges"),
    image("main", "05-photo-05.jpg", "Bedroom with golden walls and a black dresser"),
    image("main", "06-photo-06.jpg", "Antique brass door knocker"),
    image("main", "07-photo-07.jpg", "Rear of the home with a stone chimney and patio"),
    image("main", "08-photo-08.jpg", "Terraced stone patio and lawn behind the home"),
  ],
};
