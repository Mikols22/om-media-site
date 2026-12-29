import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-wayne-march-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-wayne-march-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-wayne-march-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-wayne-march-2022",
  title: "A Classic Home with a Stone Fireplace — Wayne",
  description:
    "Photography of a classic Main Line home with a stone fireplace family room, a built-in kitchen and a wallpapered bath in Wayne, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-11",
      source: { system: "hdphotohub", siteId: 488299 },
    },
  ],

  locality: "Wayne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Wayne home in March 2022.",
    "The photos show a dining room off a white staircase, a kitchen with glass-front cabinets, a family room with a floor-to-ceiling stone fireplace and a bath with botanical wallpaper.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home set behind mature trees with a curving driveway"),
    image("main", "02-photo-02.jpg", "Dining room with wood floors beside a white staircase"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinetry, glass-front uppers and a breakfast table"),
    image("main", "04-photo-04.jpg", "Family room with a stone fireplace and French doors"),
    image("main", "05-photo-05.jpg", "Hallway with wood floors and a window seat"),
    image("main", "06-photo-06.jpg", "Bedroom with a pink armchair and wood dresser"),
    image("main", "07-photo-07.jpg", "Bathroom with green-and-white botanical wallpaper"),
    image("main", "08-photo-08.jpg", "Side of the home with a turret and garden beds"),
  ],
};
