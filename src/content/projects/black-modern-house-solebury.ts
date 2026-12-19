import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/black-modern-house-solebury";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/black-modern-house-solebury/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/black-modern-house-solebury.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "black-modern-house-solebury",
  title: "A Bold Black Modern House — Solebury",
  description:
    "A modern house in Solebury by Wolstenholme Associates — black board and batten in the woods, and white oak and daylight inside.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-05-17",
      source: { system: "hdphotohub", siteId: 1457756 },
    },
  ],

  locality: "Solebury, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Wolstenholme",
      role: "Architect",
      company: "Wolstenholme Associates",
    },
  ],

  intro: [
    "From the road this house is a long black gabled form against the trees, and the exteriors are shot head-on and from the corners to show its simple massing. The only warmth outside is the oak at the front door, which is the hint of what is inside.",
    "Inside, it is the reverse: white walls, a ceiling that goes all the way up to the ridge, and white oak everywhere — the kitchen, the stair, the built-ins. The living room is anchored by a black fireplace wall that brings the outside in.",
  ],

  images: [
    image("main", "01-front.jpg", "The black house in front of the woods"),
    image("main", "02-gable.jpg", "The gable end and its black cladding"),
    image("main", "03-corner.jpg", "The house from the corner"),
    image("main", "04-living-room.jpg", "Living room around a black fireplace wall"),
    image("main", "05-black-and-oak.jpg", "Black panelling meeting white oak"),
    image("main", "06-kitchen.jpg", "The white oak kitchen under the ridge"),
    image("main", "07-kitchen-and-dining.jpg", "Kitchen and dining under a gallery"),
    image("main", "08-gallery.jpg", "The upstairs gallery over the main room"),
    image("main", "09-bedroom.jpg", "A bedroom looking into the trees"),
    image("main", "10-bath.jpg", "An oak vanity in the bath"),
    image("main", "11-gym.jpg", "The home gym"),
  ],
};
