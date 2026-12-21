import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/52-woodside-rd-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/52-woodside-rd-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/52-woodside-rd-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "52-woodside-rd-perkasie",
  title: "52 Woodside Rd, Perkasie",
  description:
    "Real estate photography of 52 Woodside Rd, a brick home with a three-car garage in a wooded setting in Perkasie, PA, listed by Jay Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-12",
      source: { system: "hdphotohub", siteId: 2214517 },
    },
  ],

  address: "52 Woodside Rd, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 52 Woodside Rd in Perkasie in May 2025.",
    "The photos show the brick home and three-car garage framed by mature trees and a sunlit lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick home with a three-car garage and paved courtyard"),
    image("main", "02-photo-02.jpg", "Front view of the brick home beneath tall trees"),
    image("main", "03-photo-03.jpg", "Brick home seen through trees from the lawn"),
    image("main", "04-photo-04.jpg", "Brick façade and garages with landscaped beds"),
    image("main", "05-photo-05.jpg", "Brick home and garage framed by leafy branches"),
  ],
};
