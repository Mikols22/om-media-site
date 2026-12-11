import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/194-n-chancellor-st-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/194-n-chancellor-st-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/194-n-chancellor-st-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnxdxpmt0002l50414ob68o4. */
export const project: Project = {
  slug: "194-n-chancellor-st-newtown",
  title: "194 N Chancellor St, Newtown",
  description:
    "A restored Victorian on North Chancellor Street — checkerboard floors, exposed brick in the bedroom, a wine cellar and a carriage house.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-04-17",
      source: { system: "crm", projectId: "cmnxdxpmt0002l50414ob68o4" },
    },
  ],

  address: "194 N Chancellor St, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Yellow clapboard behind a white picket fence, with a porch that wraps two sides. The restoration kept the period and skipped the gloom: checkerboard marble, unlacquered brass, white kitchen, oak vanities.",
    "The primary bedroom is the room that makes the house — exposed brick to the ceiling, arched windows on two walls.",
    "A carriage house at the back, and a proper wine cellar below.",
  ],

  images: [
    image("main", "01-front-porch.jpg", "The yellow clapboard house with its wraparound porch behind a picket fence"),
    image("main", "02-screened-porch.jpg", "The screened porch looking out over the garden"),
    image("main", "03-kitchen-checkerboard.jpg", "White kitchen with brass fittings over a checkerboard floor"),
    image("main", "04-dining-room.jpg", "Dining room with a long table under a brass chandelier"),
    image("main", "05-primary-brick.jpg", "Primary bedroom with exposed brick and arched windows"),
    image("main", "06-primary-bath.jpg", "Primary bath with an oak vanity and brass taps"),
    image("main", "07-wine-cellar.jpg", "Timber racking in the wine cellar"),
    image("main", "08-oak-stair.jpg", "The oak stair rising from the hall"),
    image("main", "09-carriage-house.jpg", "The carriage house across the yard"),
    image("main", "10-aerial-newtown.jpg", "Aerial over Newtown with the house below"),
  ],
};
