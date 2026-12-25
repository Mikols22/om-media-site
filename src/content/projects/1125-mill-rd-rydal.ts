import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1125-mill-rd-rydal";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1125-mill-rd-rydal/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1125-mill-rd-rydal.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1125-mill-rd-rydal",
  title: "1125 Mill Rd, Rydal",
  description:
    "Real estate photography of 1125 Mill Rd, a stately colonial with an in-ground pool and elegant interiors in Rydal, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-23",
      source: { system: "hdphotohub", siteId: 964048 },
    },
  ],

  address: "1125 Mill Rd, Rydal, PA",
  locality: "Rydal, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Rydal listing in May 2023.",
    "The photos show a colonial with a curved drive, bright living spaces with fireplace, an open kitchen and dining room, a painted vanity bath, a bath with red-trimmed tile and a pool with lounge chairs.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with curved drive and landscaped lawn"),
    image("main", "02-photo-02.jpg", "Living room with fireplace and white walls"),
    image("main", "03-photo-03.jpg", "Dining area and kitchen with blue chairs"),
    image("main", "04-photo-04.jpg", "Living room with leather sofa and bed area"),
    image("main", "05-photo-05.jpg", "Bathroom with painted vanity and chandelier"),
    image("main", "06-photo-06.jpg", "Bathroom with red-trimmed tiled tub"),
    image("main", "07-photo-07.jpg", "In-ground pool with lounge chairs"),
    image("main", "08-photo-08.jpg", "Bedroom with draped windows and white bedding"),
  ],
};
