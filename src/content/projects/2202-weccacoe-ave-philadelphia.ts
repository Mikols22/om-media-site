import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2202-weccacoe-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2202-weccacoe-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2202-weccacoe-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2202-weccacoe-ave-philadelphia",
  title: "2202 Weccacoe Ave, Philadelphia",
  description:
    "Aerial real estate photography of 2202 Weccacoe Ave, an industrial property in South Philadelphia, PA, with skyline views, listed by Caryn Black. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2020",
      date: "2020-10-09",
      source: { system: "hdphotohub", siteId: 162187 },
    },
  ],

  address: "2202 Weccacoe Ave, Philadelphia, PA",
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
    "OM Media photographed 2202 Weccacoe Ave for Caryn Black in October 2020.",
    "Drone views show the property's buildings and lot, the surrounding industrial district and the Center City skyline in the distance.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the property and surrounding buildings"),
    image("main", "02-photo-02.jpg", "Aerial view of the rooftops and parking areas"),
    image("main", "03-photo-03.jpg", "Aerial view of the property from another angle"),
    image("main", "04-photo-04.jpg", "Aerial view along the street beside the property"),
    image("main", "05-photo-05.jpg", "Aerial view of the buildings and yard"),
    image("main", "06-photo-06.jpg", "High aerial view toward the Philadelphia skyline"),
    image("main", "07-photo-07.jpg", "Wide aerial view of the surrounding district"),
    image("main", "08-photo-08.jpg", "Aerial view with the skyline on the horizon"),
  ],
};
