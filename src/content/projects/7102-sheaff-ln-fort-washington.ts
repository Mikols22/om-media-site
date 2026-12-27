import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7102-sheaff-ln-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7102-sheaff-ln-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7102-sheaff-ln-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7102-sheaff-ln-fort-washington",
  title: "7102 Sheaff Ln, Fort Washington",
  description:
    "Real estate photography of 7102 Sheaff Ln, a country home with a chef's kitchen, curved staircase and pool in Fort Washington, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-13",
      source: { system: "hdphotohub", siteId: 745900 },
    },
  ],

  address: "7102 Sheaff Ln, Fort Washington, PA",
  locality: "Fort Washington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7102 Sheaff Ln in September 2022.",
    "The photos show a home on landscaped grounds, a white chef's kitchen with a professional range and marble island, a curved staircase, a pool and a serene bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home and drive among mature trees"),
    image("main", "02-photo-02.jpg", "Landscaped grounds with hedges and a path"),
    image("main", "03-photo-03.jpg", "White kitchen with a marble island and pendants"),
    image("main", "04-photo-04.jpg", "Staircase with white railing"),
    image("main", "05-photo-05.jpg", "Curved staircase with a lantern"),
    image("main", "06-photo-06.jpg", "Professional range beneath a white hood"),
    image("main", "07-photo-07.jpg", "Pool and lawn surrounded by trees"),
    image("main", "08-photo-08.jpg", "Bedroom with grey walls and orange accents"),
  ],
};
