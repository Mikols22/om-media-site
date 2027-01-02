import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2025-panama-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2025-panama-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2025-panama-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2025-panama-st-philadelphia",
  title: "2025 Panama St, Philadelphia",
  description:
    "Real estate photography of 2025 Panama St, a renovated rowhome with a stainless-steel kitchen, fireplace and sunlit hardwood rooms in Philadelphia, PA, listed by Valerie Patterson. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-29",
      source: { system: "hdphotohub", siteId: 200730 },
    },
  ],

  address: "2025 Panama St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2025 Panama St for Valerie Patterson in January 2021.",
    "The photos show a white kitchen with stainless counters, a fireplace framed by Japanese-style screens and bright rooms with warm hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Hallway with a blue wall and view into a room with a fireplace"),
    image("main", "02-photo-02.jpg", "White kitchen with stainless appliances and counters"),
    image("main", "03-photo-03.jpg", "Kitchen with stainless worktables and white cabinets"),
    image("main", "04-photo-04.jpg", "Bathroom with a modern sink and mirror"),
    image("main", "05-photo-05.jpg", "Room with a fireplace, shoji-style screens and hardwood floors"),
    image("main", "06-photo-06.jpg", "Bright room with tall windows and hardwood floors"),
    image("main", "07-photo-07.jpg", "Empty bedroom with hardwood floors and a ceiling light"),
    image("main", "08-photo-08.jpg", "Bathroom with a trough sink and tile floor"),
  ],
};
