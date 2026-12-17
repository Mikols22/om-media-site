import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1341-fording-brook-rd-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1341-fording-brook-rd-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1341-fording-brook-rd-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "1341-fording-brook-rd-ambler",
  title: "1341 Fording Brook Rd, Ambler",
  description:
    "A brick colonial in Ambler with a circular drive, a billiards room, a theatre and a pool.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-03-05",
      source: { system: "hdphotohub", siteId: 2860764 },
    },
  ],

  address: "1341 Fording Brook Rd, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Exterior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Fifty-six frames for one house sounds excessive until you walk it. There is a formal living room and a family room and a billiards room and a theatre and a gym, and a buyer at this level wants to see all of them, because the question they are answering is whether the house has the rooms their life needs.",
    "The discipline on a set this long is consistency. Every room gets the same treatment — straight verticals, one light temperature, the window exposure held so the grass outside stays green — so that scrolling forty pictures feels like walking through one house rather than flipping through forty.",
    "The vaulted family room is the best thing in it, and it is shot from the one corner where the trusses, the chimney and the window wall all land in the same frame.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "The house and its circular drive"),
    image("main", "02-kitchen.jpg", "The kitchen and island"),
    image("main", "03-family-room.jpg", "The vaulted family room and its chimney"),
    image("main", "04-living-room.jpg", "The formal living room"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-billiards.jpg", "The billiards room"),
    image("main", "07-theatre.jpg", "The theatre room"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-covered-patio.jpg", "The covered patio"),
    image("main", "10-pool.jpg", "The pool"),
  ],
};
