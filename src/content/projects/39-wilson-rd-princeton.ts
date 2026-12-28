import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/39-wilson-rd-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/39-wilson-rd-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/39-wilson-rd-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "39-wilson-rd-princeton",
  title: "39 Wilson Rd, Princeton",
  description:
    "Real estate photography of 39 Wilson Rd, a white colonial with a wooded backyard in Princeton, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-23",
      source: { system: "hdphotohub", siteId: 629144 },
    },
  ],

  address: "39 Wilson Rd, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 39 Wilson Rd in June 2022.",
    "The photos show a white colonial with a brick walk, bright rooms with gleaming hardwood floors, soft blue walls and a lush wooded backyard with a stepping-stone path.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a brick walk"),
    image("main", "02-photo-02.jpg", "Bright room with hardwood floors and a doorway to the kitchen"),
    image("main", "03-photo-03.jpg", "Room with a table and hardwood floors"),
    image("main", "04-photo-04.jpg", "Backyard lawn bordered by woods"),
    image("main", "05-photo-05.jpg", "Green lawn and trees behind the home"),
    image("main", "06-photo-06.jpg", "Room with blue walls and a wall-mounted air unit"),
    image("main", "07-photo-07.jpg", "Empty room with blue walls and hardwood floors"),
    image("main", "08-photo-08.jpg", "Stepping-stone path through the woods"),
  ],
};
