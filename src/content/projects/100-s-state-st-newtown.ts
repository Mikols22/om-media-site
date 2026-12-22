import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/100-s-state-st-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/100-s-state-st-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/100-s-state-st-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "100-s-state-st-newtown",
  title: "100 S State St, Newtown",
  description:
    "Real estate photography of 100 S State St and its historic surroundings in Newtown, PA, listed by Madeline Jones and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-27",
      source: { system: "hdphotohub", siteId: 1754008 },
    },
  ],

  address: "100 S State St, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 100 S State St in September 2024.",
    "The photos capture Newtown's historic streetscape — brick and clapboard homes, classic front doors and porches, flag-lined walks and old-fashioned street lamps.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Historic brick home with a front porch on a tree-lined street"),
    image("main", "02-photo-02.jpg", "Gray clapboard home with a front walk and lamppost"),
    image("main", "03-photo-03.jpg", "Black front door with a wreath framed by white trim and stone steps"),
    image("main", "04-photo-04.jpg", "Brick cottage with a white gabled porch"),
    image("main", "05-photo-05.jpg", "White cottage beneath a large tree"),
    image("main", "06-photo-06.jpg", "Old-fashioned street lamp on a brick sidewalk at golden hour"),
    image("main", "07-photo-07.jpg", "Porch with an American flag and white railings"),
    image("main", "08-photo-08.jpg", "Brick walkway beside a historic building with an American flag and sign"),
  ],
};
