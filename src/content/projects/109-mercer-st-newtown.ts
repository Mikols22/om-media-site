import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/109-mercer-st-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/109-mercer-st-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/109-mercer-st-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "109-mercer-st-newtown",
  title: "109 Mercer St, Newtown",
  description:
    "A brick twin in Newtown borough with a front porch, an updated kitchen and a garden with a shed.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-04-05",
      source: { system: "hdphotohub", siteId: 1394823 },
    },
  ],

  address: "109 Mercer St, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A historic brick twin on a borough street, updated inside with a white kitchen and bright rooms. The front porch and the fenced garden out back make it.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick twin and its porch"),
    image("main", "02-porch.jpg", "The front porch"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining area"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-bedroom.jpg", "A bedroom"),
    image("main", "07-bath.jpg", "The bath"),
    image("main", "08-garden.jpg", "The garden and shed"),
  ],
};
