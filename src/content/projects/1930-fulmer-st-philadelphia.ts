import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1930-fulmer-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1930-fulmer-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1930-fulmer-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1930-fulmer-st-philadelphia",
  title: "1930 Fulmer St, Philadelphia",
  description:
    "Real estate photography of 1930 Fulmer St, a home with a wood-panelled lower level, a garden and a pergola-shaded yard in Philadelphia, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-20",
      source: { system: "hdphotohub", siteId: 2233436 },
    },
  ],

  address: "1930 Fulmer St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1930 Fulmer St in Philadelphia in May 2025.",
    "The photos show the home on a quiet street, a living room with a crystal chandelier, a bright room with patterned curtains, a panelled lower level and a landscaped backyard with a pergola.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home set back from a quiet street under blue sky"),
    image("main", "02-photo-02.jpg", "Hallway with blue patterned wallpaper and wood doors"),
    image("main", "03-photo-03.jpg", "Living room with a crystal chandelier and hardwood floors"),
    image("main", "04-photo-04.jpg", "Bright room with yellow patterned curtains and a ceiling fan"),
    image("main", "05-photo-05.jpg", "Lower level with wood panelling, a bar and stools"),
    image("main", "06-photo-06.jpg", "Laundry room with a utility sink and wall shelves"),
    image("main", "07-photo-07.jpg", "Backyard with a wooden pergola, garden beds and lawn"),
    image("main", "08-photo-08.jpg", "Side yard lawn with trimmed shrubs and the home behind"),
  ],
};
