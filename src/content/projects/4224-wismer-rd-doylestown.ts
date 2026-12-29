import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4224-wismer-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4224-wismer-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4224-wismer-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4224-wismer-rd-doylestown",
  title: "4224 Wismer Rd, Doylestown",
  description:
    "Real estate photography of 4224 Wismer Rd, a cream stone-and-stucco country home with a creekside garden and renovated white kitchen in Doylestown, PA, listed by Valerie Patterson. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-17",
      source: { system: "hdphotohub", siteId: 579940 },
    },
  ],

  address: "4224 Wismer Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4224 Wismer Rd in May 2022.",
    "The photos show a stream running past stone walls, a bright white kitchen with a professional range, and attic rooms full of character.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cream country home seen across a creek and stone wall surrounded by spring greenery"),
    image("main", "02-photo-02.jpg", "Antique brass door knocker on a cream front door"),
    image("main", "03-photo-03.jpg", "Side view of the home above a stone retaining wall and lawn"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances, open shelving and wood floors"),
    image("main", "05-photo-05.jpg", "Kitchen range with red knobs beneath a stainless hood beside white cabinets"),
    image("main", "06-photo-06.jpg", "Attic bedroom with a sloped ceiling, wood floor and small window"),
    image("main", "07-photo-07.jpg", "Stair rail overlooking an attic loft with exposed rafters"),
    image("main", "08-photo-08.jpg", "Basement with exposed wood joists and a stone wall"),
  ],
};
