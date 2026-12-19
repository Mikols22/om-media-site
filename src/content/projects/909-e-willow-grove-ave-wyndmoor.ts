import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/909-e-willow-grove-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/909-e-willow-grove-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/909-e-willow-grove-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "909-e-willow-grove-ave-wyndmoor",
  title: "909 E Willow Grove Ave, Wyndmoor",
  description:
    "909 E Willow Grove Ave in Wyndmoor — listing photography for Nina Furia, May 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-20",
      source: { system: "hdphotohub", siteId: 586777 },
    },
  ],

  address: "909 E Willow Grove Ave, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Nina Furia's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "909 E Willow Grove Ave, Wyndmoor — photo 1"),
    image("main", "02-photo-02.jpg", "909 E Willow Grove Ave, Wyndmoor — photo 2"),
    image("main", "03-photo-03.jpg", "909 E Willow Grove Ave, Wyndmoor — photo 3"),
    image("main", "04-photo-04.jpg", "909 E Willow Grove Ave, Wyndmoor — photo 4"),
    image("main", "05-photo-05.jpg", "909 E Willow Grove Ave, Wyndmoor — photo 5"),
    image("main", "06-photo-06.jpg", "909 E Willow Grove Ave, Wyndmoor — photo 6"),
    image("main", "07-photo-07.jpg", "909 E Willow Grove Ave, Wyndmoor — photo 7"),
    image("main", "08-photo-08.jpg", "909 E Willow Grove Ave, Wyndmoor — photo 8"),
  ],
};
