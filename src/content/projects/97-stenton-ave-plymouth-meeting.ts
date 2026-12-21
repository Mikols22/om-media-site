import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/97-stenton-ave-plymouth-meeting";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/97-stenton-ave-plymouth-meeting/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/97-stenton-ave-plymouth-meeting.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "97-stenton-ave-plymouth-meeting",
  title: "97 Stenton Ave, Plymouth Meeting",
  description:
    "Real estate photography of 97 Stenton Ave, a ranch home with wood-panelled rooms, hardwood floors and a large deck in Plymouth Meeting, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-21",
      source: { system: "hdphotohub", siteId: 2152161 },
    },
  ],

  address: "97 Stenton Ave, Plymouth Meeting, PA",
  locality: "Plymouth Meeting, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 97 Stenton Ave in Plymouth Meeting in April 2025.",
    "The photos show the ranch on a broad lawn, a wood-panelled family room with windows on three sides, a kitchen with wood cabinets, bright hardwood-floored rooms and a deck overlooking the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home on a wide lawn with mature trees"),
    image("main", "02-photo-02.jpg", "Family room with wood panelling, brick and windows on three sides"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and hardwood floors"),
    image("main", "04-photo-04.jpg", "Wood-panelled room with a picture window"),
    image("main", "05-photo-05.jpg", "Empty room with hardwood floors and a window"),
    image("main", "06-photo-06.jpg", "Kitchen with a peninsula and white walls"),
    image("main", "07-photo-07.jpg", "Unfinished lower level with exposed joists"),
    image("main", "08-photo-08.jpg", "Large wood deck overlooking the wooded yard"),
  ],
};
