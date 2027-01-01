import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/64-bear-foot-ln-barto";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/64-bear-foot-ln-barto/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/64-bear-foot-ln-barto.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "64-bear-foot-ln-barto",
  title: "64 Bear Foot Ln, Barto",
  description:
    "Real estate photography of 64 Bear Foot Ln, a craftsman-style home with stone columns and wooded acreage in Barto, PA, listed by Cary Simons.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-18",
      source: { system: "hdphotohub", siteId: 260836 },
    },
  ],

  address: "64 Bear Foot Ln, Barto, PA",
  locality: "Barto, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 64 Bear Foot Ln in Barto in May 2021.",
    "A craftsman facade with stone porch columns, a kitchen with a professional range, a rustic log bed in the primary bedroom and aerial views over the woods stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Craftsman-style home behind a landscaped lawn"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets and a professional-style range"),
    image("main", "03-photo-03.jpg", "Laundry room with white cabinets and dark granite"),
    image("main", "04-photo-04.jpg", "Bedroom with a log bed frame and ceiling fan"),
    image("main", "05-photo-05.jpg", "Covered porch with stone column bases and wood beams"),
    image("main", "06-photo-06.jpg", "Aerial of the home among dense woodland"),
    image("main", "07-photo-07.jpg", "Open living room with a fireplace and French doors"),
    image("main", "08-photo-08.jpg", "Front of the home with a winding drive and gardens"),
  ],
};
