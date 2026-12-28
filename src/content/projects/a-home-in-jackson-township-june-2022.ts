import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-jackson-township-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-jackson-township-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-jackson-township-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-jackson-township-june-2022",
  title: "A Brick Colonial on Open Acreage — Jackson Township",
  description:
    "Interior and exterior photography of a brick colonial on a wide, tree-lined property in Jackson Township, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-24",
      source: { system: "hdphotohub", siteId: 624490 },
    },
  ],

  locality: "Jackson Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Jackson Township home in June 2022.",
    "The photos show a brick colonial across a broad lawn, a backyard pool, a living room with leather seating, a kitchen open to dining, a two-story foyer and a spa tub under an arched window.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial across a wide lawn"),
    image("main", "02-photo-02.jpg", "Backyard with an above-ground pool"),
    image("main", "03-photo-03.jpg", "Broad lawn bordered by trees"),
    image("main", "04-photo-04.jpg", "Living room with a leather sofa and patterned rug"),
    image("main", "05-photo-05.jpg", "Kitchen and dining area with tile floors"),
    image("main", "06-photo-06.jpg", "Two-story foyer with a chandelier"),
    image("main", "07-photo-07.jpg", "Bathroom with a jetted tub under an arched window"),
    image("main", "08-photo-08.jpg", "Dining room with patterned wallpaper and a landscape painting"),
  ],
};
