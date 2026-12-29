import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8729-montgomery-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8729-montgomery-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8729-montgomery-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8729-montgomery-ave-wyndmoor",
  title: "8729 Montgomery Ave, Wyndmoor",
  description:
    "Real estate photography of 8729 Montgomery Ave, a stone-and-shingle home with a vivid green library, stone archways and patio gardens in Wyndmoor, PA, listed by Kim Whetzel. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-14",
      source: { system: "hdphotohub", siteId: 532614 },
    },
  ],

  address: "8729 Montgomery Ave, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8729 Montgomery Ave in April 2022.",
    "Standouts include a library with emerald walls and rich wood built-ins, wallpapered rooms full of character and a stone-arched porch opening to a garden patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home set behind lush landscaping and mature trees"),
    image("main", "02-photo-02.jpg", "Driveway leading to a two-car garage beneath a shingled gable"),
    image("main", "03-photo-03.jpg", "Library with emerald green walls, wood built-ins and patterned armchairs"),
    image("main", "04-photo-04.jpg", "Powder room with teal floral wallpaper and a pedestal sink"),
    image("main", "05-photo-05.jpg", "Bathroom with a tub and window"),
    image("main", "06-photo-06.jpg", "Bedroom with striped walls, framed art and an antique vanity"),
    image("main", "07-photo-07.jpg", "Stone archway framing a patio and wooded garden"),
    image("main", "08-photo-08.jpg", "Stone lower level with a terrace and garden seating"),
  ],
};
