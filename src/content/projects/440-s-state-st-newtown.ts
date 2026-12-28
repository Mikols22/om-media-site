import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/440-s-state-st-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/440-s-state-st-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/440-s-state-st-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "440-s-state-st-newtown",
  title: "440 S State St, Newtown",
  description:
    "Real estate photography of 440 S State St, a condominium in a garden community in Newtown, PA, listed by Dave Marcolla and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-25",
      source: { system: "hdphotohub", siteId: 589901 },
    },
  ],

  address: "440 S State St, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 440 S State St in May 2022.",
    "The photos show the community entrance, buildings with flowering shrubs, a bright open living space, a wood kitchen, a sunny room and patios facing green lawns.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Community entrance sign with landscaping"),
    image("main", "02-photo-02.jpg", "Condominium buildings with flowering shrubs"),
    image("main", "03-photo-03.jpg", "Open living space with light carpet"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and a breakfast bar"),
    image("main", "05-photo-05.jpg", "Bright room with a window"),
    image("main", "06-photo-06.jpg", "Lawn and evergreens beside the building"),
    image("main", "07-photo-07.jpg", "Building with balconies above a lawn"),
    image("main", "08-photo-08.jpg", "Patio with chairs facing the lawn"),
  ],
};
