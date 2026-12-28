import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3955-saw-mill-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3955-saw-mill-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3955-saw-mill-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3955-saw-mill-rd-doylestown",
  title: "3955 Saw Mill Rd, Doylestown",
  description:
    "Real estate photography of 3955 Saw Mill Rd, a home with an in-ground pool and pavilion on open acreage in Doylestown, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-28",
      source: { system: "hdphotohub", siteId: 630232 },
    },
  ],

  address: "3955 Saw Mill Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3955 Saw Mill Rd in June 2022.",
    "The photos show the property from above, a pool with a covered pavilion, a stone-tiled shower, a cherry kitchen with a granite island, a farmhouse-style laundry, a home office and a game room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home and pool on open acreage"),
    image("main", "02-photo-02.jpg", "Pool with a covered pavilion and umbrellas"),
    image("main", "03-photo-03.jpg", "Shower with stone-look tile and a rainfall head"),
    image("main", "04-photo-04.jpg", "Cherry kitchen with a granite island and pendants"),
    image("main", "05-photo-05.jpg", "Laundry room with a farmhouse sign"),
    image("main", "06-photo-06.jpg", "Home office with a desk and treadmill"),
    image("main", "07-photo-07.jpg", "Game room with a pool table and wood accent wall"),
  ],
};
