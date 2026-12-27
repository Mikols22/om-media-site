import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-point-pleasant-october-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-point-pleasant-october-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-point-pleasant-october-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-point-pleasant-october-2022",
  title: "A Bright Lagoon-Front Home — Point Pleasant",
  description:
    "Real estate photography of a modern coastal home on a lagoon with a white kitchen and aerial views of the waterways in Point Pleasant, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-07",
      source: { system: "hdphotohub", siteId: 755229 },
    },
  ],

  locality: "Point Pleasant, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Point Pleasant, NJ home in October 2022.",
    "The photos show a shingled exterior, a white kitchen with wood accents, a bright living room, a spa-like bath and aerial views over the lagoons and bay.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Shingled coastal home with a front porch"),
    image("main", "02-photo-02.jpg", "White kitchen counter with stools"),
    image("main", "03-photo-03.jpg", "White kitchen with wood cabinets and pendant lights"),
    image("main", "04-photo-04.jpg", "Kitchen with a white refrigerator and deck view"),
    image("main", "05-photo-05.jpg", "Living room with a sofa, TV and windows"),
    image("main", "06-photo-06.jpg", "Bathroom with a woven pendant and freestanding tub"),
    image("main", "07-photo-07.jpg", "Aerial view of the lagoon and docks"),
    image("main", "08-photo-08.jpg", "Wide aerial view over the waterways and bay"),
  ],
};
