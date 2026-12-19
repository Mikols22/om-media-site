import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3669-jacob-stout-unit-17-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3669-jacob-stout-unit-17-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3669-jacob-stout-unit-17-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3669-jacob-stout-unit-17-doylestown",
  title: "3669 Jacob Stout, Unit 17, Doylestown",
  description:
    "A townhouse in Doylestown with an open kitchen, a living room with a fireplace, a lower-level bar and a private patio.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-03-10",
      source: { system: "hdphotohub", siteId: 223680 },
    },
  ],

  address: "3669 Jacob Stout, Unit 17, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A well-kept townhouse in a newer community: a living room with a gas fireplace, a dark-wood kitchen with a granite island, and a finished lower level with its own bar.",
  ],

  images: [
    image("main", "01-street.jpg", "The townhouses on the street"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-fireplace.jpg", "The living room and fireplace"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-lower-level.jpg", "The lower-level bar"),
    image("main", "07-patio.jpg", "The patio"),
  ],
};
