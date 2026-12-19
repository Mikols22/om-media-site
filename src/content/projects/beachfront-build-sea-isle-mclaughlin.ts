import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/beachfront-build-sea-isle-mclaughlin";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/beachfront-build-sea-isle-mclaughlin/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/beachfront-build-sea-isle-mclaughlin.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "beachfront-build-sea-isle-mclaughlin",
  title: "A Beachfront Build — Sea Isle City",
  description:
    "A beachfront house in Sea Isle City by McLaughlin Construction, from the build to the ocean views from its decks.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-30",
      source: { system: "hdphotohub", siteId: 1452273 },
    },
  ],

  locality: "Sea Isle City, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "McLaughlin Construction",
      role: "Builder",
    },
  ],

  intro: [
    "Progress and portraits for the builder: the house going up between its neighbours, the finished decks over the beach and the team.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Beachfront Build — Sea Isle City — photo 1"),
    image("main", "02-photo-02.jpg", "A Beachfront Build — Sea Isle City — photo 2"),
    image("main", "03-photo-03.jpg", "A Beachfront Build — Sea Isle City — photo 3"),
    image("main", "04-photo-04.jpg", "A Beachfront Build — Sea Isle City — photo 4"),
    image("main", "05-photo-05.jpg", "A Beachfront Build — Sea Isle City — photo 5"),
    image("main", "06-photo-06.jpg", "A Beachfront Build — Sea Isle City — photo 6"),
    image("main", "07-photo-07.jpg", "A Beachfront Build — Sea Isle City — photo 7"),
    image("main", "08-photo-08.jpg", "A Beachfront Build — Sea Isle City — photo 8"),
  ],
};
