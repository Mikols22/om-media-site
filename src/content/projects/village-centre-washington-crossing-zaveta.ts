import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/village-centre-washington-crossing-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/village-centre-washington-crossing-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/village-centre-washington-crossing-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "village-centre-washington-crossing-zaveta",
  title: "A Village Centre from Above — Washington Crossing",
  description:
    "Aerial drone photography of a village centre in Washington Crossing, PA, for Zaveta Custom Homes, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-08",
      source: { system: "hdphotohub", siteId: 470031 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Washington Crossing village centre from the air for Zaveta Custom Homes in February 2022. The photos show its gabled buildings, landscaped parking and the wooded Bucks County countryside rolling out behind it.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of gabled village buildings and parking in morning light"),
    image("main", "02-photo-02.jpg", "Low aerial view of the buildings with sun glowing over the trees"),
    image("main", "03-photo-03.jpg", "Wide aerial view of the village centre and surrounding woods"),
    image("main", "04-photo-04.jpg", "Aerial view of the village centre beside the road"),
    image("main", "05-photo-05.jpg", "Aerial view of the buildings and parking lot at an angle"),
    image("main", "06-photo-06.jpg", "High aerial view over Washington Crossing and the hills beyond"),
  ],
};
