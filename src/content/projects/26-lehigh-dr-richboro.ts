import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/26-lehigh-dr-richboro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/26-lehigh-dr-richboro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/26-lehigh-dr-richboro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "26-lehigh-dr-richboro",
  title: "26 Lehigh Dr, Richboro",
  description:
    "Real estate photography of 26 Lehigh Dr, a colonial with a covered front porch and wide backyard in Richboro, PA, listed by Mary Mazza and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-26",
      source: { system: "hdphotohub", siteId: 1311957 },
    },
  ],

  address: "26 Lehigh Dr, Richboro, PA",
  locality: "Richboro, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 26 Lehigh Dr in February 2024.",
    "The photos show a colonial with a white-railed porch, a welcoming entry hall, a breakfast nook in the kitchen, a cozy bedroom and a spacious backyard lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a white-railed front porch"),
    image("main", "02-photo-02.jpg", "Entry hall with a runner and wood doors"),
    image("main", "03-photo-03.jpg", "Hallway leading to a bedroom"),
    image("main", "04-photo-04.jpg", "Kitchen with a round breakfast table"),
    image("main", "05-photo-05.jpg", "Bedroom with a decorative border and window"),
    image("main", "06-photo-06.jpg", "Hallway with a white door"),
    image("main", "07-photo-07.jpg", "Rear of the home across a wide lawn"),
    image("main", "08-photo-08.jpg", "Backyard lawn with evergreens"),
  ],
};
