import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/living-room-bath-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/living-room-bath-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/living-room-bath-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "living-room-bath-jamison",
  title: "A Living Room and Bath — Jamison",
  description:
    "A white living room with arched windows and a renovated bath in Jamison.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-19",
      source: { system: "hdphotohub", siteId: 1470006 },
    },
  ],

  locality: "Jamison, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Bright, simple rooms with a homeowner at ease in them.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Living Room and Bath — Jamison — photo 1"),
    image("main", "02-photo-02.jpg", "A Living Room and Bath — Jamison — photo 2"),
    image("main", "03-photo-03.jpg", "A Living Room and Bath — Jamison — photo 3"),
    image("main", "04-photo-04.jpg", "A Living Room and Bath — Jamison — photo 4"),
    image("main", "05-photo-05.jpg", "A Living Room and Bath — Jamison — photo 5"),
    image("main", "06-photo-06.jpg", "A Living Room and Bath — Jamison — photo 6"),
    image("main", "07-photo-07.jpg", "A Living Room and Bath — Jamison — photo 7"),
    image("main", "08-photo-08.jpg", "A Living Room and Bath — Jamison — photo 8"),
  ],
};
