import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-blue-bell-april-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-blue-bell-april-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-blue-bell-april-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-blue-bell-april-2022",
  title: "A Stately Stone Manor — Blue Bell",
  description:
    "Photography of a stately stone and siding manor home with a gracious entry, home gym and expansive wooded grounds in Blue Bell, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-28",
      source: { system: "hdphotohub", siteId: 558463 },
    },
  ],

  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Blue Bell manor in April 2022.",
    "The photos capture blooming spring landscaping, a stone-columned front entry, a lower-level gym and wide lawns ringed by mature trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone mailbox post at the end of a long lawn with the manor beyond"),
    image("main", "02-photo-02.jpg", "Stone manor home framed by blooming red trees"),
    image("main", "03-photo-03.jpg", "Front entry with a wooden door, stone columns and lantern"),
    image("main", "04-photo-04.jpg", "Lower-level home gym with a treadmill and coffered ceiling"),
    image("main", "05-photo-05.jpg", "Expansive green lawn with spring trees"),
    image("main", "06-photo-06.jpg", "Side of the home with a two-car garage and paved drive"),
    image("main", "07-photo-07.jpg", "Rear view of the home across a wide lawn"),
    image("main", "08-photo-08.jpg", "Open wooded grounds behind the house"),
  ],
};
