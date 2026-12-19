import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/48-s-union-st-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/48-s-union-st-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/48-s-union-st-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "48-s-union-st-lambertville",
  title: "48 S Union St, Lambertville",
  description:
    "A cottage and studio in Lambertville — a vaulted living room with a white plaster fireplace, a studio under steel trusses and a walled garden with a fountain.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-05-17",
      source: { system: "hdphotohub", siteId: 261343 },
    },
  ],

  address: "48 S Union St, Lambertville, NJ",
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
    "Two buildings around a garden: a steep-gabled cottage with a vaulted living room and a sculptural white fireplace, and behind it a converted studio with exposed trusses and skylights. Between them, a walled garden with paths and a fountain.",
  ],

  images: [
    image("main", "01-front.jpg", "The cottage on South Union Street"),
    image("main", "02-living-room.jpg", "The vaulted living room and fireplace"),
    image("main", "03-dining.jpg", "The dining area"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-bedroom.jpg", "A bedroom"),
    image("main", "06-bath.jpg", "The bath and its tub"),
    image("main", "07-studio.jpg", "The studio under the trusses"),
    image("main", "08-studio-living.jpg", "The studio living space"),
    image("main", "09-garden.jpg", "The garden and fountain"),
    image("main", "10-garden-house.jpg", "The studio from the garden"),
  ],
};
