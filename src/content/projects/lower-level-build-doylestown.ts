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
  title: "A Lower Level, Framed to Finished — Doylestown",
  description:
    "A Doylestown, PA lower level by Lakeside Contractor, photographed from open framing to finished, bright walls.",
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

  credits: [
    {
      name: "Steve Metzler",
      role: "Contractor",
      company: "Lakeside Contractor",
    },
  ],

  intro: [
    "OM Media photographed this lower level for Lakeside Contractor in May 2026, at the framing stage and again once the walls were finished.",
    "Side-by-side, the set shows the planning and craftsmanship that turn an unfinished basement into bright, usable living space.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Framed lower-level rooms with new studs"),
    image("main", "02-photo-02.jpg", "Framing and mechanicals in the basement"),
    image("main", "03-photo-03.jpg", "Framed walls defining a new room"),
    image("main", "04-photo-04.jpg", "Framing detail looking up at the joists"),
    image("main", "05-photo-05.jpg", "Electrical rough-in at a new outlet box"),
    image("main", "06-photo-06.jpg", "Finished lower-level room with fresh drywall"),
    image("main", "07-photo-07.jpg", "Bright finished room with a window"),
    image("main", "08-photo-08.jpg", "Finished lower-level space ready for flooring"),
  ],
};
