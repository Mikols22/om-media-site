import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/family-room-doylestown-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/family-room-doylestown-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/family-room-doylestown-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "family-room-doylestown-freedom",
  title: "A Family Room and Bath — Doylestown",
  description:
    "Interior photography of a renovated family room and bath in Doylestown, PA by Freedom General Contractors — linear fireplace, barn doors and a marble shower.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-02",
      source: { system: "hdphotohub", siteId: 2735234 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Freedom General Contractors",
      role: "General Contractor",
    },
  ],

  intro: [
    "OM Media photographed this renovation for Freedom General Contractors in February 2026.",
    "A teal accent wall, linear fireplace and media wall with sliding barn doors pair with a bright bath finished in marble and warm wood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Family room with a teal accent wall and bar"),
    image("main", "02-photo-02.jpg", "Bar seating beside the family room"),
    image("main", "03-photo-03.jpg", "Media wall with linear fireplace and barn doors"),
    image("main", "04-photo-04.jpg", "Linear fireplace below a large television"),
    image("main", "05-photo-05.jpg", "Media wall with white built-ins"),
    image("main", "06-photo-06.jpg", "Glass shower and wood vanity"),
    image("main", "07-photo-07.jpg", "Wood vanity with a round brass mirror"),
    image("main", "08-photo-08.jpg", "Marble shower with brass fixtures"),
  ],
};
