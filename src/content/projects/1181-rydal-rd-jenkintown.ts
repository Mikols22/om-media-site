import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1181-rydal-rd-jenkintown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1181-rydal-rd-jenkintown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1181-rydal-rd-jenkintown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1181-rydal-rd-jenkintown",
  title: "1181 Rydal Rd, Jenkintown",
  description:
    "Real estate photography of 1181 Rydal Rd, a fieldstone Tudor with an outdoor fireplace and garden patios in Jenkintown, PA, listed by Ryan Cortez and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-16",
      source: { system: "hdphotohub", siteId: 972674 },
    },
  ],

  address: "1181 Rydal Rd, Jenkintown, PA",
  locality: "Jenkintown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Jenkintown listing in May 2023.",
    "The photos show a stone Tudor surrounded by flowering gardens, a covered stone porch with seating, a patio with a tall brick outdoor fireplace and umbrella dining on the lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone Tudor home with flowering trees"),
    image("main", "02-photo-02.jpg", "Garden lawn with Adirondack chairs"),
    image("main", "03-photo-03.jpg", "Covered stone porch with seating and lantern"),
    image("main", "04-photo-04.jpg", "Stone home with garden beds and lawn"),
    image("main", "05-photo-05.jpg", "Patio with brick outdoor fireplace and umbrella"),
    image("main", "06-photo-06.jpg", "Stone house with outdoor fireplace and fence"),
    image("main", "07-photo-07.jpg", "Flagstone patio dining under an umbrella"),
    image("main", "08-photo-08.jpg", "Brick chimney and stone gables"),
  ],
};
