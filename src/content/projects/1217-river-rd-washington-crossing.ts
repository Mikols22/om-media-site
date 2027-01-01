import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1217-river-rd-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1217-river-rd-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1217-river-rd-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1217-river-rd-washington-crossing",
  title: "1217 River Rd, Washington Crossing",
  description:
    "Real estate photography of 1217 River Rd, a shingle-style home with a fireplace family room and large deck on a wooded lot in Washington Crossing, PA, listed by Jay Spaziano.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-26",
      source: { system: "hdphotohub", siteId: 248994 },
    },
  ],

  address: "1217 River Rd, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1217 River Rd in Washington Crossing in April 2021.",
    "A shingle-style facade with turret details, a family room with a fireplace, a white kitchen with a stainless range and a rear deck over a wide lawn stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Shingle-style home with gables and a front porch"),
    image("main", "02-photo-02.jpg", "Family room with leather seating and a fireplace"),
    image("main", "03-photo-03.jpg", "White kitchen with a stainless range and hood"),
    image("main", "04-photo-04.jpg", "Bathroom with a glass-enclosed tiled shower"),
    image("main", "05-photo-05.jpg", "Bathroom with a dark vanity and window"),
    image("main", "06-photo-06.jpg", "Rear of the home with a large deck over the lawn"),
    image("main", "07-photo-07.jpg", "Sitting room with a fireplace and glass doors"),
    image("main", "08-photo-08.jpg", "Kitchen with a white range and glass doors"),
  ],
};
