import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-farmhouse-perkasie-fairhaven";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-farmhouse-perkasie-fairhaven/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-farmhouse-perkasie-fairhaven.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "new-farmhouse-perkasie-fairhaven",
  title: "A New Farmhouse — Perkasie",
  description:
    "A new farmhouse in Perkasie by Fairhaven Custom Homes — a long island, a covered porch and fields all round.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-28",
      source: { system: "hdphotohub", siteId: 2058818 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Fairhaven Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "Built on open land and photographed through the seasons' first green: the white farmhouse front, a kitchen with a quartz island and a deep back porch.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A New Farmhouse — Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "A New Farmhouse — Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "A New Farmhouse — Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "A New Farmhouse — Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "A New Farmhouse — Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "A New Farmhouse — Perkasie — photo 6"),
    image("main", "07-photo-07.jpg", "A New Farmhouse — Perkasie — photo 7"),
    image("main", "08-photo-08.jpg", "A New Farmhouse — Perkasie — photo 8"),
  ],
};
