import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-september-2022-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-september-2022-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-september-2022-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-september-2022-3",
  title: "A Cheerful Family Home — New Hope",
  description:
    "Real estate photography of a family home with a wood kitchen and bright rooms in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-23",
      source: { system: "hdphotohub", siteId: 745933 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope, PA home in September 2022.",
    "The photos show a home on a leafy street, a wood kitchen, a blue-tiled bath, an upstairs landing with an arched window and a sky-blue bonus room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home on a leafy street with a lawn"),
    image("main", "02-photo-02.jpg", "Bathroom with a wood vanity and framed art"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "04-photo-04.jpg", "Bathroom with deep-blue tile"),
    image("main", "05-photo-05.jpg", "Bedroom with blue carpet and windows"),
    image("main", "06-photo-06.jpg", "Upstairs landing with an arched window"),
    image("main", "07-photo-07.jpg", "Sky-blue room with a window"),
    image("main", "08-photo-08.jpg", "Side lawn and the home under blue sky"),
  ],
};
