import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lower-gwynedd-township-july-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lower-gwynedd-township-july-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lower-gwynedd-township-july-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lower-gwynedd-township-july-2021",
  title: "A Storybook Stone Home With Gardens — Lower Gwynedd",
  description:
    "Real estate photography of a storybook stone home with a coffered great room, wood kitchen and lush gardens in Lower Gwynedd Township, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-05",
      source: { system: "hdphotohub", siteId: 304793 },
    },
  ],

  locality: "Lower Gwynedd Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lower Gwynedd home in July 2021. The photos show a stone home among trees, a great room with a coffered ceiling and fireplace, a warm kitchen, a sunny breakfast room and flower-filled gardens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the stone home among mature trees"),
    image("main", "02-photo-02.jpg", "Great room with a coffered ceiling, fireplace and grand piano"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinetry and an island"),
    image("main", "04-photo-04.jpg", "Breakfast room with built-in banquette and French doors"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub and tile floor"),
    image("main", "06-photo-06.jpg", "Bathroom with a vanity and wood door"),
    image("main", "07-photo-07.jpg", "Garden with a pond and lush plantings"),
    image("main", "08-photo-08.jpg", "Stone home with black-eyed Susans in the foreground"),
  ],
};
