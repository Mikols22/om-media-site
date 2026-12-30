import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/30-rosemilt-pl-morristown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/30-rosemilt-pl-morristown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/30-rosemilt-pl-morristown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "30-rosemilt-pl-morristown",
  title: "30 Rosemilt Pl, Morristown",
  description:
    "Real estate photography of 30 Rosemilt Pl, a white colonial with a coffered-ceiling family room and a stone patio in Morristown, NJ, listed by Kathleen Boyd and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-21",
      source: { system: "hdphotohub", siteId: 403033 },
    },
  ],

  address: "30 Rosemilt Pl, Morristown, NJ",
  locality: "Morristown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kathleen Boyd",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 30 Rosemilt Pl for Kathleen Boyd in October 2021. The listing shows a white colonial on a leafy lot, a white kitchen with a long island and brass pendants, a coffered-ceiling family room with a fireplace and a stone patio with a fire pit.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a driveway among trees"),
    image("main", "02-photo-02.jpg", "Stone patio with seating around a fire pit"),
    image("main", "03-photo-03.jpg", "Dining room with a long table and wainscoting"),
    image("main", "04-photo-04.jpg", "White kitchen with a long island and brass pendants"),
    image("main", "05-photo-05.jpg", "Family room with a coffered ceiling and fireplace"),
    image("main", "06-photo-06.jpg", "Laundry room with patterned wallpaper"),
    image("main", "07-photo-07.jpg", "Walk-in closet with hanging clothes"),
    image("main", "08-photo-08.jpg", "Bathroom with a white double vanity"),
  ],
};
