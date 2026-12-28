import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/153-watercrest-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/153-watercrest-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/153-watercrest-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "153-watercrest-dr-doylestown",
  title: "153 Watercrest Dr, Doylestown",
  description:
    "Real estate photography of 153 Watercrest Dr, a home with landscaped gardens and a gourmet kitchen in Doylestown, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-13",
      source: { system: "hdphotohub", siteId: 641111 },
    },
  ],

  address: "153 Watercrest Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 153 Watercrest Dr in July 2022.",
    "The photos show a home framed by mature trees, a garden patio, a finished game room, an open great room and a kitchen with a mosaic tile backsplash and professional range.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home behind mature trees and a front lawn"),
    image("main", "02-photo-02.jpg", "Landscaped garden patio with an umbrella"),
    image("main", "03-photo-03.jpg", "Game room with an air hockey table"),
    image("main", "04-photo-04.jpg", "Bedroom with teal walls and a sitting area"),
    image("main", "05-photo-05.jpg", "Great room with a fireplace and hardwood floors"),
    image("main", "06-photo-06.jpg", "Mosaic tile backsplash above a gas cooktop"),
    image("main", "07-photo-07.jpg", "Professional range and double wall ovens"),
  ],
};
