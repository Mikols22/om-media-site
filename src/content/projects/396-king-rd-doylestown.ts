import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/396-king-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/396-king-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/396-king-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "396-king-rd-doylestown",
  title: "396 King Rd, Doylestown",
  description:
    "Real estate photography of 396 King Rd, a stone home with an in-ground pool and countryside views in Doylestown, PA, listed by Kurt Marhefka and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-30",
      source: { system: "hdphotohub", siteId: 355107 },
    },
  ],

  address: "396 King Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in August 2021. The photos show a stone-columned entry, an aerial of the home and its free-form pool, a white kitchen with a statement hood and a lawn that opens to rolling fields.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home with its free-form in-ground pool and landscaping"),
    image("main", "02-photo-02.jpg", "Stone-columned covered entry with a wide walkway"),
    image("main", "03-photo-03.jpg", "Kitchen with light wood cabinets and a sliding glass door"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets, a dark range hood and window valance"),
    image("main", "05-photo-05.jpg", "Room with a pool table and large windows"),
    image("main", "06-photo-06.jpg", "Bathroom with a white vanity, mirror and wall art"),
    image("main", "07-photo-07.jpg", "In-ground pool with lounge chairs and a yellow umbrella"),
    image("main", "08-photo-08.jpg", "Green lawn opening to rolling fields and distant trees"),
  ],
};
