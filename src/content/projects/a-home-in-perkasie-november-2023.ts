import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-perkasie-november-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-perkasie-november-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-perkasie-november-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-perkasie-november-2023",
  title: "A Wooded Retreat with a Red Front Door — Perkasie",
  description:
    "Real estate photography of a wooded retreat with a red front door and beamed interiors in Perkasie, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-14",
      source: { system: "hdphotohub", siteId: 1205228 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Perkasie home in November 2023.",
    "The photos show the home set among autumn woods, a red front door, a beamed kitchen, open rooms with dark wood floors, a spiral staircase, a bath with bold patterned wallpaper and a covered porch.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among autumn woods"),
    image("main", "02-photo-02.jpg", "Entry with a red front door"),
    image("main", "03-photo-03.jpg", "Kitchen with wood beams and dark floors"),
    image("main", "04-photo-04.jpg", "Open room with dark wood floors"),
    image("main", "05-photo-05.jpg", "Room with a spiral staircase"),
    image("main", "06-photo-06.jpg", "Bathroom with bold patterned wallpaper"),
    image("main", "07-photo-07.jpg", "Covered porch with red accents"),
    image("main", "08-photo-08.jpg", "Aerial view of the property in the woods"),
  ],
};
