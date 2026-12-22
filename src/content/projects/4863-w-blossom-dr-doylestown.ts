import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4863-w-blossom-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4863-w-blossom-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4863-w-blossom-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4863-w-blossom-dr-doylestown",
  title: "4863 W Blossom Dr, Doylestown",
  description:
    "Real estate photography of 4863 W Blossom Dr, a brick-front colonial with a covered porch in Doylestown, PA, listed by Laurie Dau and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2024",
      date: "2024-12-18",
      source: { system: "hdphotohub", siteId: 1878656 },
    },
  ],

  address: "4863 W Blossom Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Dau",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4863 W Blossom Dr in December 2024.",
    "The photos show a brick-front colonial with a wraparound porch, a family room with a stone fireplace and leather seating, a cozy reading room and a kitchen with white cabinets and a stainless range.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front colonial home with a covered front porch"),
    image("main", "02-photo-02.jpg", "Covered front porch with white railings looking out to the street"),
    image("main", "03-photo-03.jpg", "Sitting room with leather chairs, a patterned rug and white doors"),
    image("main", "04-photo-04.jpg", "Family room with a stone fireplace, leather sofas and patterned rug"),
    image("main", "05-photo-05.jpg", "Powder room with a pedestal sink and framed artwork"),
    image("main", "06-photo-06.jpg", "Reading room with a leather armchair, lamp and wall clock"),
    image("main", "07-photo-07.jpg", "Kitchen with white cabinets, a stainless range and wood hutch"),
    image("main", "08-photo-08.jpg", "Front of the home at dusk with lights glowing in the windows"),
  ],
};
