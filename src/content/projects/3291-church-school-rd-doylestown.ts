import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3291-church-school-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3291-church-school-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3291-church-school-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3291-church-school-rd-doylestown",
  title: "3291 Church School Rd, Doylestown",
  description:
    "Real estate photography of 3291 Church School Rd, a stone farmhouse on open farmland with a patio and garden cottage in Doylestown, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-10",
      source: { system: "hdphotohub", siteId: 363773 },
    },
  ],

  address: "3291 Church School Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in September 2021. The photos pair a classic stone farmhouse and ivy-covered garden cottage with a stone patio and sweeping aerial views of golden fields.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ivy-covered garden cottage with a pale blue door"),
    image("main", "02-photo-02.jpg", "Bathroom with a tiled walk-in shower and double vanity"),
    image("main", "03-photo-03.jpg", "Bathroom vanity with a round mirror and stone accent wall"),
    image("main", "04-photo-04.jpg", "Stone patio with outdoor dining furniture beside the house"),
    image("main", "05-photo-05.jpg", "Aerial view of golden fields stretching to the horizon"),
    image("main", "06-photo-06.jpg", "Stone farmhouse with a porch set among mature trees"),
    image("main", "07-photo-07.jpg", "Aerial view of the farmhouse grounds bordered by fields and woods"),
    image("main", "08-photo-08.jpg", "Aerial view of a harvested field and surrounding countryside"),
  ],
};
