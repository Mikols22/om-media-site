import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/46-jasmine-rd-levittown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/46-jasmine-rd-levittown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/46-jasmine-rd-levittown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "46-jasmine-rd-levittown",
  title: "46 Jasmine Rd, Levittown",
  description:
    "Real estate photography of 46 Jasmine Rd, a cape-style home with a bright open living area and a fitted garage in Levittown, PA, listed by Madeline Jones and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-26",
      source: { system: "hdphotohub", siteId: 459992 },
    },
  ],

  address: "46 Jasmine Rd, Levittown, PA",
  locality: "Levittown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 46 Jasmine Rd for Madeline Jones in January 2022. The listing shows a cape-style home on a corner lawn, a living room with a wall of windows, an open kitchen and dining area and a garage fitted out with storage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cape-style home with a garage and a curving driveway"),
    image("main", "02-photo-02.jpg", "Living room with a brown sectional and a wall of windows"),
    image("main", "03-photo-03.jpg", "Dining area with globe pendants open to the kitchen"),
    image("main", "04-photo-04.jpg", "Bedroom with grey bedding and a leather sofa"),
    image("main", "05-photo-05.jpg", "Hallway with a dark dresser and framed art"),
    image("main", "06-photo-06.jpg", "Home office under a sloped ceiling with framed displays"),
    image("main", "07-photo-07.jpg", "Backyard view of the home with a patio"),
    image("main", "08-photo-08.jpg", "Garage with cabinets, a workbench and bikes on the wall"),
  ],
};
