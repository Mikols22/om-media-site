import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6520-meetinghouse-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6520-meetinghouse-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6520-meetinghouse-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6520-meetinghouse-rd-new-hope",
  title: "6520 Meetinghouse Rd, New Hope",
  description:
    "A grand Bucks County estate in New Hope set in its own landscape — formal parterres, a fountain court, a long pool and a walled kitchen garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-11-14",
      source: { system: "hdphotohub", siteId: 793275 },
    },
  ],

  address: "6520 Meetinghouse Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "This was an exterior and grounds shoot, and the grounds are extraordinary: an allée of clipped hedges, a semicircular parterre cut into the lawn, a fountain court, a long pool and a walled kitchen garden, all set in open fields. It was photographed in spring and again in late autumn, mostly from the air.",
  ],

  images: [
    image("main", "01-overhead.jpg", "The estate from directly above"),
    image("main", "02-aerial.jpg", "The house and gardens from the air"),
    image("main", "03-front.jpg", "The front court"),
    image("main", "04-house.jpg", "The house across its lawn"),
    image("main", "05-rear.jpg", "The garden front and its steps"),
    image("main", "06-pool.jpg", "The pool"),
    image("main", "07-kitchen-garden.jpg", "The kitchen garden"),
    image("main", "08-fountain.jpg", "The fountain court"),
    image("main", "09-parterre.jpg", "The parterre on the lawn"),
    image("main", "10-loggia.jpg", "The garden loggia"),
  ],
};
