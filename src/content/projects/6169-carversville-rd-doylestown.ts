import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6169-carversville-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6169-carversville-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6169-carversville-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6169-carversville-rd-doylestown",
  title: "6169 Carversville Rd, Doylestown",
  description:
    "A white farmhouse beside a creek in Carversville — timber beams in the kitchen, a stone wall in the dining room, and porches front and back.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-08-28",
      source: { system: "hdphotohub", siteId: 2488135 },
    },
    {
      id: "s653492",
      label: "July 2022",
      date: "2022-07-12",
      source: { system: "hdphotohub", siteId: 653492 },
    },
  ],

  address: "6169 Carversville Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Carversville is a hamlet of old houses along a creek, and this one sits right on it, which the opening frames make the most of. Inside, the old house shows in the beams over the kitchen and the stone wall in the dining room.",
  ],

  images: [
    image("main", "01-front.jpg", "The farmhouse and the creek"),
    image("main", "02-houses.jpg", "The house and its neighbours along the creek"),
    image("main", "03-porch.jpg", "The front porch"),
    image("main", "04-stair.jpg", "The stair"),
    image("main", "05-living-room.jpg", "The living room"),
    image("main", "06-kitchen.jpg", "The kitchen under timber beams"),
    image("main", "07-dining.jpg", "The dining room and stone wall"),
    image("main", "08-bedroom.jpg", "A bedroom"),
    image("main", "09-porch-rear.jpg", "The covered back porch"),
    image("s653492", "01-photo-01.jpg", "6169 Carversville Rd, Doylestown — photo 1"),
    image("s653492", "02-photo-02.jpg", "6169 Carversville Rd, Doylestown — photo 2"),
    image("s653492", "03-photo-03.jpg", "6169 Carversville Rd, Doylestown — photo 3"),
    image("s653492", "04-photo-04.jpg", "6169 Carversville Rd, Doylestown — photo 4"),
    image("s653492", "05-photo-05.jpg", "6169 Carversville Rd, Doylestown — photo 5"),
    image("s653492", "06-photo-06.jpg", "6169 Carversville Rd, Doylestown — photo 6"),
    image("s653492", "07-photo-07.jpg", "6169 Carversville Rd, Doylestown — photo 7"),
    image("s653492", "08-photo-08.jpg", "6169 Carversville Rd, Doylestown — photo 8"),
  ],
};
