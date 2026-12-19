import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4300-n-sugan-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4300-n-sugan-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4300-n-sugan-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4300-n-sugan-rd-new-hope",
  title: "4300 N Sugan Rd, New Hope",
  description:
    "A traditional Cape on open land in New Hope — fireplaces in the living room, library and primary bedroom, a screened porch and a carriage house.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-03-22",
      source: { system: "hdphotohub", siteId: 232159 },
    },
  ],

  address: "4300 N Sugan Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A classic dormered Cape on rolling acreage, in the country style it was built for: panelled fireplaces, a library lined with books, a white kitchen, a brick-floored screened porch, and a matching carriage house.",
  ],

  images: [
    image("main", "01-front.jpg", "The Cape and its dormers"),
    image("main", "02-approach.jpg", "The house across its fields"),
    image("main", "03-aerial.jpg", "The property from the air"),
    image("main", "04-living-room.jpg", "The living room and fireplace"),
    image("main", "05-library.jpg", "The library"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-porch.jpg", "The screened porch"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom and fireplace"),
    image("main", "10-carriage-house.jpg", "The carriage house"),
  ],
};
