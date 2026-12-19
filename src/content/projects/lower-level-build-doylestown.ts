import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/lower-level-build-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/lower-level-build-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/lower-level-build-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "lower-level-build-doylestown",
  title: "A Lower Level Taking Shape — Doylestown",
  description:
    "A basement finished from bare framing to a bright lower level in Doylestown, photographed at both stages.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-03",
      source: { system: "hdphotohub", siteId: 3003748 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Before and after: the open framing, then the finished rooms with lighting and trim.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Lower Level Taking Shape — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Lower Level Taking Shape — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Lower Level Taking Shape — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Lower Level Taking Shape — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Lower Level Taking Shape — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Lower Level Taking Shape — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Lower Level Taking Shape — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Lower Level Taking Shape — Doylestown — photo 8"),
  ],
};
