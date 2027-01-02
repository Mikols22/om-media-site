import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-horsham-january-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-horsham-january-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-horsham-january-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-horsham-january-2021",
  title: "A Bright Two-Storey Home — Horsham",
  description:
    "Photography of a two-storey home with light hardwood floors, sunny bedrooms and a white kitchen in Horsham, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-11",
      source: { system: "hdphotohub", siteId: 195536 },
    },
  ],

  locality: "Horsham, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Horsham home in January 2021.",
    "The photos show bright, open rooms with light hardwood floors and ceiling fans, a cheerful yellow bath and a white kitchen with a tiled backsplash.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey home with a long driveway"),
    image("main", "02-photo-02.jpg", "Bedroom with light hardwood floors and a ceiling fan"),
    image("main", "03-photo-03.jpg", "Bathroom with yellow walls and a white vanity"),
    image("main", "04-photo-04.jpg", "White kitchen with a tiled backsplash and yellow walls"),
    image("main", "05-photo-05.jpg", "Backyard with a tall evergreen and fence"),
    image("main", "06-photo-06.jpg", "Side entry with white siding"),
    image("main", "07-photo-07.jpg", "Bedroom with double closets and hardwood floors"),
    image("main", "08-photo-08.jpg", "Bedroom with a ceiling fan and window"),
  ],
};
