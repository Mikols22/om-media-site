import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3832-william-daves-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3832-william-daves-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3832-william-daves-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3832-william-daves-rd-doylestown",
  title: "3832 William Daves Rd, Doylestown",
  description:
    "Real estate photography of 3832 William Daves Rd, a brick-front townhome with a bay-window sitting room, finished lower level and backyard patio in Doylestown, PA, listed by Robyn O'Hara. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-09",
      source: { system: "hdphotohub", siteId: 503681 },
    },
  ],

  address: "3832 William Daves Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3832 William Daves Rd in March 2022.",
    "The photos show a sunny bay-window living room, a bedroom with a tray ceiling, a kids' room with a bunk bed, a laundry room and a patio set up for outdoor dining.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front townhome with a front stoop"),
    image("main", "02-photo-02.jpg", "Living room with a bay window, plant and cushioned bench"),
    image("main", "03-photo-03.jpg", "Powder room with a pedestal sink and oval mirror"),
    image("main", "04-photo-04.jpg", "Lower-level playroom with toys on the carpet"),
    image("main", "05-photo-05.jpg", "Bedroom with a tray ceiling and wood dresser"),
    image("main", "06-photo-06.jpg", "Kids' room with a loft bed and shuttered windows"),
    image("main", "07-photo-07.jpg", "Laundry room with sage walls and front-loading machines"),
    image("main", "08-photo-08.jpg", "Rear patio with blue chairs and a grill"),
  ],
};
