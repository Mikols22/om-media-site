import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/26-creek-run-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/26-creek-run-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/26-creek-run-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "26-creek-run-rd-new-hope",
  title: "26 Creek Run Rd, New Hope",
  description:
    "Real estate photography of 26 Creek Run Rd, a modern farmhouse with a coffered study, sunlit dining room and spa-like bath in New Hope, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-27",
      source: { system: "hdphotohub", siteId: 351515 },
    },
  ],

  address: "26 Creek Run Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this New Hope listing in August 2021. Standouts include a living room with a fireplace and statement pendant, a coffered-ceiling study, a dining room wrapped in windows, a freestanding soaking tub and a lower-level media lounge.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a fireplace, French doors and a woven statement pendant"),
    image("main", "02-photo-02.jpg", "Home office with a coffered ceiling, glass doors and built-in shelves"),
    image("main", "03-photo-03.jpg", "Dining room with a white table and walls of windows"),
    image("main", "04-photo-04.jpg", "Lower-level kitchenette with dark cabinetry and wood-look floors"),
    image("main", "05-photo-05.jpg", "Bathroom with a freestanding soaking tub and floating vanity"),
    image("main", "06-photo-06.jpg", "Media lounge with white sectional sofas and a wood accent wall"),
    image("main", "07-photo-07.jpg", "Bedroom with white bedding and matching table lamps"),
    image("main", "08-photo-08.jpg", "Grey farmhouse-style home with a three-car garage and lawn"),
  ],
};
