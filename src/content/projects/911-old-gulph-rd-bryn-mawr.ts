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
    "Real estate photography of 911 Old Gulph Rd, a stone-and-shingle ranch surrounded by mature gardens in Bryn Mawr, PA, listed by Carol Ogelsby.",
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
    "OM Media photographed 911 Old Gulph Rd in Bryn Mawr in June 2021.",
    "Aerial views of the gardened grounds, a wood-panelled dining room, a coral-red kitchen and a long covered porch stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial of the ranch home nestled among mature gardens"),
    image("main", "02-photo-02.jpg", "Aerial of clipped hedges and lawn beside the roofline"),
    image("main", "03-photo-03.jpg", "Stone path winding through garden beds to the house"),
    image("main", "04-photo-04.jpg", "Dining room with wood panelling and a wall of windows"),
    image("main", "05-photo-05.jpg", "Bathroom with a glass shower and white fixtures"),
    image("main", "06-photo-06.jpg", "Kitchen with coral-red cabinets and a white range"),
    image("main", "07-photo-07.jpg", "Long ranch home across a green lawn"),
    image("main", "08-photo-08.jpg", "Covered porch with a white ceiling overlooking the garden"),
  ],
};
