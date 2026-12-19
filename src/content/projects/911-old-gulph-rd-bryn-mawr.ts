import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/911-old-gulph-rd-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/911-old-gulph-rd-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/911-old-gulph-rd-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "911-old-gulph-rd-bryn-mawr",
  title: "911 Old Gulph Rd, Bryn Mawr",
  description:
    "911 Old Gulph Rd in Bryn Mawr — listing photography for Carol Ogelsby, June 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-09",
      source: { system: "hdphotohub", siteId: 279766 },
    },
  ],

  address: "911 Old Gulph Rd, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Carol Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Carol Ogelsby's listing in June 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "911 Old Gulph Rd, Bryn Mawr — photo 1"),
    image("main", "02-photo-02.jpg", "911 Old Gulph Rd, Bryn Mawr — photo 2"),
    image("main", "03-photo-03.jpg", "911 Old Gulph Rd, Bryn Mawr — photo 3"),
    image("main", "04-photo-04.jpg", "911 Old Gulph Rd, Bryn Mawr — photo 4"),
    image("main", "05-photo-05.jpg", "911 Old Gulph Rd, Bryn Mawr — photo 5"),
    image("main", "06-photo-06.jpg", "911 Old Gulph Rd, Bryn Mawr — photo 6"),
    image("main", "07-photo-07.jpg", "911 Old Gulph Rd, Bryn Mawr — photo 7"),
    image("main", "08-photo-08.jpg", "911 Old Gulph Rd, Bryn Mawr — photo 8"),
  ],
};
