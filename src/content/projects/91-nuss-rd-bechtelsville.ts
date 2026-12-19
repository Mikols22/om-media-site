import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/91-nuss-rd-bechtelsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/91-nuss-rd-bechtelsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/91-nuss-rd-bechtelsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "91-nuss-rd-bechtelsville",
  title: "91 Nuss Rd, Bechtelsville",
  description:
    "A home with its own small winery in Bechtelsville — a stone-fireplace great room, a big kitchen, a tasting room under timber trusses and a barrel room.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2020-12-22",
      source: { system: "hdphotohub", siteId: 190852 },
    },
  ],

  address: "91 Nuss Rd, Bechtelsville, PA",
  locality: "Bechtelsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An unusual property shot in winter: a large house with a two-storey great room, a library and a kitchen with a long island, plus a separate building with a timber-trussed tasting room, a glass-doored event space and a working barrel and tank room.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its stone entrance"),
    image("main", "02-great-room.jpg", "The great room and stone fireplace"),
    image("main", "03-kitchen.jpg", "The kitchen"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-library.jpg", "The library"),
    image("main", "06-tasting-room.jpg", "The tasting room under the trusses"),
    image("main", "07-event-room.jpg", "The event room and glass doors"),
    image("main", "08-winery.jpg", "The winery and its barrels"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-primary-bath.jpg", "The primary bath"),
  ],
};
