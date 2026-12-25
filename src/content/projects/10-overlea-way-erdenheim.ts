import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-overlea-way-erdenheim";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-overlea-way-erdenheim/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-overlea-way-erdenheim.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-overlea-way-erdenheim",
  title: "10 Overlea Way, Erdenheim",
  description:
    "Real estate photography of 10 Overlea Way, a townhome with a chef's kitchen, wine room and balcony in Erdenheim, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-17",
      source: { system: "hdphotohub", siteId: 977727 },
    },
  ],

  address: "10 Overlea Way, Erdenheim, PA",
  locality: "Erdenheim, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Erdenheim listing in May 2023.",
    "The photos show stone-and-siding townhomes on a green lawn, a home office, a glass-front wine room, a white kitchen with a professional range, a bright bedroom, a custom closet and a balcony overlooking the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome row with stone accents and landscaping"),
    image("main", "02-photo-02.jpg", "Home office with desk and built-ins"),
    image("main", "03-photo-03.jpg", "Glass-front wine room"),
    image("main", "04-photo-04.jpg", "White kitchen with professional range"),
    image("main", "05-photo-05.jpg", "Bedroom with iron bed and windows"),
    image("main", "06-photo-06.jpg", "Custom closet with white drawers and shelving"),
    image("main", "07-photo-07.jpg", "Balcony with railing overlooking trees"),
    image("main", "08-photo-08.jpg", "Townhomes on a green lawn"),
  ],
};
