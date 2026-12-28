import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-july-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-july-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-july-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-july-2022",
  title: "A Modern Townhome with a Roof Deck — Philadelphia",
  description:
    "Interior and exterior photography of a modern townhome with a rooftop deck and city views in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-18",
      source: { system: "hdphotohub", siteId: 663320 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia townhome in July 2022.",
    "The photos show an open kitchen and living area with hardwood floors, a bright bedroom, a rooftop deck with skyline views and a contemporary mixed-material facade.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open kitchen and dining area with white chairs"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors and a TV"),
    image("main", "03-photo-03.jpg", "Bright room with double closet doors"),
    image("main", "04-photo-04.jpg", "Bedroom with a navy rug and white bedding"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity and open closet"),
    image("main", "06-photo-06.jpg", "Rooftop deck with views over the city"),
    image("main", "07-photo-07.jpg", "Balcony with a grill and planter"),
    image("main", "08-photo-08.jpg", "Contemporary facade with grey and wood-tone panels"),
  ],
};
