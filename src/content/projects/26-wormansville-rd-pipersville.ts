import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/26-wormansville-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/26-wormansville-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/26-wormansville-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "26-wormansville-rd-pipersville",
  title: "26 Wormansville Rd, Pipersville",
  description:
    "Real estate photography of 26 Wormansville Rd, a stone farmhouse on rolling countryside acreage in Pipersville, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-14",
      source: { system: "hdphotohub", siteId: 765067 },
    },
  ],

  address: "26 Wormansville Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 26 Wormansville Rd in October 2022.",
    "The photos show a farmhouse on open lawn, stone walls with a round window, a wood-panelled barn interior and aerial views over rolling green fields.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Farmhouse set on a broad green lawn"),
    image("main", "02-photo-02.jpg", "Stone wall with a round window and plantings"),
    image("main", "03-photo-03.jpg", "Bathroom with a wood vanity and window"),
    image("main", "04-photo-04.jpg", "Barn interior with wooden stall doors"),
    image("main", "05-photo-05.jpg", "Aerial view over autumn woodland"),
    image("main", "06-photo-06.jpg", "Rear of the house among mature trees"),
    image("main", "07-photo-07.jpg", "Aerial view of green fields and hedgerows"),
    image("main", "08-photo-08.jpg", "Wide aerial view of the house on rolling countryside"),
  ],
};
