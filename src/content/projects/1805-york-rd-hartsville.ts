import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1805-york-rd-hartsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1805-york-rd-hartsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1805-york-rd-hartsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1805-york-rd-hartsville",
  title: "1805 York Rd., Hartsville",
  description:
    "Real estate photography of 1805 York Rd, a three-story home with a spiral staircase, a deck with treetop views and a wood-paneled family room in Hartsville, PA, listed by Sky Kiziltug. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-04",
      source: { system: "hdphotohub", siteId: 528463 },
    },
  ],

  address: "1805 York Rd., Hartsville, PA",
  locality: "Hartsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1805 York Rd in April 2022.",
    "Highlights include coral-toned living spaces, a white spiral staircase, a deck looking out over the wooded countryside and a cozy wood-paneled lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Three-story home above a stone retaining wall and driveway"),
    image("main", "02-photo-02.jpg", "Dining area with coral walls and a pendant light"),
    image("main", "03-photo-03.jpg", "Living room with a white spiral staircase"),
    image("main", "04-photo-04.jpg", "Deck with an Adirondack chair overlooking treetops and countryside"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets, blue counters and a white refrigerator"),
    image("main", "06-photo-06.jpg", "Sitting room with a sunburst mirror and built-in bookshelves"),
    image("main", "07-photo-07.jpg", "Glass shower with dark stone tile"),
    image("main", "08-photo-08.jpg", "Wood-paneled family room with a blue sofa and bed"),
  ],
};
