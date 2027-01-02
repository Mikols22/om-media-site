import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/111-s-15th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/111-s-15th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/111-s-15th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "111-s-15th-st-philadelphia",
  title: "111 S 15th St, Philadelphia",
  description:
    "Real estate photography of 111 S 15th St, a bright Center City condo with a marble lobby, bay windows and a modern kitchen in Philadelphia, PA, listed by Caryn Black. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-11",
      source: { system: "hdphotohub", siteId: 225125 },
    },
  ],

  address: "111 S 15th St, Philadelphia, PA",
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
    "OM Media photographed 111 S 15th St for Caryn Black in March 2021.",
    "The photos show an elegant lobby with a gilded mirror, a sunny living room with a wall of windows and a kitchen with light wood cabinets.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Building lobby with marble floors, a gilded mirror and seating"),
    image("main", "02-photo-02.jpg", "Bright living space with white chairs by the windows"),
    image("main", "03-photo-03.jpg", "Living room with a wall of windows and neutral seating"),
    image("main", "04-photo-04.jpg", "Open living and dining area with a wall-mounted TV"),
    image("main", "05-photo-05.jpg", "Kitchen with light wood cabinets and stainless appliances"),
    image("main", "06-photo-06.jpg", "Bedroom with a white headboard and patterned bedding"),
    image("main", "07-photo-07.jpg", "Bedroom with a large window and white bedding"),
    image("main", "08-photo-08.jpg", "Bathroom with a dark vanity and framed mirror"),
  ],
};
