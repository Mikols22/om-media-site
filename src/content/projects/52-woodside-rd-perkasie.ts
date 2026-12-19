import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/52-woodside-rd-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/52-woodside-rd-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/52-woodside-rd-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "52-woodside-rd-perkasie",
  title: "52 Woodside Rd, Perkasie",
  description:
    "52 Woodside Rd in Perkasie — listing photography for Jay Spaziano, May 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-12",
      source: { system: "hdphotohub", siteId: 2214517 },
    },
  ],

  address: "52 Woodside Rd, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jay Spaziano's listing in May 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "52 Woodside Rd, Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "52 Woodside Rd, Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "52 Woodside Rd, Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "52 Woodside Rd, Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "52 Woodside Rd, Perkasie — photo 5"),
  ],
};
