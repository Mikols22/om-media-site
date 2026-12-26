import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3-sunrise-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3-sunrise-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3-sunrise-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3-sunrise-dr-doylestown",
  title: "3 Sunrise Dr, Doylestown",
  description:
    "Real estate photography of 3 Sunrise Dr, a colonial home with a finished lower level in Doylestown, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-02",
      source: { system: "hdphotohub", siteId: 874220 },
    },
  ],

  address: "3 Sunrise Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3 Sunrise Dr in March 2023.",
    "The listing shows a colonial with a covered porch, a formal dining room, an open kitchen, a mudroom with a turquoise door, a spa-like bath with a freestanding tub and a finished lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a covered front porch in Doylestown"),
    image("main", "02-photo-02.jpg", "Dining room with a dark table and chandelier"),
    image("main", "03-photo-03.jpg", "Open kitchen and breakfast area with hardwood floors"),
    image("main", "04-photo-04.jpg", "Mudroom with built-in cubbies and a turquoise door"),
    image("main", "05-photo-05.jpg", "Upstairs landing with a dark railing"),
    image("main", "06-photo-06.jpg", "Bathroom with a freestanding tub and glass shower"),
    image("main", "07-photo-07.jpg", "Finished lower level with a sectional and play area"),
    image("main", "08-photo-08.jpg", "Back lawn behind the home"),
  ],
};
