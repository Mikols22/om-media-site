import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8750-montgomery-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8750-montgomery-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8750-montgomery-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8750-montgomery-ave-wyndmoor",
  title: "8750 Montgomery Ave, Wyndmoor",
  description:
    "8750 Montgomery Ave in Wyndmoor — listing photography for Team Whetzel, December 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-07",
      source: { system: "hdphotohub", siteId: 434554 },
    },
    {
      id: "s264427",
      label: "May 2021",
      date: "2021-05-11",
      source: { system: "hdphotohub", siteId: 264427 },
    },
  ],

  address: "8750 Montgomery Ave, Wyndmoor, PA",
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
    "Photographed for Team Whetzel's listing in December 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "8750 Montgomery Ave, Wyndmoor — photo 1"),
    image("main", "02-photo-02.jpg", "8750 Montgomery Ave, Wyndmoor — photo 2"),
    image("main", "03-photo-03.jpg", "8750 Montgomery Ave, Wyndmoor — photo 3"),
    image("main", "04-photo-04.jpg", "8750 Montgomery Ave, Wyndmoor — photo 4"),
    image("main", "05-photo-05.jpg", "8750 Montgomery Ave, Wyndmoor — photo 5"),
    image("main", "06-photo-06.jpg", "8750 Montgomery Ave, Wyndmoor — photo 6"),
    image("main", "07-photo-07.jpg", "8750 Montgomery Ave, Wyndmoor — photo 7"),
    image("main", "08-photo-08.jpg", "8750 Montgomery Ave, Wyndmoor — photo 8"),
    image("s264427", "01-photo-01.jpg", "8750 Montgomery Ave, Wyndmoor — photo 1"),
    image("s264427", "02-photo-02.jpg", "8750 Montgomery Ave, Wyndmoor — photo 2"),
    image("s264427", "03-photo-03.jpg", "8750 Montgomery Ave, Wyndmoor — photo 3"),
    image("s264427", "04-photo-04.jpg", "8750 Montgomery Ave, Wyndmoor — photo 4"),
    image("s264427", "05-photo-05.jpg", "8750 Montgomery Ave, Wyndmoor — photo 5"),
    image("s264427", "06-photo-06.jpg", "8750 Montgomery Ave, Wyndmoor — photo 6"),
    image("s264427", "07-photo-07.jpg", "8750 Montgomery Ave, Wyndmoor — photo 7"),
    image("s264427", "08-photo-08.jpg", "8750 Montgomery Ave, Wyndmoor — photo 8"),
  ],
};
