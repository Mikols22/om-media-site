import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/231-ballytore-court-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/231-ballytore-court-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/231-ballytore-court-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "231-ballytore-court-yardley",
  title: "231 Ballytore Court, Yardley",
  description:
    "Real estate photography of 231 Ballytore Court, a contemporary home with a rear deck overlooking open lawn and a comfortable living room in Yardley, PA, listed by Beth Danese. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-14",
      source: { system: "hdphotohub", siteId: 197179 },
    },
  ],

  address: "231 Ballytore Court, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 231 Ballytore Court for Beth Danese in January 2021.",
    "The photos show the home's contemporary exterior among mature trees, a deck facing the green lawn and a cosy living room with a piano.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Contemporary home set among mature trees"),
    image("main", "02-photo-02.jpg", "Front of the home with evergreen plantings"),
    image("main", "03-photo-03.jpg", "Side view of the home with a tall chimney"),
    image("main", "04-photo-04.jpg", "Covered entry with a bench"),
    image("main", "05-photo-05.jpg", "Rear deck with chairs overlooking a green lawn"),
    image("main", "06-photo-06.jpg", "Room with sliding doors and a ceiling fan"),
    image("main", "07-photo-07.jpg", "Living room with a piano and upholstered seating"),
    image("main", "08-photo-08.jpg", "Bathroom with a white vanity and vanity lighting"),
  ],
};
