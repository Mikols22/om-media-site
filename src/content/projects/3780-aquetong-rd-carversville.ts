import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3780-aquetong-rd-carversville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3780-aquetong-rd-carversville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3780-aquetong-rd-carversville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3780-aquetong-rd-carversville",
  title: "3780 Aquetong Rd, Carversville",
  description:
    "Real estate photography of 3780 Aquetong Rd, a grey colonial farmhouse with a red door, built-in bookcases and a black-and-white tiled kitchen in Carversville, PA, listed by Doug Pearson. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-09",
      source: { system: "hdphotohub", siteId: 207928 },
    },
  ],

  address: "3780 Aquetong Rd, Carversville, PA",
  locality: "Carversville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Doug Pearson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3780 Aquetong Rd for Doug Pearson in February 2021.",
    "The photos show a living room lined with bookshelves and a fireplace, an open kitchen with hexagon tile floors and a cheerful red front door.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Grey colonial farmhouse with a red front door in the snow"),
    image("main", "02-photo-02.jpg", "Living room with built-in bookcases, a fireplace and leather seating"),
    image("main", "03-photo-03.jpg", "Open living and kitchen area with a fireplace"),
    image("main", "04-photo-04.jpg", "Kitchen with black-framed windows and hexagon tile floor"),
    image("main", "05-photo-05.jpg", "Staircase beside a hanging tapestry and candle sconce"),
    image("main", "06-photo-06.jpg", "Bathroom with white subway tile and a pedestal sink"),
    image("main", "07-photo-07.jpg", "Kitchen corner with a framed clock and fireplace"),
    image("main", "08-photo-08.jpg", "Red front door flanked by white-trimmed windows"),
  ],
};
