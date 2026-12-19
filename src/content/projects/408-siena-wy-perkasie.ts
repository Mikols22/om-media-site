import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/408-siena-wy-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/408-siena-wy-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/408-siena-wy-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "408-siena-wy-perkasie",
  title: "408 Siena Wy, Perkasie",
  description:
    "408 Siena Wy in Perkasie — listing photography for Marissa Holmes, January 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-20",
      source: { system: "hdphotohub", siteId: 1932420 },
    },
  ],

  address: "408 Siena Wy, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Marissa Holmes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Marissa Holmes's listing in January 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "408 Siena Wy, Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "408 Siena Wy, Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "408 Siena Wy, Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "408 Siena Wy, Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "408 Siena Wy, Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "408 Siena Wy, Perkasie — photo 6"),
    image("main", "07-photo-07.jpg", "408 Siena Wy, Perkasie — photo 7"),
    image("main", "08-photo-08.jpg", "408 Siena Wy, Perkasie — photo 8"),
  ],
};
