import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/long-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/long-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/long-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "long-ln-doylestown",
  title: "Long Ln, Doylestown",
  description:
    "Aerial land photography of open farmland on Long Ln in Doylestown, PA, listed by Jay Spaziano.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-20",
      source: { system: "hdphotohub", siteId: 251669 },
    },
  ],

  address: "Long Ln, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed the Long Ln land in Doylestown in April 2021.",
    "Drone views show broad tilled fields, hedgerows and the surrounding Bucks County countryside in early spring.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial of open farm fields under a blue sky"),
    image("main", "02-photo-02.jpg", "Aerial of fields divided by hedgerows"),
    image("main", "03-photo-03.jpg", "Wide aerial over the fields to the horizon"),
    image("main", "04-photo-04.jpg", "Aerial of tilled fields beside woodland"),
    image("main", "05-photo-05.jpg", "Aerial of the farmland edged by trees"),
    image("main", "06-photo-06.jpg", "Drone view across fields toward distant hills"),
    image("main", "07-photo-07.jpg", "Aerial of fields beside a farm complex"),
    image("main", "08-photo-08.jpg", "Aerial of a tilled field and green lawn"),
  ],
};
