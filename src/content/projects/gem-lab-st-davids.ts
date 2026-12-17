import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/gem-lab-st-davids";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/gem-lab-st-davids/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/gem-lab-st-davids.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "gem-lab-st-davids",
  title: "Inside a Gem Lab, St Davids",
  description:
    "A brand shoot in a gemological appraisal lab — loupes, microscopes, screening instruments and watchmakers at the bench.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-04-13",
      source: { system: "hdphotohub", siteId: 2971311 },
    },
  ],

  locality: "St Davids, PA",

  industries: ["commercial"],
  services: ["Brand photography", "Detail photography", "Headshots"],

  credits: [
    {
      name: "Joshua Hyman",
      role: "Client",
    },
  ],

  intro: [
    "Everyone in this building spends their day looking at something two millimetres across, which means every good frame in the set is somebody's face at the moment of concentration. Those are not posed. You wait, and when the loupe comes up to the eye and the room goes quiet, that is the picture.",
    "The lab lights itself badly on purpose: the instruments throw their own colour — a screening unit floods the bench green, the microscope stage is a hard white disc, the windows behind are blown out by midday. Rather than fight all of that into one neutral look, each frame keeps the light its own instrument makes, and the white coats are used as the thing that holds the set together.",
    "The team portrait and the consultation frames do the other half of the job. A lab needs to look exacting, but it also has to look like somewhere you would hand over your grandmother's ring.",
  ],

  images: [
    image("main", "01-appraiser-loupe.jpg", "An appraiser with a stone to the loupe"),
    image("main", "02-gemologist.jpg", "A gemologist examining a setting"),
    image("main", "03-at-the-scope.jpg", "Working at the microscope bench"),
    image("main", "04-team.jpg", "The team at the lab benches"),
    image("main", "05-screening-unit.jpg", "A stone under the screening instrument"),
    image("main", "06-instrument.jpg", "The screening instrument on the bench"),
    image("main", "07-microscope.jpg", "Microscope and scales"),
    image("main", "08-watch-in-hand.jpg", "A watch examined by hand"),
    image("main", "09-watchmaker.jpg", "At the watchmaker's bench"),
    image("main", "10-consultation.jpg", "A consultation at the desk"),
  ],
};
