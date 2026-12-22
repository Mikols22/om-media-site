import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5646-timberly-ln-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5646-timberly-ln-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5646-timberly-ln-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5646-timberly-ln-pipersville",
  title: "5646 Timberly Ln, Pipersville",
  description:
    "Real estate photography of 5646 Timberly Ln, a blue-gray colonial with a stone patio and game room in Pipersville, PA, listed by Stacy Hilman and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-28",
      source: { system: "hdphotohub", siteId: 1665349 },
    },
  ],

  address: "5646 Timberly Ln, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5646 Timberly Ln in August 2024.",
    "The photos show a blue-gray colonial on a landscaped lot, a bright living room, a family room with a brick fireplace, a spa-style bath, an eat-in kitchen, a game room with a pool table and a stone patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Blue-gray colonial with landscaped beds and a green lawn"),
    image("main", "02-photo-02.jpg", "Living room with a gray sofa and wood floors"),
    image("main", "03-photo-03.jpg", "Family room with a vaulted ceiling and brick fireplace"),
    image("main", "04-photo-04.jpg", "Bathroom with a dark vanity, blue walls and a soaking tub"),
    image("main", "05-photo-05.jpg", "Stone patio with outdoor seating and lawn"),
    image("main", "06-photo-06.jpg", "Kitchen and dining area with pendant lights and an entertainment wall"),
    image("main", "07-photo-07.jpg", "Game room with a pool table and light blue walls"),
    image("main", "08-photo-08.jpg", "Rear of the home with a patio umbrella and gardens"),
  ],
};
