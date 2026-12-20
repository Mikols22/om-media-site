import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/model-home-west-chester-ryan-homes";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/model-home-west-chester-ryan-homes/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/model-home-west-chester-ryan-homes.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "model-home-west-chester-ryan-homes",
  title: "A Classic Colonial — West Chester",
  description:
    "Home photography for Ryan Homes in West Chester, PA — a brick colonial with a front porch, cherry kitchen, sunroom and bedrooms.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-02",
      source: { system: "hdphotohub", siteId: 308099 },
    },
  ],

  locality: "West Chester, PA",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this West Chester home for Ryan Homes.",
    "A brick colonial on a deep green lawn, a warm cherry kitchen, a bright sunroom and cosy bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial on a wide green lawn"),
    image("main", "02-photo-02.jpg", "Front porch with rocking chairs and bunting"),
    image("main", "03-photo-03.jpg", "Rear of the home and lawn"),
    image("main", "04-photo-04.jpg", "Cherry kitchen with granite and stainless appliances"),
    image("main", "05-photo-05.jpg", "Sunroom with a dining set"),
    image("main", "06-photo-06.jpg", "Bedroom with a sleigh bed"),
    image("main", "07-photo-07.jpg", "Sunroom lounge with white sofas"),
    image("main", "08-photo-08.jpg", "Blue accent chair and throw"),
  ],
};
