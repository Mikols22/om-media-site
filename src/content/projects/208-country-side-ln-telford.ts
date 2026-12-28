import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/208-country-side-ln-telford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/208-country-side-ln-telford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/208-country-side-ln-telford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "208-country-side-ln-telford",
  title: "208 Country Side Ln, Telford",
  description:
    "Real estate photography of 208 Country Side Ln, a colonial with a red garage door and an open floor plan in Telford, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-23",
      source: { system: "hdphotohub", siteId: 630228 },
    },
  ],

  address: "208 Country Side Ln, Telford, PA",
  locality: "Telford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 208 Country Side Ln in June 2022.",
    "The photos show a colonial framed by a red-leaf tree, a two-story living room with an open stair, a white kitchen, a breakfast nook with French doors and a fireplace sitting room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with a red garage door and a red-leaf tree"),
    image("main", "02-photo-02.jpg", "Two-story living room with an open staircase"),
    image("main", "03-photo-03.jpg", "White kitchen with a pendant light"),
    image("main", "04-photo-04.jpg", "Breakfast area with French doors and a chandelier"),
    image("main", "05-photo-05.jpg", "Sitting room with a fireplace and ceiling fan"),
    image("main", "06-photo-06.jpg", "Room with a pass-through window and closet"),
    image("main", "07-photo-07.jpg", "Hallway with white doors and grey floors"),
    image("main", "08-photo-08.jpg", "Rear of the home and backyard tree"),
  ],
};
