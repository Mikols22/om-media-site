import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/31-orange-ave-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/31-orange-ave-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/31-orange-ave-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "31-orange-ave-ambler",
  title: "31 Orange Ave, Ambler",
  description:
    "Real estate photography of 31 Orange Ave, a freshly renovated twin home with new floors and a fenced yard in Ambler, PA, listed by Katy Keyes and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-03",
      source: { system: "hdphotohub", siteId: 409751 },
    },
  ],

  address: "31 Orange Ave, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 31 Orange Ave for Katy Keyes in November 2021. The listing shows bright grey-and-white rooms with new wood-look floors, a renovated staircase and a newly fenced backyard behind a home with a blue front door.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Room with grey walls, a triple window and new floors"),
    image("main", "02-photo-02.jpg", "Hallway with white double doors and wood-look floors"),
    image("main", "03-photo-03.jpg", "Room with a door to the yard and new flooring"),
    image("main", "04-photo-04.jpg", "Open room with a staircase and wood-look floors"),
    image("main", "05-photo-05.jpg", "Rear of the home with a new privacy fence"),
    image("main", "06-photo-06.jpg", "Fenced backyard ready for a garden"),
    image("main", "07-photo-07.jpg", "Side yard with a new fence and a mature tree"),
    image("main", "08-photo-08.jpg", "Front porch with a blue door"),
  ],
};
