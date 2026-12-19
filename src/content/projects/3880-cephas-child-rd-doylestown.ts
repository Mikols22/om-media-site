import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3880-cephas-child-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3880-cephas-child-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3880-cephas-child-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3880-cephas-child-rd-doylestown",
  title: "3880 Cephas Child Rd, Doylestown",
  description:
    "A stone-fronted townhouse in Doylestown on a green — a cherry kitchen, a living room with a fireplace and a private patio.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-11-09",
      source: { system: "hdphotohub", siteId: 419522 },
    },
    {
      id: "s219037",
      label: "March 2021",
      date: "2021-03-01",
      source: { system: "hdphotohub", siteId: 219037 },
    },
  ],

  address: "3880 Cephas Child Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A townhouse facing a shared green, shot in autumn: a gas fireplace in the living room, a cherry kitchen with a granite island, a finished lower level and a walled brick patio out back.",
  ],

  images: [
    image("main", "01-street.jpg", "The townhouses on the green"),
    image("main", "02-front.jpg", "The stone front"),
    image("main", "03-living-room.jpg", "The living room and fireplace"),
    image("main", "04-dining.jpg", "The dining area"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-kitchen-island.jpg", "The kitchen island"),
    image("main", "07-lower-level.jpg", "The lower-level family room"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-patio.jpg", "The patio"),
    image("s219037", "01-photo-01.jpg", "3880 Cephas Child Rd, Doylestown — photo 1"),
    image("s219037", "02-photo-02.jpg", "3880 Cephas Child Rd, Doylestown — photo 2"),
    image("s219037", "03-photo-03.jpg", "3880 Cephas Child Rd, Doylestown — photo 3"),
    image("s219037", "04-photo-04.jpg", "3880 Cephas Child Rd, Doylestown — photo 4"),
    image("s219037", "05-photo-05.jpg", "3880 Cephas Child Rd, Doylestown — photo 5"),
    image("s219037", "06-photo-06.jpg", "3880 Cephas Child Rd, Doylestown — photo 6"),
    image("s219037", "07-photo-07.jpg", "3880 Cephas Child Rd, Doylestown — photo 7"),
    image("s219037", "08-photo-08.jpg", "3880 Cephas Child Rd, Doylestown — photo 8"),
  ],
};
