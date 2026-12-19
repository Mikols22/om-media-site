import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/lower-level-new-hope-worthington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/lower-level-new-hope-worthington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/lower-level-new-hope-worthington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "lower-level-new-hope-worthington",
  title: "A Lower Level and Pantry — New Hope",
  description:
    "A lower-level bar with stone walls and barn doors, and a white butler's pantry, by Worthington & Shagen in New Hope.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-05",
      source: { system: "hdphotohub", siteId: 828957 },
    },
    {
      id: "s372456",
      label: "October 2021",
      date: "2021-10-27",
      source: { system: "hdphotohub", siteId: 372456 },
    },
    {
      id: "s457335",
      label: "January 2021",
      date: "2021-01-16",
      source: { system: "hdphotohub", siteId: 457335 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Worthington & Shagen",
      role: "Builder",
    },
  ],

  intro: [
    "Three visits to the same house: a basement turned into a bar and lounge with stone and black barn doors, and a pantry upstairs with glass-fronted cabinets.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Lower Level and Pantry — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A Lower Level and Pantry — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A Lower Level and Pantry — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A Lower Level and Pantry — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A Lower Level and Pantry — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A Lower Level and Pantry — New Hope — photo 6"),
    image("s372456", "01-photo-01.jpg", "A Lower Level and Pantry — New Hope — photo 1"),
    image("s372456", "02-photo-02.jpg", "A Lower Level and Pantry — New Hope — photo 2"),
    image("s372456", "03-photo-03.jpg", "A Lower Level and Pantry — New Hope — photo 3"),
    image("s372456", "04-photo-04.jpg", "A Lower Level and Pantry — New Hope — photo 4"),
    image("s372456", "05-photo-05.jpg", "A Lower Level and Pantry — New Hope — photo 5"),
    image("s372456", "06-photo-06.jpg", "A Lower Level and Pantry — New Hope — photo 6"),
    image("s457335", "01-photo-01.jpg", "A Lower Level and Pantry — New Hope — photo 1"),
    image("s457335", "02-photo-02.jpg", "A Lower Level and Pantry — New Hope — photo 2"),
    image("s457335", "03-photo-03.jpg", "A Lower Level and Pantry — New Hope — photo 3"),
    image("s457335", "04-photo-04.jpg", "A Lower Level and Pantry — New Hope — photo 4"),
    image("s457335", "05-photo-05.jpg", "A Lower Level and Pantry — New Hope — photo 5"),
    image("s457335", "06-photo-06.jpg", "A Lower Level and Pantry — New Hope — photo 6"),
  ],
};
