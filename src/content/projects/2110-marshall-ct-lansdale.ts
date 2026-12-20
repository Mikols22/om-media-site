import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2110-marshall-ct-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2110-marshall-ct-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2110-marshall-ct-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2110-marshall-ct-lansdale",
  title: "2110 Marshall Ct, Lansdale",
  description:
    "Real estate photography of 2110 Marshall Ct, a townhome in Lansdale, PA, listed by Cary Simons.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2025",
      date: "2025-11-30",
      source: { system: "hdphotohub", siteId: 2683542 },
    },
  ],

  address: "2110 Marshall Ct, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Lansdale townhome in November 2025.",
    "The set covers the community entrance, staircase, kitchen and fresh sage green bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Community entrance sign in brick"),
    image("main", "02-photo-02.jpg", "Entry hall and staircase"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets"),
    image("main", "04-photo-04.jpg", "Open living room with a ceiling fan"),
    image("main", "05-photo-05.jpg", "Sage green bedroom"),
    image("main", "06-photo-06.jpg", "Bedroom with green walls and white trim"),
    image("main", "07-photo-07.jpg", "Utility closet"),
    image("main", "08-photo-08.jpg", "Townhome exterior with autumn shrubs"),
  ],
};
