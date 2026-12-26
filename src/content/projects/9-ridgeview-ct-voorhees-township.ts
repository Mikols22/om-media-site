import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9-ridgeview-ct-voorhees-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9-ridgeview-ct-voorhees-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9-ridgeview-ct-voorhees-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9-ridgeview-ct-voorhees-township",
  title: "9 Ridgeview Ct, Voorhees Township",
  description:
    "Real estate photography of 9 Ridgeview Ct, a colonial home with an in-ground pool in Voorhees Township, NJ, listed by Jason Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-31",
      source: { system: "hdphotohub", siteId: 911721 },
    },
  ],

  address: "9 Ridgeview Ct, Voorhees Township, NJ",
  locality: "Voorhees Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 9 Ridgeview Ct in March 2023.",
    "The listing shows a stately colonial, a two-storey foyer with a curved staircase, hardwood living spaces with a fireplace, a walk-in closet and a backyard pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a front lawn in Voorhees Township"),
    image("main", "02-photo-02.jpg", "Foyer with hardwood floors and a white staircase"),
    image("main", "03-photo-03.jpg", "Living room with an arched window and fireplace"),
    image("main", "04-photo-04.jpg", "Upper landing with white railings overlooking the foyer"),
    image("main", "05-photo-05.jpg", "Walk-in closet with white shelving"),
    image("main", "06-photo-06.jpg", "Bedroom with grey walls and a ceiling fan"),
    image("main", "07-photo-07.jpg", "Empty room with hardwood floors and closet doors"),
    image("main", "08-photo-08.jpg", "In-ground pool behind the colonial home"),
  ],
};
