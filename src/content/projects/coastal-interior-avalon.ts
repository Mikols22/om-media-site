import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/coastal-interior-avalon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/coastal-interior-avalon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/coastal-interior-avalon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "coastal-interior-avalon",
  title: "A Coastal Interior — Avalon",
  description:
    "Coastal interiors in an Avalon shore house — rattan pendants, a pink refrigerator and soft blues.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-10",
      source: { system: "hdphotohub", siteId: 616148 },
    },
    {
      id: "s593984",
      label: "May 2022",
      date: "2022-05-24",
      source: { system: "hdphotohub", siteId: 593984 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Playful, light-filled rooms with a sense of humour, photographed across two visits.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Coastal Interior — Avalon — photo 1"),
    image("main", "02-photo-02.jpg", "A Coastal Interior — Avalon — photo 2"),
    image("main", "03-photo-03.jpg", "A Coastal Interior — Avalon — photo 3"),
    image("main", "04-photo-04.jpg", "A Coastal Interior — Avalon — photo 4"),
    image("main", "05-photo-05.jpg", "A Coastal Interior — Avalon — photo 5"),
    image("main", "06-photo-06.jpg", "A Coastal Interior — Avalon — photo 6"),
    image("s593984", "01-photo-01.jpg", "A Coastal Interior — Avalon — photo 1"),
    image("s593984", "02-photo-02.jpg", "A Coastal Interior — Avalon — photo 2"),
    image("s593984", "03-photo-03.jpg", "A Coastal Interior — Avalon — photo 3"),
    image("s593984", "04-photo-04.jpg", "A Coastal Interior — Avalon — photo 4"),
    image("s593984", "05-photo-05.jpg", "A Coastal Interior — Avalon — photo 5"),
    image("s593984", "06-photo-06.jpg", "A Coastal Interior — Avalon — photo 6"),
    image("s593984", "07-photo-07.jpg", "A Coastal Interior — Avalon — photo 7"),
    image("s593984", "08-photo-08.jpg", "A Coastal Interior — Avalon — photo 8"),
  ],
};
