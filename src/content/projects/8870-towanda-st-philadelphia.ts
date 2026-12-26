import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8870-towanda-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8870-towanda-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8870-towanda-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8870-towanda-st-philadelphia",
  title: "8870 Towanda St, Philadelphia",
  description:
    "Real estate photography of 8870 Towanda St, a storybook stone home with wisteria and a sweeping lawn in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-20",
      source: { system: "hdphotohub", siteId: 939700 },
    },
  ],

  address: "8870 Towanda St, Philadelphia, PA",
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
    "OM Media photographed 8870 Towanda St in April 2023.",
    "The listing shows a sunrise aerial over the wooded neighbourhood, a stone home draped in wisteria on a broad lawn, a bright breakfast room and a calm mint-green bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Sunrise aerial view over the wooded neighbourhood"),
    image("main", "02-photo-02.jpg", "Stone pillars and a garden wall along the property"),
    image("main", "03-photo-03.jpg", "Stone home with gables set back on a sweeping lawn"),
    image("main", "04-photo-04.jpg", "Window with a planter box of greenery"),
    image("main", "05-photo-05.jpg", "Bright breakfast room with arched windows and a table"),
    image("main", "06-photo-06.jpg", "White bathroom with a window"),
    image("main", "07-photo-07.jpg", "Stone home with blooming wisteria across the facade"),
    image("main", "08-photo-08.jpg", "Mint-green bedroom with white bedding and built-in shelves"),
  ],
};
