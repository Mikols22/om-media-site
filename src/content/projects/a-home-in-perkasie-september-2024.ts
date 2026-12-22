import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-perkasie-september-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-perkasie-september-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-perkasie-september-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-perkasie-september-2024",
  title: "A Cheerful Family Home with a Fenced Yard — Perkasie",
  description:
    "Real estate photography of a home with a cozy living room, a white kitchen and a fenced backyard in Perkasie, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-23",
      source: { system: "hdphotohub", siteId: 1742769 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Perkasie home in September 2024.",
    "The photos show a house on a lawn with a mature tree, a home office, a living room with colorful art, a white kitchen, a blue-accented bedroom, a patio lounge and a fenced backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home set behind a lawn with a large shade tree"),
    image("main", "02-photo-02.jpg", "Home office with a desk, monitors and storage"),
    image("main", "03-photo-03.jpg", "Living room with a sectional sofa, blue ottoman and colorful art"),
    image("main", "04-photo-04.jpg", "White kitchen with white appliances and a tile floor"),
    image("main", "05-photo-05.jpg", "Bedroom with a blue accent wall and pink pillows"),
    image("main", "06-photo-06.jpg", "Powder room with a blue vanity and round mirror"),
    image("main", "07-photo-07.jpg", "Patio with an outdoor sectional and grill"),
    image("main", "08-photo-08.jpg", "Fenced backyard with a lawn and trampoline"),
  ],
};
