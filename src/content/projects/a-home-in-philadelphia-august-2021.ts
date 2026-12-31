import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-august-2021",
  title: "A Gracious Colonial With a Long Porch — Philadelphia",
  description:
    "Real estate photography of a white colonial with a long covered porch, hardwood floors and fireplaces on wooded grounds in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-02",
      source: { system: "hdphotohub", siteId: 336972 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in August 2021. The photos show a curving drive to a white colonial, a wood kitchen with dark counters, fireplace rooms with built-ins and a long porch overlooking the lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial at the end of a curving drive among trees"),
    image("main", "02-photo-02.jpg", "Entry hall with hardwood floors and a pendant light"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinetry, dark countertops and pendant lights"),
    image("main", "04-photo-04.jpg", "Room with a fireplace and built-in shelving"),
    image("main", "05-photo-05.jpg", "Bright room with a fireplace and hardwood floors"),
    image("main", "06-photo-06.jpg", "Bedroom with white walls and carpet"),
    image("main", "07-photo-07.jpg", "Long covered porch with patio dining"),
    image("main", "08-photo-08.jpg", "Aerial view of the home and pool surrounded by trees"),
  ],
};
