import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6165-holly-ct-coopersburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6165-holly-ct-coopersburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6165-holly-ct-coopersburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6165-holly-ct-coopersburg",
  title: "6165 Holly Ct, Coopersburg",
  description:
    "Real estate photography of 6165 Holly Ct, a home with a two-storey foyer, walk-in closet and large garage in Coopersburg, PA, listed by Sky Kiziltug and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-06",
      source: { system: "hdphotohub", siteId: 337145 },
    },
  ],

  address: "6165 Holly Ct, Coopersburg, PA",
  locality: "Coopersburg, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Coopersburg listing in August 2021. The photos show a curving wood staircase in a two-storey foyer, a dining room, a large walk-in closet, bright bedrooms and a spacious garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Foyer with a curved wood staircase and view to the dining room"),
    image("main", "02-photo-02.jpg", "Powder room with a pedestal sink and oval mirror"),
    image("main", "03-photo-03.jpg", "Two-storey foyer with a staircase and tall windows"),
    image("main", "04-photo-04.jpg", "Laundry room with a front-loading washer and pantry shelving"),
    image("main", "05-photo-05.jpg", "Large walk-in closet with hanging rails"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and pennant flag decor"),
    image("main", "07-photo-07.jpg", "Bedroom with a ceiling fan and bright windows"),
    image("main", "08-photo-08.jpg", "Spacious garage with white storage cabinets"),
  ],
};
