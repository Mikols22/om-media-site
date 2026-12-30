import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/503-kane-drive-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/503-kane-drive-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/503-kane-drive-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "503-kane-drive-ambler",
  title: "503 Kane Drive, Ambler",
  description:
    "Real estate photography of 503 Kane Drive, a brick ranch with a screened porch and a garden shed in Ambler, PA, listed by Rachel Crowl-McGrath and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-16",
      source: { system: "hdphotohub", siteId: 362831 },
    },
  ],

  address: "503 Kane Drive, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rachel Crowl-McGrath",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 503 Kane Drive for Rachel Crowl-McGrath in November 2021. The listing shows a brick ranch on a sunny lawn, a bright dining room with a picture window, a screened porch with wicker seating and a home office.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick ranch home with a lawn and trees"),
    image("main", "02-photo-02.jpg", "Garden shed with a patio and table"),
    image("main", "03-photo-03.jpg", "Bedroom with a striped quilt and a ceiling fan"),
    image("main", "04-photo-04.jpg", "Bathroom with vintage tile and a framed mirror"),
    image("main", "05-photo-05.jpg", "Dining room with a wood table and a picture window"),
    image("main", "06-photo-06.jpg", "Room with a drop-leaf table opening to the den"),
    image("main", "07-photo-07.jpg", "Screened porch with wicker chairs and a lattice ceiling"),
    image("main", "08-photo-08.jpg", "Home office with desks and a skylight"),
  ],
};
