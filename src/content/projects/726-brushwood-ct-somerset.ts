import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/726-brushwood-ct-somerset";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/726-brushwood-ct-somerset/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/726-brushwood-ct-somerset.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmxdmnqej0003js08pt6ted8i. */
export const project: Project = {
  slug: "726-brushwood-ct-somerset",
  title: "726 Brushwood Ct, Somerset",
  description:
    "Real estate photography of 726 Brushwood Ct in Somerset, NJ — a bright, move-in-ready townhome listed by Tara DiBianca of Coldwell Banker Hearthside.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2026",
      date: "2026-12-13",
      source: { system: "crm", projectId: "cmxdmnqej0003js08pt6ted8i" },
    },
  ],

  address: "726 Brushwood Ct, Somerset, NJ",
  locality: "Somerset, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tara DiBianca",
      role: "Listing Agent",
      company: "Coldwell Banker Hearthside",
    },
  ],

  intro: [
    "OM Media photographed this Somerset townhome in December 2026, room by room in the order a buyer walks it.",
    "Wide, level frames show off the open stair, the kitchen with wood cabinetry, a cheerful red accent room and the community clubhouse.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of 726 Brushwood Ct with a two-car garage"),
    image("main", "02-photo-02.jpg", "Open living area with hardwood floors and a staircase"),
    image("main", "03-photo-03.jpg", "Kitchen with warm wood cabinetry and a window over the sink"),
    image("main", "04-photo-04.jpg", "Light-filled room with sliding doors to the deck"),
    image("main", "05-photo-05.jpg", "Accent room painted bright red with white built-ins"),
    image("main", "06-photo-06.jpg", "Spacious bedroom with a ceiling fan and window"),
    image("main", "07-photo-07.jpg", "Loft overlooking the main level"),
    image("main", "08-photo-08.jpg", "Hallway leading to the bath"),
    image("main", "09-photo-09.jpg", "Rear of the home with a deck and green lawn"),
    image("main", "10-photo-10.jpg", "Community clubhouse with a covered entrance"),
  ],
};
