import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartment-whitehouse-station-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartment-whitehouse-station-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartment-whitehouse-station-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "apartment-whitehouse-station-larken",
  title: "A Model Apartment — Whitehouse Station",
  description:
    "Model apartment photography for a Larken Associates rental community in Whitehouse Station, NJ — open living, an espresso-cabinet kitchen and a glass-enclosed shower.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-13",
      source: { system: "hdphotohub", siteId: 764386 },
    },
  ],

  locality: "Whitehouse Station, NJ",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this model apartment for Larken Associates' leasing team.",
    "Bright rooms with wide-plank floors, a dark-wood kitchen with stainless appliances and a modern bath show renters exactly what they will move into.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bright living room with wide-plank floors and a large window"),
    image("main", "02-photo-02.jpg", "Bedroom with a window onto the lawn"),
    image("main", "03-photo-03.jpg", "Kitchen with espresso cabinets and a stainless refrigerator"),
    image("main", "04-photo-04.jpg", "Open kitchen with an island and pendant lights"),
    image("main", "05-photo-05.jpg", "Empty bedroom with neutral walls"),
    image("main", "06-photo-06.jpg", "Bath with a double vanity and glass shower"),
  ],
};
