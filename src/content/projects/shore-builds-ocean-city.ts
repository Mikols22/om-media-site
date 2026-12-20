import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shore-builds-ocean-city";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shore-builds-ocean-city/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shore-builds-ocean-city.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmqv01971000bjp04sei73f5m. */
export const project: Project = {
  slug: "shore-builds-ocean-city",
  title: "Shore Homes Taking Shape — Ocean City",
  description:
    "Construction photography of two McLaughlin Construction shore homes in Ocean City, NJ — open framing on one, finish carpentry and tile on the other.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "Framing",
      date: "2026-06-24",
      source: { system: "crm", projectId: "cmqv01971000bjp04sei73f5m" },
    },
    {
      id: "shoot-2",
      label: "Exterior",
      date: "2026-06-24",
      source: { system: "crm", projectId: "cmqv00p150001jp042jahdftf" },
    },
  ],

  locality: "Ocean City, NJ",

  industries: ["commercial"],
  services: ["Construction photography"],

  credits: [
    {
      name: "McLaughlin Construction",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed two McLaughlin Construction builds in Ocean City in June 2026: one in framing, one getting its trim, siding and tile.",
    "The set celebrates the crews and craftsmanship behind a shore house — layout on the plans, cedar shingles going up and the details that finish a home.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Framed covered porch looking toward the street"),
    image("main", "02-photo-02.jpg", "Roof framing and exposed rafters"),
    image("main", "03-photo-03.jpg", "Carpenter reviewing plans on site"),
    image("main", "04-photo-04.jpg", "Framed great room with windows set"),
    image("main", "05-photo-05.jpg", "Framed room with a wall of windows"),
    image("main", "06-photo-06.jpg", "Framed porch with a view of the neighbourhood"),
    image("main", "07-photo-07.jpg", "Interior wall framing in progress"),
    image("main", "08-photo-08.jpg", "Carpenter laying out a wall"),
    image("main", "09-photo-09.jpg", "Framed stair and second floor"),
    image("main", "10-photo-10.jpg", "Exterior of the framed shore house"),
    image("shoot-2", "01-photo-01.jpg", "Custom bracket detail on new siding"),
    image("shoot-2", "02-photo-02.jpg", "Worker installing trim on the house"),
    image("shoot-2", "03-photo-03.jpg", "Fresh shingle siding and white trim"),
    image("shoot-2", "04-photo-04.jpg", "Carpenter cutting trim with a mitre saw"),
    image("shoot-2", "05-photo-05.jpg", "Room with new drywall and windows"),
    image("shoot-2", "06-photo-06.jpg", "Tile samples laid out for the bath"),
    image("shoot-2", "07-photo-07.jpg", "White and blue tile installation"),
    image("shoot-2", "08-photo-08.jpg", "Arched panel and trim detail"),
    image("shoot-2", "09-photo-09.jpg", "Window trim with wood panelling"),
    image("shoot-2", "10-photo-10.jpg", "Finished shore house with porches"),
  ],
};
