import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/12-old-cabin-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/12-old-cabin-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/12-old-cabin-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "12-old-cabin-rd-newtown",
  title: "12 Old Cabin Rd, Newtown",
  description:
    "A shingle-style house in Newtown on a wooded lot — a timber-trussed great room, a big kitchen, a mahogany study and a wine cellar.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2020-12-08",
      source: { system: "hdphotohub", siteId: 186008 },
    },
  ],

  address: "12 Old Cabin Rd, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A large family house backing onto woods and lawn: a vaulted great room with timber trusses and a fireplace, a kitchen with two islands, a cherry-panelled study, a primary suite under a cathedral ceiling, and a lower level with a wine cellar and gym.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its drive"),
    image("main", "02-aerial.jpg", "The house in the woods from the air"),
    image("main", "03-foyer.jpg", "The foyer"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-great-room.jpg", "The vaulted great room"),
    image("main", "07-study.jpg", "The study"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-wine-cellar.jpg", "The wine cellar"),
  ],
};
