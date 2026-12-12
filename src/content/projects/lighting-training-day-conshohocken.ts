import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/lighting-training-day-conshohocken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/lighting-training-day-conshohocken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/lighting-training-day-conshohocken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmrnn0hwx0001ju0439c8agqd. */
export const project: Project = {
  slug: "lighting-training-day-conshohocken",
  title: "A Lighting & Shading Training Day",
  description:
    "A product training day in Conshohocken — keypads, track heads and finishes photographed on the spec drawings, and the room they were taught in.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-07-23",
      source: { system: "crm", projectId: "cmrnn0hwx0001ju0439c8agqd" },
    },
  ],

  locality: "Conshohocken, PA",

  industries: ["commercial"],
  services: ["Brand photography", "Product photography", "Event photography"],

  credits: [
    {
      name: "James Hathaway",
      role: "Client",
    },
  ],

  intro: [
    "Two jobs in one day. The room has to be covered like an event, and the products have to be photographed like products, and the second is the half that gets dropped when a photographer is booked for the first.",
    "The detail frames are the ones that keep earning. A keypad or a track head laid on the spec drawings is a photograph a manufacturer's rep can use in a deck, a spec sheet, a post and an email for years, and it is worth more than another wide of people at tables.",
    "Finishes are shot against black and against the drawings both ways round. A brushed metal reads completely differently on white paper than on a dark ground, and a specifier choosing between them needs to see which is which.",
    "The room frames are there to place it: a real audience, real notes, badges on. Training photographed as though nobody attended is the usual mistake.",
  ],

  images: [
    image("main", "01-fixtures-on-black.jpg", "Fixtures laid out on black"),
    image("main", "02-keypad-on-black.jpg", "A keypad, close"),
    image("main", "03-arched-samples.jpg", "Three finishes, side by side"),
    image("main", "04-drawings-and-fixture.jpg", "A fixture on the spec drawings"),
    image("main", "05-fixture-array.jpg", "The range, laid out"),
    image("main", "06-sample-tray.jpg", "A sample tray of finishes"),
    image("main", "07-sample-boards.jpg", "Sample boards"),
    image("main", "08-branded-tote.jpg", "The day's tote and notebooks"),
    image("main", "09-the-presenter.jpg", "The presenter at the screen"),
    image("main", "10-the-room.jpg", "The training room"),
    image("main", "11-attendees.jpg", "Attendees at the long table"),
    image("main", "12-in-the-hand.jpg", "A dial, in the hand"),
  ],
};
