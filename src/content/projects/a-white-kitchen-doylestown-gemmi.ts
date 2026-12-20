import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-white-kitchen-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-white-kitchen-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-white-kitchen-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cms4myc3h000bjr04e97qvr5p. */
export const project: Project = {
  slug: "a-white-kitchen-doylestown-gemmi",
  title: "A Bright White Kitchen — Doylestown",
  description:
    "Interior photography of a bright white kitchen renovation in Doylestown, PA by Gemmi Construction, with a bold floral powder room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2026",
      date: "2026-08-27",
      source: { system: "crm", projectId: "cms4myc3h000bjr04e97qvr5p" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown renovation for Gemmi Construction in August 2026.",
    "A bright white kitchen and dining room open to the yard, balanced by a dramatic floral-papered powder room and a sleek fireplace wall.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dining room with a wood table beside the white kitchen"),
    image("main", "02-photo-02.jpg", "White kitchen with a dark island"),
    image("main", "03-photo-03.jpg", "Powder room with dramatic floral wallpaper"),
    image("main", "04-photo-04.jpg", "Linear fireplace with a framed print above"),
    image("main", "05-photo-05.jpg", "Counter stool against a charcoal wall"),
    image("main", "06-photo-06.jpg", "White kitchen cabinetry under a vaulted ceiling"),
    image("main", "07-photo-07.jpg", "Kitchen with white cabinets and stainless appliances"),
    image("main", "08-photo-08.jpg", "Wood stools at a dark breakfast nook"),
    image("main", "09-photo-09.jpg", "Floral wallpaper detail in reds and greens"),
    image("main", "10-photo-10.jpg", "Clean white stair wall with an oak handrail"),
  ],
};
