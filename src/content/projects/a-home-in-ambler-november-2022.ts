import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-ambler-november-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-ambler-november-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-ambler-november-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-ambler-november-2022",
  title: "A Glamorous Stone Colonial — Ambler",
  description:
    "Real estate photography of a stone colonial with a pool terrace, marble baths and a dressing room in Ambler, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-10",
      source: { system: "hdphotohub", siteId: 746784 },
    },
  ],

  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Ambler, PA home in November 2022.",
    "Highlights include a stone colonial with a pool terrace, a marble shower, a crystal chandelier and a pink-accented dressing room with a black-and-white floor.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a white sofa and large floral artwork"),
    image("main", "02-photo-02.jpg", "Pool terrace in front of the stone colonial"),
    image("main", "03-photo-03.jpg", "Lawn and mature trees around the home"),
    image("main", "04-photo-04.jpg", "Marble shower with a black hex tile floor"),
    image("main", "05-photo-05.jpg", "Room with a crystal chandelier and dark-blue cabinetry"),
    image("main", "06-photo-06.jpg", "Dressing room with a pink chair and black-and-white floor"),
    image("main", "07-photo-07.jpg", "Glass and metal pendant chandelier"),
    image("main", "08-photo-08.jpg", "White built-in cabinetry and dark wood floor"),
  ],
};
