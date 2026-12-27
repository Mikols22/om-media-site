import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/19-valley-view-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/19-valley-view-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/19-valley-view-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "19-valley-view-rd-philadelphia",
  title: "19 Valley View Rd, Philadelphia",
  description:
    "Real estate photography of 19 Valley View Rd, a new stone-and-shingle home with an open kitchen in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2022",
      date: "2022-12-13",
      source: { system: "hdphotohub", siteId: 806205 },
    },
  ],

  address: "19 Valley View Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 19 Valley View Rd in December 2022.",
    "The photos show a stone-and-shingle exterior on a green lawn, wide-plank wood floors, a white kitchen with a dark island and aerial views of the setting.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-and-shingle home with a green front lawn"),
    image("main", "02-photo-02.jpg", "Living room with wood floors and a fireplace"),
    image("main", "03-photo-03.jpg", "White kitchen with a dark island and exposed beams"),
    image("main", "04-photo-04.jpg", "Open kitchen and living area with wood floors"),
    image("main", "05-photo-05.jpg", "Upstairs hall with white railing"),
    image("main", "06-photo-06.jpg", "Bathroom with a double vanity and grey tile"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and its lawn"),
    image("main", "08-photo-08.jpg", "Aerial view of the home in its neighborhood"),
  ],
};
