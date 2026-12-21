import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/401-w-allens-ln-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/401-w-allens-ln-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/401-w-allens-ln-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "401-w-allens-ln-philadelphia",
  title: "401 W Allens Ln, Philadelphia",
  description:
    "Real estate photography of 401 W Allens Ln, a storybook stone home with a turret, walled courtyard and lush woodland gardens in Philadelphia, PA, listed by Rob Lamb and Associates and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-05",
      source: { system: "hdphotohub", siteId: 2187554 },
    },
  ],

  address: "401 W Allens Ln, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rob Lamb and Associates",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 401 W Allens Ln in Philadelphia in May 2025.",
    "The photos show a stone house with a pointed turret, a walled courtyard with a blue door, flowering azaleas and densely planted gardens under mature trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Leafy lawn and gardens beneath tall trees"),
    image("main", "02-photo-02.jpg", "Stone courtyard wall with a blue door and climbing greenery"),
    image("main", "03-photo-03.jpg", "Blue garage door framed by pink azaleas"),
    image("main", "04-photo-04.jpg", "Lush woodland garden with layered greenery"),
    image("main", "05-photo-05.jpg", "Aerial view of the home among dense trees"),
    image("main", "06-photo-06.jpg", "Stone home with a pointed turret seen through the garden"),
    image("main", "07-photo-07.jpg", "Garden path with a sculpture beneath tall trees"),
    image("main", "08-photo-08.jpg", "Stone turret with flowering shrubs in the foreground"),
  ],
};
