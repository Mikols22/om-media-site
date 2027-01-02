import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-riegelsville-april-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-riegelsville-april-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-riegelsville-april-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-riegelsville-april-2021",
  title: "A Storybook Cottage in the Woods — Riegelsville",
  description:
    "Photography of a storybook-style cottage with stone details, wood trim and wooded grounds with garden beds in Riegelsville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-01",
      source: { system: "hdphotohub", siteId: 225931 },
    },
  ],

  locality: "Riegelsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Riegelsville home in April 2021.",
    "The photos capture its steeply pitched cottage roofline, warm wood doors and trim inside, and aerial views of the wooded lot and gardens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Storybook-style cottage with a steep roofline surrounded by woods"),
    image("main", "02-photo-02.jpg", "Bathroom with a dark vanity, wood-framed glass doors and tile floor"),
    image("main", "03-photo-03.jpg", "Bedroom with a ceiling fan, white bedding and wood trim"),
    image("main", "04-photo-04.jpg", "Bright bathroom with a pedestal sink and a warm wood door"),
    image("main", "05-photo-05.jpg", "Stone walls and a wooden lattice trellis beside the house"),
    image("main", "06-photo-06.jpg", "Aerial view of a landscaped stone feature and lawn in the woods"),
    image("main", "07-photo-07.jpg", "Cottage and outbuildings with fenced garden plots seen across the lawn"),
    image("main", "08-photo-08.jpg", "Aerial view of a large circular garden bed on the grounds"),
  ],
};
