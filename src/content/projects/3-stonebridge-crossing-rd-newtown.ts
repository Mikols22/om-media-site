import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3-stonebridge-crossing-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3-stonebridge-crossing-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3-stonebridge-crossing-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3-stonebridge-crossing-rd-newtown",
  title: "3 Stonebridge Crossing Rd, Newtown",
  description:
    "Real estate photography of 3 Stonebridge Crossing Rd, a luxury home with a two-story foyer, panelled study and spa-style primary bath in Newtown, PA, listed by Jay Spaziano.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-16",
      source: { system: "hdphotohub", siteId: 245333 },
    },
  ],

  address: "3 Stonebridge Crossing Rd, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3 Stonebridge Crossing Rd in Newtown in April 2021.",
    "A wrought-iron front door and curved staircase, a wood-panelled study, a linear fireplace and a primary bath with a soaking tub stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story foyer with a wrought-iron door and curved staircase"),
    image("main", "02-photo-02.jpg", "Wood-panelled study with large windows"),
    image("main", "03-photo-03.jpg", "Living room with a linear fireplace"),
    image("main", "04-photo-04.jpg", "Kitchen with dark cabinetry"),
    image("main", "05-photo-05.jpg", "Bathroom with a glass shower"),
    image("main", "06-photo-06.jpg", "Soaking tub beneath a window"),
    image("main", "07-photo-07.jpg", "Bathroom with a glass shower and tub"),
    image("main", "08-photo-08.jpg", "Primary bath with a chandelier and double vanity"),
  ],
};
