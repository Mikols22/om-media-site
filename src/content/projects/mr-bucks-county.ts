import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/mr-bucks-county";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/mr-bucks-county/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/mr-bucks-county.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmv8740wa0008jt06bscw5anh. */
export const project: Project = {
  slug: "mr-bucks-county",
  title: "The Mr. Bucks County Competition",
  description:
    "The Mr. Bucks County Competition — step-and-repeat portraits and the moment the sash goes on.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-10-15",
      source: { system: "crm", projectId: "cmv8740wa0008jt06bscw5anh" },
    },
  ],

  locality: "Bucks County, PA",

  industries: ["events"],
  services: ["Event photography", "Portrait photography"],

  credits: [
    {
      name: "Rolf Schroeder GC",
      role: "Client",
    },
  ],

  intro: [
    "Event work on a sponsor backdrop is a portrait studio that has to run at the speed of a receiving line. One light, one mark, and a few seconds a person before the next one steps up.",
    "The frames that matter are not the posed ones. They are the sash going on and the embrace a second later, which is the only part of the night nobody can repeat for the camera.",
    "Everything else is coverage: portraits that the winner, the sponsors and the organisers can all use afterwards, which is what an event shoot is actually for.",
  ],

  images: [
    image("main", "01-winner-portrait.jpg", "The winner, crowned and sashed, on the backdrop"),
    image("main", "02-the-sashing.jpg", "The sash going on"),
    image("main", "03-the-embrace.jpg", "The embrace straight after"),
    image("main", "04-winner-full-length.jpg", "The winner, full length"),
    image("main", "05-winner-backdrop.jpg", "On the step-and-repeat"),
    image("main", "06-congratulations.jpg", "Congratulations"),
    image("main", "07-with-a-supporter.jpg", "With a supporter"),
    image("main", "08-group-backdrop.jpg", "A group on the backdrop"),
    image("main", "09-later-in-the-evening.jpg", "Later in the evening"),
  ],
};
