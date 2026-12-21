import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/campus-building-philadelphia-lutter";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/campus-building-philadelphia-lutter/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/campus-building-philadelphia-lutter.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "campus-building-philadelphia-lutter",
  title: "A Campus Building — Philadelphia",
  description:
    "Architectural and aerial photography of a glass-and-panel campus building in Philadelphia, PA, for Lutter, Inc., photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-01",
      source: { system: "hdphotohub", siteId: 2101323 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lutter, Inc.",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia campus building for Lutter, Inc. in April 2025.",
    "The photos show the modern glass façade from street level and from the air, set among neighbouring towers and city streets.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the glass building among campus towers"),
    image("main", "02-photo-02.jpg", "Glass tower rising above a plaza"),
    image("main", "03-photo-03.jpg", "Modern façade with blue glass panels beside a brick building"),
    image("main", "04-photo-04.jpg", "Aerial view down onto the building's roof and surrounding blocks"),
    image("main", "05-photo-05.jpg", "Glass façade reflecting the city skyline"),
    image("main", "06-photo-06.jpg", "Aerial view of the building and nearby streets"),
  ],
};
