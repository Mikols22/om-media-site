import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6064-stoney-hill-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6064-stoney-hill-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6064-stoney-hill-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6064-stoney-hill-rd-new-hope",
  title: "6064 Stoney Hill Rd, New Hope",
  description:
    "Real estate photography of 6064 Stoney Hill Rd, a wooded retreat with a wood-ceilinged sunroom and a home gym in New Hope, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-11",
      source: { system: "hdphotohub", siteId: 415409 },
    },
  ],

  address: "6064 Stoney Hill Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6064 Stoney Hill Rd for Caryn Black in November 2021. The listing shows a home set in autumn woods, a sunroom with a tongue-and-groove wood ceiling, a lower-level media room, a kitchen with open wood shelving and a spacious primary bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among autumn woods"),
    image("main", "02-photo-02.jpg", "Wooded grounds in autumn"),
    image("main", "03-photo-03.jpg", "Sunroom with a wood ceiling and a wall of windows"),
    image("main", "04-photo-04.jpg", "Bathroom with a glass shower and a wood door"),
    image("main", "05-photo-05.jpg", "Media room with built-in shelving around a TV"),
    image("main", "06-photo-06.jpg", "Kitchen with open wood shelving and a gas range"),
    image("main", "07-photo-07.jpg", "Home gym with exercise equipment"),
    image("main", "08-photo-08.jpg", "Primary bedroom with hardwood floors and a ceiling fan"),
  ],
};
