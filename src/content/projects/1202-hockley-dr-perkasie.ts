import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1202-hockley-dr-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1202-hockley-dr-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1202-hockley-dr-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1202-hockley-dr-perkasie",
  title: "1202 Hockley Dr, Perkasie",
  description:
    "Real estate photography of 1202 Hockley Dr, a brick colonial with a white kitchen and a playground in the community in Perkasie, PA, listed by Laurie Dau and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-30",
      source: { system: "hdphotohub", siteId: 2090964 },
    },
  ],

  address: "1202 Hockley Dr, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Dau",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1202 Hockley Dr in Perkasie in March 2025.",
    "The photos show the brick colonial and two-car garage, a living room with a staircase, a bright white kitchen with an island, white baths, an unfinished lower level and a covered pavilion beside a playground.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with a two-car garage and front lawn"),
    image("main", "02-photo-02.jpg", "Living room with a sofa, staircase and chandelier"),
    image("main", "03-photo-03.jpg", "White kitchen with an island and pendant lights"),
    image("main", "04-photo-04.jpg", "Bathroom with a white vanity and window"),
    image("main", "05-photo-05.jpg", "Bathroom with a double vanity and wood floors"),
    image("main", "06-photo-06.jpg", "White kitchen cabinets with a range hood and tile backsplash"),
    image("main", "07-photo-07.jpg", "Unfinished lower level with storage"),
    image("main", "08-photo-08.jpg", "Covered pavilion with picnic tables beside a playground"),
  ],
};
