import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6230-saw-mill-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6230-saw-mill-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6230-saw-mill-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmprcryi00001l80443kl1r9o. */
export const project: Project = {
  slug: "6230-saw-mill-rd-new-hope",
  title: "6230 Saw Mill Rd, New Hope",
  description:
    "A white farmhouse in New Hope with a potager garden, a greenhouse and a climbing wall in the playroom — colour used properly inside.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-06-02",
      source: { system: "crm", projectId: "cmprcryi00001l80443kl1r9o" },
    },
  ],

  address: "6230 Saw Mill Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans"],

  credits: [
    {
      name: "Carl Gambino",
      role: "Co-Listing Agent",
    },
    {
      name: "Lavinia Smerconish",
      role: "Co-Listing Agent",
    },
  ],

  intro: [
    "A long white farmhouse with a porch down its length, a pool, and a kitchen garden laid out in raised beds with a greenhouse at the end of it.",
    "The interior is the reason to look: a navy kitchen, green built-in bookcases, a deep blue bedroom, a children's room with a climbing wall across one end. Most houses this size are photographed beige. This one isn't beige anywhere.",
    "Measured plans at the bottom of the page.",
  ],

  images: [
    image("main", "01-farmhouse.jpg", "The long white farmhouse with its porch and lawn"),
    image("main", "02-aerial-pool.jpg", "Aerial over the house, pool and gardens"),
    image("main", "03-navy-kitchen.jpg", "Kitchen with a navy island and brass pendants"),
    image("main", "04-great-room.jpg", "Great room with a stone fireplace and leather seating"),
    image("main", "05-green-bookcases.jpg", "Green built-in bookcases either side of a window"),
    image("main", "06-blue-bedroom.jpg", "Primary bedroom in deep blue with windows on two walls"),
    image("main", "07-climbing-wall.jpg", "A children's room with a climbing wall across one end"),
    image("main", "08-potager.jpg", "The kitchen garden laid out in raised beds"),
    image("main", "09-greenhouse.jpg", "The greenhouse at the end of the kitchen garden"),
    image("main", "10-pool-loungers.jpg", "The pool with loungers along the far side"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
