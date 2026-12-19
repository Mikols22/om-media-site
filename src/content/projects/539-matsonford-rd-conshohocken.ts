import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/539-matsonford-rd-conshohocken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/539-matsonford-rd-conshohocken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/539-matsonford-rd-conshohocken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "539-matsonford-rd-conshohocken",
  title: "539 Matsonford Rd, Conshohocken",
  description:
    "539 Matsonford Rd in Conshohocken — listing photography for Ali Ogelsby, August 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-11",
      source: { system: "hdphotohub", siteId: 743529 },
    },
  ],

  address: "539 Matsonford Rd, Conshohocken, PA",
  locality: "Conshohocken, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Ogelsby's listing in August 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "539 Matsonford Rd, Conshohocken — photo 1"),
    image("main", "02-photo-02.jpg", "539 Matsonford Rd, Conshohocken — photo 2"),
    image("main", "03-photo-03.jpg", "539 Matsonford Rd, Conshohocken — photo 3"),
    image("main", "04-photo-04.jpg", "539 Matsonford Rd, Conshohocken — photo 4"),
    image("main", "05-photo-05.jpg", "539 Matsonford Rd, Conshohocken — photo 5"),
    image("main", "06-photo-06.jpg", "539 Matsonford Rd, Conshohocken — photo 6"),
    image("main", "07-photo-07.jpg", "539 Matsonford Rd, Conshohocken — photo 7"),
    image("main", "08-photo-08.jpg", "539 Matsonford Rd, Conshohocken — photo 8"),
  ],
};
