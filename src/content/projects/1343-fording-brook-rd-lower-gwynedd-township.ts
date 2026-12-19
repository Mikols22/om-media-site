import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1343-fording-brook-rd-lower-gwynedd-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1343-fording-brook-rd-lower-gwynedd-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1343-fording-brook-rd-lower-gwynedd-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1343-fording-brook-rd-lower-gwynedd-township",
  title: "1343 Fording Brook Rd, Lower Gwynedd Township",
  description:
    "A stone manor in Lower Gwynedd — a panelled library, a kitchen with a stone fireplace, and a lower level with a bar, wine room and theatre.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-10-26",
      source: { system: "hdphotohub", siteId: 752642 },
    },
  ],

  address: "1343 Fording Brook Rd, Lower Gwynedd Township, PA",
  locality: "Lower Gwynedd Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big stone house, shot at dusk and then room by room. The main floor has a mahogany library, a breakfast room in blue and a kitchen built around a stone fireplace; the lower level adds a bar, a barrel-vaulted wine room and a home theatre.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The stone manor at dusk"),
    image("main", "02-breakfast.jpg", "The breakfast room in blue"),
    image("main", "03-stair.jpg", "The curving stair"),
    image("main", "04-library.jpg", "The panelled library"),
    image("main", "05-kitchen.jpg", "The kitchen and its stone fireplace"),
    image("main", "06-family-room.jpg", "The family room"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-bar.jpg", "The lower-level bar"),
    image("main", "09-wine-room.jpg", "The wine tasting room"),
    image("main", "10-theater.jpg", "The home theatre"),
  ],
};
