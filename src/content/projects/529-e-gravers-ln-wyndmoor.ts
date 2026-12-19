import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/529-e-gravers-ln-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/529-e-gravers-ln-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/529-e-gravers-ln-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "529-e-gravers-ln-wyndmoor",
  title: "529 E Gravers Ln, Wyndmoor",
  description:
    "A Victorian in Wyndmoor with colourful rooms, a vaulted kitchen and family room, and a garden with a pergola built from tree branches.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-08-31",
      source: { system: "hdphotohub", siteId: 744735 },
    },
    {
      id: "s638527",
      label: "June 2022",
      date: "2022-06-29",
      source: { system: "hdphotohub", siteId: 638527 },
    },
  ],

  address: "529 E Gravers Ln, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A Victorian house with a lot of personality — a red study, a green bedroom, a panelled stair — and a renovated vaulted kitchen and family room at the back. The garden, with its branch-built pergola, is a world of its own.",
  ],

  images: [
    image("main", "01-front.jpg", "The Victorian among its gardens"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-kitchen-and-family.jpg", "The kitchen and family room"),
    image("main", "04-study.jpg", "The study in red"),
    image("main", "05-stair.jpg", "The panelled stair"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-bedroom.jpg", "A bedroom in green"),
    image("main", "08-pergola.jpg", "The timber pergola"),
    image("main", "09-house.jpg", "The house from the garden"),
    image("main", "10-garden.jpg", "The back garden"),
    image("s638527", "01-photo-01.jpg", "529 E Gravers Ln, Wyndmoor — photo 1"),
    image("s638527", "02-photo-02.jpg", "529 E Gravers Ln, Wyndmoor — photo 2"),
    image("s638527", "03-photo-03.jpg", "529 E Gravers Ln, Wyndmoor — photo 3"),
    image("s638527", "04-photo-04.jpg", "529 E Gravers Ln, Wyndmoor — photo 4"),
    image("s638527", "05-photo-05.jpg", "529 E Gravers Ln, Wyndmoor — photo 5"),
    image("s638527", "06-photo-06.jpg", "529 E Gravers Ln, Wyndmoor — photo 6"),
    image("s638527", "07-photo-07.jpg", "529 E Gravers Ln, Wyndmoor — photo 7"),
    image("s638527", "08-photo-08.jpg", "529 E Gravers Ln, Wyndmoor — photo 8"),
  ],
};
