import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3685-river-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3685-river-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3685-river-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3685-river-rd-lumberville",
  title: "3685 River Rd, Lumberville",
  description:
    "Real estate photography of 3685 River Rd, a home with stone garden terraces and beamed ceilings in Lumberville, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-22",
      source: { system: "hdphotohub", siteId: 323166 },
    },
  ],

  address: "3685 River Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Lumberville listing in July 2021. The photos show flagstone terraces with stone walls, a knotty-pine attic room, a dining room under wood beams and a vaulted bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Flagstone terrace with stone walls and patio seating"),
    image("main", "02-photo-02.jpg", "Stone patio with an umbrella table among gardens"),
    image("main", "03-photo-03.jpg", "Knotty-pine attic room with skylights"),
    image("main", "04-photo-04.jpg", "Bedroom with blue walls and framed art"),
    image("main", "05-photo-05.jpg", "Wooded garden path beside the house"),
    image("main", "06-photo-06.jpg", "Dining room with exposed wood beams and a chandelier"),
    image("main", "07-photo-07.jpg", "Vaulted bedroom with beams and a ceiling fan"),
    image("main", "08-photo-08.jpg", "Bathroom with a glass shower and window"),
  ],
};
