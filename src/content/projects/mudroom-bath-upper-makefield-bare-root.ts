import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/mudroom-bath-upper-makefield-bare-root";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/mudroom-bath-upper-makefield-bare-root/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/mudroom-bath-upper-makefield-bare-root.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "mudroom-bath-upper-makefield-bare-root",
  title: "A Mudroom and Bath — Upper Makefield",
  description:
    "Interior design photography of a mudroom, kitchen, timber-beamed living room and bath in Upper Makefield, PA, designed by Nancy Gracia of Bare Root Designs and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-26",
      source: { system: "hdphotohub", siteId: 355745 },
    },
  ],

  locality: "Upper Makefield, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Designs",
    },
  ],

  intro: [
    "OM Media photographed this Upper Makefield project for Bare Root Designs in August 2021. The photos show white mudroom cubbies, a dark-cabinet kitchen with a white waterfall island, a stone-and-timber living room and a bath with a wood vanity and dark tiled shower.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Mudroom with white built-in cubbies, hooks and a bench"),
    image("main", "02-photo-02.jpg", "Living room with a stone fireplace wall and rustic timber beams"),
    image("main", "03-photo-03.jpg", "Kitchen with dark cabinetry and a white quartz waterfall island"),
    image("main", "04-photo-04.jpg", "Bath vanity in warm wood with a framed mirror and stone accent wall"),
    image("main", "05-photo-05.jpg", "Wood vanity with a white countertop and grey stone backsplash"),
    image("main", "06-photo-06.jpg", "Walk-in shower clad in dark tile with a glass panel"),
    image("main", "07-photo-07.jpg", "Detail of a black vintage fixture against a cedar plank wall"),
    image("main", "08-photo-08.jpg", "Marble countertop styled with wood cutting boards and green jars"),
  ],
};
