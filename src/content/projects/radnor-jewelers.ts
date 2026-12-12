import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/radnor-jewelers";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/radnor-jewelers/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/radnor-jewelers.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo04fllb0001if04z16a5g8v. */
export const project: Project = {
  slug: "radnor-jewelers",
  title: "Radnor Jewelers",
  description:
    "A brand shoot for Radnor Jewelers in St Davids — the watchmaker's bench, the testing equipment, the consultation rooms, and studio portraits of the team.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-05-11",
      source: { system: "crm", projectId: "cmo04fllb0001if04z16a5g8v" },
    },
  ],

  locality: "St Davids, PA",

  industries: ["commercial"],
  services: ["Brand photography", "Headshots", "Detail photography"],

  credits: [
    {
      name: "Joshua Hyman",
      role: "Client",
      company: "Radnor Jewelers",
    },
  ],

  intro: [
    "A jeweller sells on trust, and trust is photographed by showing the work rather than the window. So most of this is the bench: a loupe down over an open movement, tweezers, a case back off, hands doing something exact.",
    "The timing machine is the frame that surprises people. It lights the watch from below in green while it measures the rate, and it is the clearest possible picture of the difference between a shop that sells watches and one that services them.",
    "The consultation rooms are shot warm and low, the way they are actually lit, because a cold evenly-lit room reads as a counter and the whole point is that it is not one.",
    "Studio portraits of the staff on a single setup, so the website, the press and LinkedIn all draw from one consistent set.",
  ],

  images: [
    image("main", "01-watchmaker-bench.jpg", "A watchmaker at the bench"),
    image("main", "02-loupe-and-movement.jpg", "Loupe down, movement open"),
    image("main", "03-hands-and-case.jpg", "Hands, case and tweezers"),
    image("main", "04-timing-machine.jpg", "The timing machine, lit green"),
    image("main", "05-machine-closed.jpg", "The machine between runs"),
    image("main", "06-under-the-microscope.jpg", "Under the microscope"),
    image("main", "07-workshop.jpg", "The workshop"),
    image("main", "08-consultation.jpg", "A consultation at the table"),
    image("main", "09-consultation-room.jpg", "The consultation room"),
    image("main", "10-inspecting-a-piece.jpg", "Inspecting a piece"),
    image("main", "11-at-the-desk.jpg", "At the desk"),
    image("main", "12-the-team.jpg", "The team"),
    image("main", "13-portrait-one.jpg", "Studio portrait"),
    image("main", "14-portrait-two.jpg", "Studio portrait"),
  ],
};
