import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/560-e-evergreen-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/560-e-evergreen-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/560-e-evergreen-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "560-e-evergreen-wyndmoor",
  title: "560 E Evergreen, Wyndmoor",
  description:
    "Real estate photography of 560 E Evergreen, a classic colonial with a fireplace living room and private patio in Wyndmoor, PA, listed by Nina Furia.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-11",
      source: { system: "hdphotohub", siteId: 264316 },
    },
  ],

  address: "560 E Evergreen, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 560 E Evergreen in Wyndmoor in May 2021.",
    "A welcoming front porch with planters, a living room with a white fireplace, a sunny window-lined sitting room and a shaded patio stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with shutters behind landscaped beds"),
    image("main", "02-photo-02.jpg", "Front porch with white columns and potted plants"),
    image("main", "03-photo-03.jpg", "Bedroom with a ceiling fan and hardwood floors"),
    image("main", "04-photo-04.jpg", "Living room with a white fireplace and light sofas"),
    image("main", "05-photo-05.jpg", "Powder room with blue patterned wallpaper"),
    image("main", "06-photo-06.jpg", "Sitting room lined with windows and a ceiling fan"),
    image("main", "07-photo-07.jpg", "Rear lawn with mature trees and the home beyond"),
    image("main", "08-photo-08.jpg", "Patio dining set beside the garage"),
  ],
};
