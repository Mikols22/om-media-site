import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3870-york-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3870-york-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3870-york-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmpqvn80w0001l104e1fvzvds. */
export const project: Project = {
  slug: "3870-york-rd-furlong",
  title: "3870 York Rd, Furlong",
  description:
    "A renovated Victorian farmhouse on York Road, photographed empty — plus the outdoor kitchen pavilion behind it.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-06-04",
      source: { system: "crm", projectId: "cmpqvn80w0001l104e1fvzvds" },
    },
  ],

  address: "3870 York Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "White clapboard, a deep porch with rocking chairs, and a renovation that took it back to bare boards and started again.",
    "Shot vacant, so the rooms are carried by light and proportion rather than furniture — the long run of french doors, the stone fireplace, the timber frame left open in the attic.",
    "The pavilion at the back is a full outdoor kitchen under cover, which on a Bucks County property is worth as many frames as a dining room.",
  ],

  images: [
    image("main", "01-house-from-garden.jpg", "The white Victorian seen across the garden"),
    image("main", "02-house-from-drive.jpg", "The house from the drive, porch along its front"),
    image("main", "03-living-stone-fireplace.jpg", "Long open room with a stone fireplace and french doors"),
    image("main", "04-white-kitchen.jpg", "White kitchen with timber floors and a run of windows"),
    image("main", "05-attic-frame.jpg", "The timber frame left exposed in the attic"),
    image("main", "06-porch-rockers.jpg", "The covered porch with rocking chairs"),
    image("main", "07-outdoor-kitchen.jpg", "The outdoor kitchen pavilion under its own roof"),
    image("main", "08-mosaic-paver.jpg", "A mosaic paver roundel set into the terrace"),
    image("main", "09-freestanding-tub.jpg", "Bath with a freestanding tub and brass fittings"),
    image("main", "10-furlong-sign.jpg", "An old Furlong PA sign hung in the pavilion"),
  ],
};
