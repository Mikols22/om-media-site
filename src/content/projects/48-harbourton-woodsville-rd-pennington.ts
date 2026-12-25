import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/48-harbourton-woodsville-rd-pennington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/48-harbourton-woodsville-rd-pennington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/48-harbourton-woodsville-rd-pennington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "48-harbourton-woodsville-rd-pennington",
  title: "48 Harbourton Woodsville Rd, Pennington",
  description:
    "Real estate photography of 48 Harbourton Woodsville Rd, a stone farmhouse with an equestrian barn and riding arena on open farmland in Pennington, NJ, listed by Dave Marcolla and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-30",
      source: { system: "hdphotohub", siteId: 990298 },
    },
  ],

  address: "48 Harbourton Woodsville Rd, Pennington, NJ",
  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Pennington listing in May 2023.",
    "The photos show open fields, an aerial view of the barn and riding ring, a stone farmhouse with a garden patio and wide lawns shaded by mature trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open farmland under blue sky"),
    image("main", "02-photo-02.jpg", "Garden patio with red umbrella"),
    image("main", "03-photo-03.jpg", "Aerial view of the farm, barn and arena"),
    image("main", "04-photo-04.jpg", "Long white barn beside a riding arena"),
    image("main", "05-photo-05.jpg", "Lawn with Adirondack chairs and gazebo"),
    image("main", "06-photo-06.jpg", "Stone farmhouse with garden plantings"),
    image("main", "07-photo-07.jpg", "Home among tall shade trees"),
    image("main", "08-photo-08.jpg", "Open lawn and trees on the property"),
  ],
};
