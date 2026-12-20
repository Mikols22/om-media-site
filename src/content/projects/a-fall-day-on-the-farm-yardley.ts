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
    "Lifestyle and drone photography of a fall weekend at Shady Brook Farm in Yardley, PA — the pumpkin patch, corn maze, slides and farm animals.",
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
    "OM Media spent an October afternoon capturing Shady Brook Farm at its busiest and brightest: families in the pumpkin patch, kids on the giant slides and aerial views of the corn maze.",
    "The set was made as social media content, mixing playful details with drone shots that show the scale of the farm.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Welcome to the Pumpkin Patch sign surrounded by pumpkins"),
    image("main", "02-photo-02.jpg", "Colourful Cornado Slide sign against a blue sky"),
    image("main", "03-photo-03.jpg", "Goat peeking through the fence at the petting farm"),
    image("main", "04-photo-04.jpg", "Children playing on the jumping pillow"),
    image("main", "05-photo-05.jpg", "Bonfire glowing in a fire pit"),
    image("main", "06-photo-06.jpg", "Families gathered outside the farm market"),
    image("main", "07-photo-07.jpg", "Exit Here sign thanking visitors from Shady Brook Farm"),
    image("main", "08-photo-08.jpg", "Aerial view of the corn maze design"),
    image("main", "09-photo-09.jpg", "Drone view over the fall festival grounds"),
    image("main", "10-photo-10.jpg", "Families picking pumpkins in a sunny field"),
  ],
};
