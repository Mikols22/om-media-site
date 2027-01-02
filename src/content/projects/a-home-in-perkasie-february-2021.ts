import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-perkasie-february-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-perkasie-february-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-perkasie-february-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-perkasie-february-2021",
  title: "A Brick-Front Colonial with a Sunroom — Perkasie",
  description:
    "Photography of a brick-front colonial with a glass sunroom, two-storey foyer and spacious family room on a green lot in Perkasie, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-25",
      source: { system: "hdphotohub", siteId: 207771 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Perkasie home in February 2021.",
    "The photos show a brick-front facade, a glass sunroom, a bright family room beside a cherry-cabinet kitchen and a spa-style primary bath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of a brick-front colonial with a three-car garage"),
    image("main", "02-photo-02.jpg", "Glass sunroom on the side of the home"),
    image("main", "03-photo-03.jpg", "Two-storey foyer with a staircase and console table"),
    image("main", "04-photo-04.jpg", "Family room with leather sofas open to the kitchen"),
    image("main", "05-photo-05.jpg", "Kitchen detail with wood cabinets and blue cookware"),
    image("main", "06-photo-06.jpg", "Powder room with a pedestal sink and oval mirror"),
    image("main", "07-photo-07.jpg", "Primary bath with a soaking tub and glass shower"),
    image("main", "08-photo-08.jpg", "Spacious unfinished lower level with storage"),
  ],
};
