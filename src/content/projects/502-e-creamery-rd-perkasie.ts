import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/502-e-creamery-rd-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/502-e-creamery-rd-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/502-e-creamery-rd-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "502-e-creamery-rd-perkasie",
  title: "502 E Creamery Rd, Perkasie",
  description:
    "502 E Creamery Rd in Perkasie — listing photography for Laurie Dau, February 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-28",
      source: { system: "hdphotohub", siteId: 1999217 },
    },
  ],

  address: "502 E Creamery Rd, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Dau",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Laurie Dau's listing in February 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "502 E Creamery Rd, Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "502 E Creamery Rd, Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "502 E Creamery Rd, Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "502 E Creamery Rd, Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "502 E Creamery Rd, Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "502 E Creamery Rd, Perkasie — photo 6"),
    image("main", "07-photo-07.jpg", "502 E Creamery Rd, Perkasie — photo 7"),
    image("main", "08-photo-08.jpg", "502 E Creamery Rd, Perkasie — photo 8"),
  ],
};
