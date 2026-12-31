import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/28-sagewood-dr-malvern";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/28-sagewood-dr-malvern/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/28-sagewood-dr-malvern.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "28-sagewood-dr-malvern",
  title: "28 Sagewood Dr, Malvern",
  description:
    "Real estate photography of 28 Sagewood Dr, a home with a two-storey living room, stone fireplace and community tennis and fitness amenities in Malvern, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-13",
      source: { system: "hdphotohub", siteId: 343338 },
    },
  ],

  address: "28 Sagewood Dr, Malvern, PA",
  locality: "Malvern, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Malvern listing in August 2021. The photos show a soaring two-storey living room with hardwood floors, a stone fireplace, a blue-walled bath with a soaking tub and the community's tennis court and fitness centre.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Community tennis court bordered by trees"),
    image("main", "02-photo-02.jpg", "Front entry with a dark door opening onto hardwood floors"),
    image("main", "03-photo-03.jpg", "Two-storey living room with hardwood floors and tall windows"),
    image("main", "04-photo-04.jpg", "Bedroom with blue walls and grey carpet"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and double closet"),
    image("main", "06-photo-06.jpg", "Bathroom with blue walls, a soaking tub and double vanity"),
    image("main", "07-photo-07.jpg", "Living room with a stone fireplace and vaulted ceiling"),
    image("main", "08-photo-08.jpg", "Community fitness centre with weights and benches"),
  ],
};
