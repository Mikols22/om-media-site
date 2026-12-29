import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-newtown-february-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-newtown-february-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-newtown-february-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-newtown-february-2022",
  title: "A Stone-and-Brick Townhome — Newtown",
  description:
    "Photography of a stone-and-brick townhome with a black front door, a stone-backsplash kitchen and an arched balcony in Newtown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-17",
      source: { system: "hdphotohub", siteId: 474231 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Newtown townhome in February 2022.",
    "The photos show a stone entry with a lantern, a kitchen with a stone backsplash and stainless hood, an open living room with wood floors and an arched balcony overlooking the street.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of brick and stone townhomes with garages"),
    image("main", "02-photo-02.jpg", "Black front door with a stone surround and lantern"),
    image("main", "03-photo-03.jpg", "Kitchen with a stone backsplash and stainless hood"),
    image("main", "04-photo-04.jpg", "Open living room with wood floors and a large television"),
    image("main", "05-photo-05.jpg", "Bathroom with a glass shower and white vanity"),
    image("main", "06-photo-06.jpg", "Arched balcony doorway looking out to the townhomes across the street"),
    image("main", "07-photo-07.jpg", "Powder room with a dark vanity and wall decor"),
    image("main", "08-photo-08.jpg", "Rear of the townhomes with decks"),
  ],
};
