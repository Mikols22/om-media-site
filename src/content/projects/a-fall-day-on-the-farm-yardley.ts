import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-fall-day-on-the-farm-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-fall-day-on-the-farm-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-fall-day-on-the-farm-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmvjzhodt0001jh0766msv37p. */
export const project: Project = {
  slug: "a-fall-day-on-the-farm-yardley",
  title: "A Fall Day on the Farm — Yardley",
  description:
    "An autumn afternoon at a Yardley farm — pumpkins, hay slides and families under the tent.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2026",
      date: "2026-10-25",
      source: { system: "crm", projectId: "cmvjzhodt0001jh0766msv37p" },
    },
  ],

  locality: "Yardley, PA",

  industries: ["lifestyle"],
  services: ["Lifestyle photography", "Social media content"],


  intro: [
    "Shot as social content: the farm at its busiest weekend of the year, with the light low and everyone outside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Fall Day on the Farm — Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "A Fall Day on the Farm — Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "A Fall Day on the Farm — Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "A Fall Day on the Farm — Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "A Fall Day on the Farm — Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "A Fall Day on the Farm — Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "A Fall Day on the Farm — Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "A Fall Day on the Farm — Yardley — photo 8"),
    image("main", "09-photo-09.jpg", "A Fall Day on the Farm — Yardley — photo 9"),
    image("main", "10-photo-10.jpg", "A Fall Day on the Farm — Yardley — photo 10"),
  ],
};
