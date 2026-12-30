import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2500-three-mile-run-rd-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2500-three-mile-run-rd-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2500-three-mile-run-rd-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2500-three-mile-run-rd-perkasie",
  title: "2500 Three Mile Run Rd, Perkasie",
  description:
    "Real estate photography of 2500 Three Mile Run Rd, a stone farmhouse with a converted barn and gardens in Perkasie, PA, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-02",
      source: { system: "hdphotohub", siteId: 409970 },
    },
  ],

  address: "2500 Three Mile Run Rd, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2500 Three Mile Run Rd for Dana Lansing in November 2021. The listing shows a fieldstone farmhouse with a red bank barn, a converted barn interior with soaring timber beams, a screened porch and a patio framed by autumn gardens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Fieldstone farmhouse with a tall chimney on a sunny lawn"),
    image("main", "02-photo-02.jpg", "Red barn with a lantern post and autumn shrubs"),
    image("main", "03-photo-03.jpg", "Patio with dining sets behind the stone farmhouse"),
    image("main", "04-photo-04.jpg", "Converted barn interior with a stone wall and timber stair"),
    image("main", "05-photo-05.jpg", "Barn loft bedroom under exposed timber beams"),
    image("main", "06-photo-06.jpg", "Screened porch with a dining table and wicker seating"),
    image("main", "07-photo-07.jpg", "Rear of the stone farmhouse with a patio and garden"),
    image("main", "08-photo-08.jpg", "Aerial view of the red barn and gardens"),
  ],
};
