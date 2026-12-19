import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/884-street-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/884-street-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/884-street-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "884-street-rd-new-hope",
  title: "884 Street Rd, New Hope",
  description:
    "A white modern farmhouse on open land in New Hope — a great room under a glass gable, a black and white kitchen, and fields all around.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-02-03",
      source: { system: "hdphotohub", siteId: 835156 },
    },
  ],

  address: "884 Street Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Inayah Hart",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A strikingly modern house: white everywhere outside, white and black inside, with a great room that rises to a glazed gable looking out over open fields. The kitchen is a long run of black and white stone; the rest of the house is bright and spare.",
  ],

  images: [
    image("main", "01-front.jpg", "The modern farmhouse on its land"),
    image("main", "02-lawn.jpg", "The house across the lawn"),
    image("main", "03-great-room.jpg", "The great room and its glass gable"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-dining.jpg", "The dining area"),
    image("main", "06-kitchen.jpg", "The kitchen in white and black"),
    image("main", "07-lounge.jpg", "The lounge and fireplace"),
    image("main", "08-bath.jpg", "The primary bath"),
    image("main", "09-bedroom.jpg", "The primary bedroom"),
    image("main", "10-rear.jpg", "The back of the house over the fields"),
  ],
};
