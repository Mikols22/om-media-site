import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/139-pelham-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/139-pelham-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/139-pelham-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "139-pelham-rd-philadelphia",
  title: "139 Pelham Rd, Philadelphia",
  description:
    "Real estate photography of 139 Pelham Rd, a stone Victorian with an arched French door, a clawfoot tub and landscaped grounds in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-11",
      source: { system: "hdphotohub", siteId: 965835 },
    },
  ],

  address: "139 Pelham Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in May 2023.",
    "The photos show a stately home on a wide lawn, a paver courtyard with planters, a living room with an arched black-framed door, a fireside sitting room, a kitchen with teal stools and a freestanding tub under a lavender wall.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stately home on a broad green lawn"),
    image("main", "02-photo-02.jpg", "Stone home with paver courtyard and planters"),
    image("main", "03-photo-03.jpg", "Driveway courtyard lined with planters"),
    image("main", "04-photo-04.jpg", "Living room with arched black-framed glass door"),
    image("main", "05-photo-05.jpg", "Sitting room with fireplace and bar"),
    image("main", "06-photo-06.jpg", "Kitchen with white cabinets and teal stools"),
    image("main", "07-photo-07.jpg", "Bathroom with freestanding tub and lavender wall"),
    image("main", "08-photo-08.jpg", "Lower level laundry and storage"),
  ],
};
