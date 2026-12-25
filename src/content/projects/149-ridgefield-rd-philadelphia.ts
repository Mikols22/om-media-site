import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/149-ridgefield-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/149-ridgefield-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/149-ridgefield-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "149-ridgefield-rd-philadelphia",
  title: "149 Ridgefield Rd, Philadelphia",
  description:
    "Real estate photography of 149 Ridgefield Rd, a brick home with a finished basement and fenced backyard in Philadelphia, PA, listed by Mary Mazza and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-26",
      source: { system: "hdphotohub", siteId: 1025867 },
    },
  ],

  address: "149 Ridgefield Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in June 2023.",
    "The photos show a brick exterior, a living room with an electric fireplace, a kitchen island with stools, a finished lower level, tidy bedrooms and a green backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick home exterior with stone steps"),
    image("main", "02-photo-02.jpg", "Living room with electric fireplace and TV"),
    image("main", "03-photo-03.jpg", "Bathroom with white shelving and vanity"),
    image("main", "04-photo-04.jpg", "Kitchen with island and pendant lights"),
    image("main", "05-photo-05.jpg", "Finished basement with seating area"),
    image("main", "06-photo-06.jpg", "Bedroom with TV and dresser"),
    image("main", "07-photo-07.jpg", "Bedroom with grey bedding and chandelier"),
    image("main", "08-photo-08.jpg", "Fenced backyard with lawn and garden bed"),
  ],
};
