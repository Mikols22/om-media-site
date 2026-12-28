import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2001-hamilton-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2001-hamilton-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2001-hamilton-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2001-hamilton-st-philadelphia",
  title: "2001 Hamilton St, Philadelphia",
  description:
    "Real estate photography of a residence at 2001 Hamilton St, a high-rise with an outdoor pool near the Art Museum in Philadelphia, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-12",
      source: { system: "hdphotohub", siteId: 629956 },
    },
  ],

  address: "2001 Hamilton St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2001 Hamilton St in July 2022.",
    "The photos show a renovated white kitchen, an airy living room, a glass-walled shower, a teal sofa beside floor-to-ceiling windows and the building's outdoor pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "The residential tower and neighbouring buildings"),
    image("main", "02-photo-02.jpg", "White kitchen with marble-look counters"),
    image("main", "03-photo-03.jpg", "Living room with white sofas and hardwood floors"),
    image("main", "04-photo-04.jpg", "Glass shower with dark tile and white vanity"),
    image("main", "05-photo-05.jpg", "Living area with a teal sofa and floor-to-ceiling windows"),
    image("main", "06-photo-06.jpg", "Hallway with white closet doors"),
    image("main", "07-photo-07.jpg", "Bedroom with patterned bedding and wood dresser"),
    image("main", "08-photo-08.jpg", "Outdoor pool with lounge chairs"),
  ],
};
