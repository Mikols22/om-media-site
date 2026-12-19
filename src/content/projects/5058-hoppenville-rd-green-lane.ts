import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5058-hoppenville-rd-green-lane";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5058-hoppenville-rd-green-lane/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5058-hoppenville-rd-green-lane.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5058-hoppenville-rd-green-lane",
  title: "5058 Hoppenville Rd, Green Lane",
  description:
    "A working farm in Green Lane — a farmhouse, a big red bank barn with its timber frame, and rolling fields photographed from the air.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-07-08",
      source: { system: "hdphotohub", siteId: 316108 },
    },
  ],

  address: "5058 Hoppenville Rd, Green Lane, PA",
  locality: "Green Lane, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A farm sold on its land: open fields stitched together by hedgerows, a white farmhouse, and a red bank barn whose hand-hewn timber frame is still sound inside.",
  ],

  images: [
    image("main", "01-barn.jpg", "The red barn and fields"),
    image("main", "02-aerial.jpg", "The farm from the air"),
    image("main", "03-fields.jpg", "The fields and hedgerows"),
    image("main", "04-valley.jpg", "The valley from the air"),
    image("main", "05-farmhouse.jpg", "The farmhouse"),
    image("main", "06-house.jpg", "The house across the lawn"),
    image("main", "07-timber-frame.jpg", "The barn's timber frame"),
    image("main", "08-bank-barn.jpg", "The bank barn"),
    image("main", "09-outbuildings.jpg", "The outbuildings"),
  ],
};
