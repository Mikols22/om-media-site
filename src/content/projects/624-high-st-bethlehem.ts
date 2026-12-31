import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/624-high-st-bethlehem";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/624-high-st-bethlehem/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/624-high-st-bethlehem.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "624-high-st-bethlehem",
  title: "624 High St, Bethlehem",
  description:
    "Real estate photography of 624 High St, a white Victorian with bay windows and deep gardens in Bethlehem, PA, listed by Sky Kiziltug and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-06",
      source: { system: "hdphotohub", siteId: 302404 },
    },
  ],

  address: "624 High St, Bethlehem, PA",
  locality: "Bethlehem, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Bethlehem listing in July 2021. Aerial and ground views show a crisp white Victorian with gables, columns and bay windows on a leafy street, with a long garden lawn behind.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the neighbourhood rooftops and trees"),
    image("main", "02-photo-02.jpg", "Aerial view of the street of historic homes"),
    image("main", "03-photo-03.jpg", "Aerial view of the white Victorian among trees"),
    image("main", "04-photo-04.jpg", "White Victorian with a front porch on High St"),
    image("main", "05-photo-05.jpg", "Columned porch and gable of the white Victorian"),
    image("main", "06-photo-06.jpg", "Bay windows and side porch"),
    image("main", "07-photo-07.jpg", "Rear of the house with a long garden lawn"),
    image("main", "08-photo-08.jpg", "Back of the Victorian with gables and garden"),
  ],
};
