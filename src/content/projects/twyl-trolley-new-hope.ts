import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/twyl-trolley-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/twyl-trolley-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/twyl-trolley-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "twyl-trolley-new-hope",
  title: "Twyl",
  description:
    "A brand shoot for Twyl — the trolley, its lettering, and the woman who runs it.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-04-07",
      source: { system: "hdphotohub", siteId: 2956294 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial", "lifestyle"],
  services: ["Brand photography", "Lifestyle photography", "Detail photography"],

  credits: [
    {
      name: "Kira Barrett",
      role: "Client",
    },
  ],

  intro: [
    "The whole brand is one object. A red trolley with wooden posts, teal bench seats and \"every visit is a new adventure\" down the flank — so the shoot had to work as a product shoot and a portrait session at once, and the vehicle had to look like somewhere you would want to be rather than a bus in a driveway.",
    "The exteriors place it: a long private drive, trees, nothing industrial in frame. The interiors are where it earns the tagline, so those are shot from inside looking down the aisle, with the light coming through both rows of windows. The owner is in the doorway because that is where the two halves meet.",
  ],

  images: [
    image("main", "01-trolley-side.jpg", "The Twyl trolley side-on, parked on a private drive"),
    image("main", "02-trolley-front.jpg", "The trolley from the front three-quarter"),
    image("main", "03-lettering-flank.jpg", "The branded flank, lettered down its length"),
    image("main", "04-logo-detail.jpg", "The Twyl wordmark on the red panel"),
    image("main", "05-interior-aisle.jpg", "Inside the trolley — wooden posts, teal benches, windows down both sides"),
    image("main", "06-owner-doorway.jpg", "The owner in the open doorway"),
    image("main", "07-owner-seated.jpg", "The owner seated on a bench inside"),
    image("main", "08-owner-standing.jpg", "The owner standing in the doorway"),
    image("main", "09-trolley-at-house.jpg", "The trolley waiting at the house"),
    image("main", "10-owner-step.jpg", "The owner on the step at the rear door"),
  ],
};
