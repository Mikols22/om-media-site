import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/365-ridge-ave-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/365-ridge-ave-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/365-ridge-ave-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "365-ridge-ave-newtown",
  title: "365 Ridge Ave, Newtown",
  description:
    "A brick colonial in Newtown with a pool and pavilion, a conservatory, a panelled library and a lower level with a bar and wine room.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-20",
      source: { system: "hdphotohub", siteId: 266442 },
    },
    {
      id: "s265106",
      date: "2021-05-12",
      source: { system: "hdphotohub", siteId: 265106 },
    },
  ],

  address: "365 Ridge Ave, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A large house on landscaped grounds, shot inside and from the air: a curving stair, a white kitchen with a long island, a glass-roofed conservatory, a wood-panelled library, and a finished lower level with a full bar and wine cellar. Outside, a pool with a pavilion.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "365 Ridge Ave, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "365 Ridge Ave, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "365 Ridge Ave, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "365 Ridge Ave, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "365 Ridge Ave, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "365 Ridge Ave, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "365 Ridge Ave, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "365 Ridge Ave, Newtown — photo 8"),
    image("s265106", "01-front.jpg", "The brick house and its gardens"),
    image("s265106", "02-aerial.jpg", "The house and pool from the air"),
    image("s265106", "03-pool.jpg", "The pool and pavilion"),
    image("s265106", "04-foyer.jpg", "The foyer and stair"),
    image("s265106", "05-family-room.jpg", "The family room and stone fireplace"),
    image("s265106", "06-kitchen.jpg", "The kitchen"),
    image("s265106", "07-sunroom.jpg", "The conservatory"),
    image("s265106", "08-library.jpg", "The panelled library"),
    image("s265106", "09-primary-bath.jpg", "The primary bath"),
    image("s265106", "10-bar.jpg", "The lower-level bar"),
  ],
};
