import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3354-bushwood-dr-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3354-bushwood-dr-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3354-bushwood-dr-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3354-bushwood-dr-perkasie",
  title: "3354 Bushwood Dr, Perkasie",
  description:
    "3354 Bushwood Dr in Perkasie — listing photography for Kurt Marhefka, May 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-22",
      source: { system: "hdphotohub", siteId: 2237803 },
    },
  ],

  address: "3354 Bushwood Dr, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kurt Marhefka's listing in May 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3354 Bushwood Dr, Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "3354 Bushwood Dr, Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "3354 Bushwood Dr, Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "3354 Bushwood Dr, Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "3354 Bushwood Dr, Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "3354 Bushwood Dr, Perkasie — photo 6"),
    image("main", "07-photo-07.jpg", "3354 Bushwood Dr, Perkasie — photo 7"),
    image("main", "08-photo-08.jpg", "3354 Bushwood Dr, Perkasie — photo 8"),
  ],
};
