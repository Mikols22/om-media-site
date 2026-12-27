import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/47-uhlerstown-hill-rd-upper-black-eddy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/47-uhlerstown-hill-rd-upper-black-eddy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/47-uhlerstown-hill-rd-upper-black-eddy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "47-uhlerstown-hill-rd-upper-black-eddy",
  title: "47 Uhlerstown Hill Rd, Upper Black Eddy",
  description:
    "Real estate photography of 47 Uhlerstown Hill Rd, a wooded home with a deck near the Delaware Canal in Upper Black Eddy, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-20",
      source: { system: "hdphotohub", siteId: 840177 },
    },
  ],

  address: "47 Uhlerstown Hill Rd, Upper Black Eddy, PA",
  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 47 Uhlerstown Hill Rd in January 2023.",
    "The photos show a home tucked among evergreens, a wood-toned kitchen with a dining table, a tiled walk-in shower and a shiplap bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Exterior of the home on a wooded hillside"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets and a dining table with chairs"),
    image("main", "03-photo-03.jpg", "Bedroom with a framed painting and a lamp"),
    image("main", "04-photo-04.jpg", "Wooden deck and walkway among tall evergreens"),
    image("main", "05-photo-05.jpg", "Delaware Canal historical marker beside the road"),
    image("main", "06-photo-06.jpg", "Gabled white home rising among the trees"),
    image("main", "07-photo-07.jpg", "Tiled walk-in shower with glass"),
    image("main", "08-photo-08.jpg", "Bedroom with shiplap walls, a navy-and-white bed and a cello"),
  ],
};
