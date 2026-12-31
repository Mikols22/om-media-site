import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/511-candace-ln-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/511-candace-ln-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/511-candace-ln-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "511-candace-ln-villanova",
  title: "511 Candace Ln, Villanova",
  description:
    "Real estate photography of 511 Candace Ln, a yellow colonial with hardwood floors and gardens in Villanova, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-02",
      source: { system: "hdphotohub", siteId: 309235 },
    },
  ],

  address: "511 Candace Ln, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Villanova listing in July 2021. The photos show bright rooms with hardwood floors, a staircase foyer, a picture window onto the garden and a sunny yellow colonial on a green lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a fireplace and hardwood floors"),
    image("main", "02-photo-02.jpg", "Foyer with a staircase and hardwood floors"),
    image("main", "03-photo-03.jpg", "Room with built-in shelves and a ceiling fan"),
    image("main", "04-photo-04.jpg", "Room with built-in shelving and wallpaper accent"),
    image("main", "05-photo-05.jpg", "Yellow colonial behind a landscaped lawn"),
    image("main", "06-photo-06.jpg", "Picture window looking out to the garden"),
    image("main", "07-photo-07.jpg", "Yellow colonial framed by lush gardens"),
    image("main", "08-photo-08.jpg", "Yellow colonial on a broad lawn with trees"),
  ],
};
