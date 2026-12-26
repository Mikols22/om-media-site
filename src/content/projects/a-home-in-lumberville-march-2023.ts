import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lumberville-march-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lumberville-march-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lumberville-march-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lumberville-march-2023",
  title: "A Charming Country Retreat — Lumberville",
  description:
    "Real estate photography of a gated country home in Lumberville, PA, with a beamed living room, a wallpapered dining room and a garden porch, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-30",
      source: { system: "hdphotohub", siteId: 906898 },
    },
  ],

  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lumberville home in March 2023.",
    "The photos show a gated drive, a dining room with botanical wallpaper, a beamed living room full of character, a covered porch over the garden and a canopy bedroom under a sloped ceiling.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Gated drive leading to the home among trees in Lumberville"),
    image("main", "02-photo-02.jpg", "Sitting room with an armchair and hardwood floors"),
    image("main", "03-photo-03.jpg", "Dining room with a long wood table and botanical wallpaper"),
    image("main", "04-photo-04.jpg", "Bathroom with a patterned shower curtain"),
    image("main", "05-photo-05.jpg", "Vanity with decorative mirrors"),
    image("main", "06-photo-06.jpg", "Covered porch with stairs down to the garden"),
    image("main", "07-photo-07.jpg", "Beamed living room with eclectic furnishings"),
    image("main", "08-photo-08.jpg", "Bedroom with a draped canopy under a sloped ceiling"),
  ],
};
