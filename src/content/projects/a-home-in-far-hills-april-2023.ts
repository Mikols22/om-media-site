import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-far-hills-april-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-far-hills-april-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-far-hills-april-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-far-hills-april-2023",
  title: "A Wooded Colonial Retreat — Far Hills",
  description:
    "Real estate photography of a colonial home set among mature woods in Far Hills, NJ, with hardwood floors, a fireplace and a jetted tub, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-27",
      source: { system: "hdphotohub", siteId: 943587 },
    },
  ],

  locality: "Far Hills, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Far Hills home in April 2023.",
    "The photos show a curving drive through the trees, sunlit hardwood living spaces, a navy family room, a bedroom with a fireplace and an aerial view over the wooded grounds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home at the end of a curving driveway among trees"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors and a patterned armchair"),
    image("main", "03-photo-03.jpg", "Family room with navy walls, a wood ceiling detail and sofas"),
    image("main", "04-photo-04.jpg", "Bedroom with a canopy bed and a fireplace"),
    image("main", "05-photo-05.jpg", "Bedroom with grey walls, a white bed and a window"),
    image("main", "06-photo-06.jpg", "Rear of the home with a deck above a stone wall"),
    image("main", "07-photo-07.jpg", "Aerial view of the home surrounded by spring woodland"),
    image("main", "08-photo-08.jpg", "Jetted tub with a dark granite surround beneath three windows"),
  ],
};
