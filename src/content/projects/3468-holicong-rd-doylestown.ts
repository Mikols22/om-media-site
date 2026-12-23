import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3468-holicong-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3468-holicong-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3468-holicong-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3468-holicong-rd-doylestown",
  title: "3468 Holicong Rd, Doylestown",
  description:
    "Real estate photography of 3468 Holicong Rd, a home with a pergola patio, stone courtyard and in-ground pool on rolling green acreage in Doylestown, PA, listed by Revi Haviv and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-24",
      source: { system: "hdphotohub", siteId: 1490173 },
    },
  ],

  address: "3468 Holicong Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3468 Holicong Rd in May 2024.",
    "The photos show a tall home with a large rear deck, a vine-covered pergola, an arched stone entry passage, a curving pool and a fire-pit patio set within rolling countryside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a long driveway framed by hedges and trees"),
    image("main", "02-photo-02.jpg", "Aerial view of rolling green fields and woodland"),
    image("main", "03-photo-03.jpg", "Rear of the home with a multi-level deck above a lawn"),
    image("main", "04-photo-04.jpg", "Pergola patio with cushioned chairs among greenery"),
    image("main", "05-photo-05.jpg", "Arched stone passage with a flagstone floor opening onto the lawn"),
    image("main", "06-photo-06.jpg", "In-ground pool with lounge chairs and a patio umbrella"),
    image("main", "07-photo-07.jpg", "Home and deck seen across a manicured lawn"),
    image("main", "08-photo-08.jpg", "Stone patio with Adirondack chairs around a fire pit"),
  ],
};
