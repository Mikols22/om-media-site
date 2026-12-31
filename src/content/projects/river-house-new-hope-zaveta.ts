import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/river-house-new-hope-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/river-house-new-hope-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/river-house-new-hope-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "river-house-new-hope-zaveta",
  title: "A River House — New Hope",
  description:
    "Architectural photography of a classic river house above the Delaware in New Hope, PA, built by Zaveta Custom Homes and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-28",
      source: { system: "hdphotohub", siteId: 379872 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this New Hope home for Zaveta Custom Homes in September 2021. The photos follow a carriage lantern and brick walkways to a covered terrace and a board-and-batten garage pavilion, all set above sweeping river views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Black carriage lantern and house sign against a bright blue sky"),
    image("main", "02-photo-02.jpg", "Wide view of the Delaware River with white-water riffles and wooded hills beyond"),
    image("main", "03-photo-03.jpg", "Tree-lined gravel path running beside the river"),
    image("main", "04-photo-04.jpg", "Cream two-storey house with black shutters behind landscaped gardens"),
    image("main", "05-photo-05.jpg", "Narrow brick walkway leading along the side of the house"),
    image("main", "06-photo-06.jpg", "Board-and-batten garage pavilion with an open carriage bay and river hills behind"),
    image("main", "07-photo-07.jpg", "Stone steps with a curved black iron handrail through planted gardens"),
    image("main", "08-photo-08.jpg", "Covered terrace with railings and seating looking out to the trees"),
  ],
};
