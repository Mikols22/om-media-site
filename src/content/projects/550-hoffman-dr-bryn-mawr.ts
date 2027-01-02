import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/550-hoffman-dr-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/550-hoffman-dr-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/550-hoffman-dr-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "550-hoffman-dr-bryn-mawr",
  title: "550 Hoffman Dr, Bryn Mawr",
  description:
    "Real estate photography of 550 Hoffman Dr, a contemporary home on a wooded hillside with a sunroom, home gym and walls of windows in Bryn Mawr, PA, listed by Martin Millner. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-26",
      source: { system: "hdphotohub", siteId: 212841 },
    },
  ],

  address: "550 Hoffman Dr, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 550 Hoffman Dr for Martin Millner in February 2021.",
    "The photos show a wooded setting, living spaces with built-in shelving and sliding glass doors, a sunlit breakfast room and a home gym.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Contemporary home with a tiled roof set among trees"),
    image("main", "02-photo-02.jpg", "Carved wood door panel in a bright hallway"),
    image("main", "03-photo-03.jpg", "Living room with sculptural wood chairs and sliding glass doors"),
    image("main", "04-photo-04.jpg", "Room with black bookcases, a desk and large windows"),
    image("main", "05-photo-05.jpg", "Bedroom with a home office area and white shelving"),
    image("main", "06-photo-06.jpg", "Sunlit breakfast room with a wood table and tall windows"),
    image("main", "07-photo-07.jpg", "Home gym with framed artwork and a squat rack"),
    image("main", "08-photo-08.jpg", "Dining area with a table beside bright windows"),
  ],
};
