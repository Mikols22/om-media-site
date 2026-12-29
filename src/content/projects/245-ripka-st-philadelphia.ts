import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/245-ripka-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/245-ripka-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/245-ripka-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "245-ripka-st-philadelphia",
  title: "245 Ripka St, Philadelphia",
  description:
    "Real estate photography of 245 Ripka St, a brick townhome with a deck, sunny bay windows and city views in Philadelphia, PA, listed by Rachel Crowl-McGrath. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-03",
      source: { system: "hdphotohub", siteId: 554918 },
    },
  ],

  address: "245 Ripka St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rachel Crowl-McGrath",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 245 Ripka St in May 2022.",
    "The photos show a wood-cabinet kitchen opening to a deck, bright rooms with wood floors and tall windows looking out over the hillside neighborhood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of brick and siding townhomes with ground-level garages"),
    image("main", "02-photo-02.jpg", "Garage with laundry machines and storage shelving"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and stainless appliances beside sliding doors to the deck"),
    image("main", "04-photo-04.jpg", "Rear deck running along the back of the townhome among spring trees"),
    image("main", "05-photo-05.jpg", "Sunlit living space with wood floors, a ceiling fan and bay windows"),
    image("main", "06-photo-06.jpg", "Double windows looking out over neighboring rooftops"),
    image("main", "07-photo-07.jpg", "Bathroom with a tiled shower and white door"),
    image("main", "08-photo-08.jpg", "Bedroom with a grey bed, soft rug and corner windows"),
  ],
};
