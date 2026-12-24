import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3623-station-ave-center-valley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3623-station-ave-center-valley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3623-station-ave-center-valley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3623-station-ave-center-valley",
  title: "3623 Station Ave, Center Valley",
  description:
    "Real estate photography of 3623 Station Ave, a classic brick home with bright, freshly painted rooms in Center Valley, PA, listed by Katie Werner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-28",
      source: { system: "hdphotohub", siteId: 1152382 },
    },
  ],

  address: "3623 Station Ave, Center Valley, PA",
  locality: "Center Valley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3623 Station Ave in September 2023.",
    "The photos show a tall red-brick home, airy rooms with soft blue walls and hardwood floors, a room with a dark accent wall and the street corner at Station Avenue.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick home with a white side addition"),
    image("main", "02-photo-02.jpg", "Room with blue walls, a ceiling fan and an arched doorway"),
    image("main", "03-photo-03.jpg", "Hallway with white doors"),
    image("main", "04-photo-04.jpg", "Hallway with a white panelled door"),
    image("main", "05-photo-05.jpg", "Room with pale blue walls and hardwood floors"),
    image("main", "06-photo-06.jpg", "Room with a navy accent wall and white windows"),
    image("main", "07-photo-07.jpg", "Rear of the brick home with a white-sided addition"),
    image("main", "08-photo-08.jpg", "Station Avenue street sign at the corner near the home"),
  ],
};
