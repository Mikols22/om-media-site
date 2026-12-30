import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1215-yardley-morrisville-rd-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1215-yardley-morrisville-rd-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1215-yardley-morrisville-rd-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1215-yardley-morrisville-rd-yardley",
  title: "1215 Yardley Morrisville Rd, Yardley",
  description:
    "Real estate photography of 1215 Yardley Morrisville Rd, a ranch home with a garage and a garden shed on a large lot in Yardley, PA, listed by Madeline Jones and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-19",
      source: { system: "hdphotohub", siteId: 424337 },
    },
  ],

  address: "1215 Yardley Morrisville Rd, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1215 Yardley Morrisville Rd for Madeline Jones in November 2021. The listing shows a ranch home among red autumn trees, a kitchen with white cabinets and an island, and a bath with a soaking tub and hexagon tile floor.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home on a lawn framed by red autumn trees"),
    image("main", "02-photo-02.jpg", "Two-car garage at sunset"),
    image("main", "03-photo-03.jpg", "Backyard with a red garden shed and a woodpile"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets and a beadboard island"),
    image("main", "05-photo-05.jpg", "Kitchen with a wood island beside a stone wall"),
    image("main", "06-photo-06.jpg", "Bathroom with a dark counter, soaking tub and hexagon tile floor"),
    image("main", "07-photo-07.jpg", "White soaking tub"),
    image("main", "08-photo-08.jpg", "Room in progress with green moisture-resistant drywall"),
  ],
};
