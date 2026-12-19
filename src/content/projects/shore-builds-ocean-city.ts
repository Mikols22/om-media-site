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
    "Two McLaughlin Construction houses in Ocean City — one in framing, one getting its trim and siding.",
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
    "Progress coverage of two builds on the same day: the bones of one house and the skin of the other.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Shore Homes Taking Shape — Ocean City — photo 1"),
    image("main", "02-photo-02.jpg", "Shore Homes Taking Shape — Ocean City — photo 2"),
    image("main", "03-photo-03.jpg", "Shore Homes Taking Shape — Ocean City — photo 3"),
    image("main", "04-photo-04.jpg", "Shore Homes Taking Shape — Ocean City — photo 4"),
    image("main", "05-photo-05.jpg", "Shore Homes Taking Shape — Ocean City — photo 5"),
    image("main", "06-photo-06.jpg", "Shore Homes Taking Shape — Ocean City — photo 6"),
    image("main", "07-photo-07.jpg", "Shore Homes Taking Shape — Ocean City — photo 7"),
    image("main", "08-photo-08.jpg", "Shore Homes Taking Shape — Ocean City — photo 8"),
    image("main", "09-photo-09.jpg", "Shore Homes Taking Shape — Ocean City — photo 9"),
    image("main", "10-photo-10.jpg", "Shore Homes Taking Shape — Ocean City — photo 10"),
    image("shoot-2", "01-photo-01.jpg", "Shore Homes Taking Shape — Ocean City — photo 1"),
    image("shoot-2", "02-photo-02.jpg", "Shore Homes Taking Shape — Ocean City — photo 2"),
    image("shoot-2", "03-photo-03.jpg", "Shore Homes Taking Shape — Ocean City — photo 3"),
    image("shoot-2", "04-photo-04.jpg", "Shore Homes Taking Shape — Ocean City — photo 4"),
    image("shoot-2", "05-photo-05.jpg", "Shore Homes Taking Shape — Ocean City — photo 5"),
    image("shoot-2", "06-photo-06.jpg", "Shore Homes Taking Shape — Ocean City — photo 6"),
    image("shoot-2", "07-photo-07.jpg", "Shore Homes Taking Shape — Ocean City — photo 7"),
    image("shoot-2", "08-photo-08.jpg", "Shore Homes Taking Shape — Ocean City — photo 8"),
    image("shoot-2", "09-photo-09.jpg", "Shore Homes Taking Shape — Ocean City — photo 9"),
    image("shoot-2", "10-photo-10.jpg", "Shore Homes Taking Shape — Ocean City — photo 10"),
  ],
};
