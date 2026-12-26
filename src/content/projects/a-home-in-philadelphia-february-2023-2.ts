import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-february-2023-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-february-2023-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-february-2023-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-february-2023-2",
  title: "A Historic Brick Townhouse — Philadelphia",
  description:
    "Real estate photography of a historic brick townhouse in Philadelphia, PA, with a carved stone fireplace, tall windows and a brick garden patio, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-13",
      source: { system: "hdphotohub", siteId: 858023 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia townhouse in February 2023.",
    "The photos show a red-brick facade on a historic street, an ornate stone fireplace, light-filled rooms with tall windows, a built-in dressing room and a private brick patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Historic red-brick townhouses on a Philadelphia street"),
    image("main", "02-photo-02.jpg", "Ornate carved stone fireplace"),
    image("main", "03-photo-03.jpg", "Living room with a grey sofa and tall windows"),
    image("main", "04-photo-04.jpg", "Sitting area with tall windows and white armchairs"),
    image("main", "05-photo-05.jpg", "Dressing room with built-in wood shelving"),
    image("main", "06-photo-06.jpg", "Den with a TV and patterned rug"),
    image("main", "07-photo-07.jpg", "Fireplace mantel with damask wallpaper"),
    image("main", "08-photo-08.jpg", "Brick garden patio with French doors"),
  ],
};
