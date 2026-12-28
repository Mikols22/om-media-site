import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-conshohocken-july-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-conshohocken-july-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-conshohocken-july-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-conshohocken-july-2022",
  title: "A Garden Townhome — Conshohocken",
  description:
    "Interior and exterior photography of a townhome with a white kitchen and a pergola garden in Conshohocken, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-19",
      source: { system: "hdphotohub", siteId: 663476 },
    },
  ],

  locality: "Conshohocken, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Conshohocken townhome in July 2022.",
    "The photos show a cream-sided home among trees, a white kitchen with stainless appliances, a coffered-ceiling bedroom and a pergola wrapped in roses.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the townhomes and back patios"),
    image("main", "02-photo-02.jpg", "Cream-sided townhome with a parking court"),
    image("main", "03-photo-03.jpg", "Side of the townhome among mature trees"),
    image("main", "04-photo-04.jpg", "Garden path beneath a large tree"),
    image("main", "05-photo-05.jpg", "White kitchen with stainless appliances and tile floors"),
    image("main", "06-photo-06.jpg", "Living room with a grey sofa and ceiling fan"),
    image("main", "07-photo-07.jpg", "Bedroom with a coffered white ceiling"),
    image("main", "08-photo-08.jpg", "Pergola with climbing pink roses"),
  ],
};
