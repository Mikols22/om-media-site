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
    "A bright white kitchen renovation in Doylestown for Gemmi Construction.",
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
    "Dark island, white perimeter and big windows onto the yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Bright White Kitchen — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Bright White Kitchen — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Bright White Kitchen — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Bright White Kitchen — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Bright White Kitchen — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Bright White Kitchen — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Bright White Kitchen — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Bright White Kitchen — Doylestown — photo 8"),
    image("main", "09-photo-09.jpg", "A Bright White Kitchen — Doylestown — photo 9"),
    image("main", "10-photo-10.jpg", "A Bright White Kitchen — Doylestown — photo 10"),
  ],
};
