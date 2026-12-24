import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/289-union-st-unit-2-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/289-union-st-unit-2-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/289-union-st-unit-2-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "289-union-st-unit-2-doylestown",
  title: "289 Union St unit 2, Doylestown",
  description:
    "Real estate photography of 289 Union St unit 2, a freshly painted townhome with a green backyard in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-24",
      source: { system: "hdphotohub", siteId: 1184150 },
    },
  ],

  address: "289 Union St unit 2, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 289 Union St unit 2 in October 2023.",
    "The photos show a grey-sided home on a leafy street, a private lawn and patio, a bright bathroom, an unfinished lower level ready to customize and clean white rooms with hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a grey-sided townhome with a walkway and trees"),
    image("main", "02-photo-02.jpg", "Driveway and side lawn of the home"),
    image("main", "03-photo-03.jpg", "Backyard lawn with a concrete patio"),
    image("main", "04-photo-04.jpg", "Unfinished lower level with exposed ceiling joists"),
    image("main", "05-photo-05.jpg", "Bathroom with a white tub, grab bar and vanity"),
    image("main", "06-photo-06.jpg", "Empty room with fresh white walls and grey flooring"),
    image("main", "07-photo-07.jpg", "Bright bedroom with hardwood floors and a ceiling light"),
    image("main", "08-photo-08.jpg", "Hallway with white doors and hardwood floors"),
  ],
};
