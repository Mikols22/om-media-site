import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7713-new-st-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7713-new-st-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7713-new-st-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7713-new-st-wyndmoor",
  title: "7713 New St, Wyndmoor",
  description:
    "Real estate photography of 7713 New St, a brick home with a landscaped yard and patio in Wyndmoor, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-03",
      source: { system: "hdphotohub", siteId: 950082 },
    },
  ],

  address: "7713 New St, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7713 New St in May 2023.",
    "The listing shows a brick facade with a manicured lawn, warm wood floors, a stainless-steel kitchen, a cozy family room and a bold red powder room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick home with a front lawn on a tree-lined street in Wyndmoor"),
    image("main", "02-photo-02.jpg", "Brick facade with a garage, flag and blooming front garden"),
    image("main", "03-photo-03.jpg", "Living room with hardwood floors, a sofa and large windows"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets, stainless-steel appliances and a breakfast table"),
    image("main", "05-photo-05.jpg", "Bedroom with a large bed, pillows and a window with a valance"),
    image("main", "06-photo-06.jpg", "Family room with leather sofas and a patterned rug"),
    image("main", "07-photo-07.jpg", "Red powder room with a vessel sink and gilded mirror"),
    image("main", "08-photo-08.jpg", "Back yard with a lawn, patio and outdoor seating"),
  ],
};
