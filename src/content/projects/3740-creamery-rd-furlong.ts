import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3740-creamery-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3740-creamery-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3740-creamery-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3740-creamery-rd-furlong",
  title: "3740 Creamery Rd, Furlong",
  description:
    "Aerial real estate photography of 3740 Creamery Rd, a building lot of open land in Furlong, PA, listed by Lorraine Eastman.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-29",
      source: { system: "hdphotohub", siteId: 2423314 },
    },
  ],

  address: "3740 Creamery Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lorraine Eastman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Furlong parcel in July 2025.",
    "Drone views with the lot outlined show open meadow surrounded by mature trees in a quiet corner of Bucks County.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open meadow at 3740 Creamery Rd"),
    image("main", "02-photo-02.jpg", "Aerial view with the lot outlined"),
    image("main", "03-photo-03.jpg", "Parcel from above with tree borders"),
    image("main", "04-photo-04.jpg", "Meadow and woods from the air"),
    image("main", "05-photo-05.jpg", "Open field framed by trees"),
    image("main", "06-photo-06.jpg", "Ground view of the meadow"),
    image("main", "07-photo-07.jpg", "Aerial of the lot and road"),
    image("main", "08-photo-08.jpg", "Fields and neighbouring land"),
  ],
};
