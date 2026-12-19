import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/312-n-union-st-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/312-n-union-st-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/312-n-union-st-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "312-n-union-st-lambertville",
  title: "312 N Union St, Lambertville",
  description:
    "A newer house in Lambertville built in the town's traditional style — a deep front porch, a white kitchen and a family room opening to the garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-07-23",
      source: { system: "hdphotohub", siteId: 320224 },
    },
  ],

  address: "312 N Union St, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A house that fits right into Lambertville's streets: dormers, a big front porch over a planted garden, warm cherry floors, a white kitchen with a dark island and a bright family room.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its porch"),
    image("main", "02-porch-steps.jpg", "The porch steps and garden"),
    image("main", "03-porch.jpg", "The front porch"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-family-room.jpg", "The family room"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-bath.jpg", "A bath"),
    image("main", "09-rear.jpg", "The back of the house"),
    image("main", "10-side.jpg", "The house from the side garden"),
  ],
};
