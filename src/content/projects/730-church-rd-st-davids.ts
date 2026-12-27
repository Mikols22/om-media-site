import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/730-church-rd-st-davids";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/730-church-rd-st-davids/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/730-church-rd-st-davids.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "730-church-rd-st-davids",
  title: "730 Church Rd, St Davids",
  description:
    "Real estate photography of 730 Church Rd, a white home with arched windows, fireplaces and a patio in St Davids, PA, listed by Ali Ogelsby and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-08",
      source: { system: "hdphotohub", siteId: 745866 },
    },
  ],

  address: "730 Church Rd, St Davids, PA",
  locality: "St Davids, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 730 Church Rd in September 2022.",
    "The photos show a bedroom with built-in shelves and an arched window, a living room with a fireplace, a green powder room, a stone-fireplace family room and a patio with a pergola.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bedroom with an arched window and built-in shelves"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and blue chair"),
    image("main", "03-photo-03.jpg", "Powder room with green walls and dark counter"),
    image("main", "04-photo-04.jpg", "Family room with a stone fireplace and arched window"),
    image("main", "05-photo-05.jpg", "Family room seen from the stair railing"),
    image("main", "06-photo-06.jpg", "Attic room with a dining table and sitting area"),
    image("main", "07-photo-07.jpg", "Patio with an umbrella and pergola"),
    image("main", "08-photo-08.jpg", "White home with a gravel drive"),
  ],
};
