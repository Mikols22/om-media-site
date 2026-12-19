import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/greenwich-commons-stewartsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/greenwich-commons-stewartsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/greenwich-commons-stewartsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnxeppiu0001kw04qfp2n7b9. */
export const project: Project = {
  slug: "greenwich-commons-stewartsville",
  title: "Greenwich Commons — Stewartsville",
  description:
    "Greenwich Commons office buildings from the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-15",
      source: { system: "crm", projectId: "cmnxeppiu0001kw04qfp2n7b9" },
    },
  ],

  locality: "Stewartsville, NJ",

  industries: ["commercial"],
  services: ["Drone photography", "Architectural photography"],


  intro: [
    "Aerial and ground coverage of an office campus for its leasing team.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Greenwich Commons — Stewartsville — photo 1"),
    image("main", "02-photo-02.jpg", "Greenwich Commons — Stewartsville — photo 2"),
    image("main", "03-photo-03.jpg", "Greenwich Commons — Stewartsville — photo 3"),
    image("main", "04-photo-04.jpg", "Greenwich Commons — Stewartsville — photo 4"),
    image("main", "05-photo-05.jpg", "Greenwich Commons — Stewartsville — photo 5"),
    image("main", "06-photo-06.jpg", "Greenwich Commons — Stewartsville — photo 6"),
    image("main", "07-photo-07.jpg", "Greenwich Commons — Stewartsville — photo 7"),
    image("main", "08-photo-08.jpg", "Greenwich Commons — Stewartsville — photo 8"),
    image("main", "09-photo-09.jpg", "Greenwich Commons — Stewartsville — photo 9"),
    image("main", "10-photo-10.jpg", "Greenwich Commons — Stewartsville — photo 10"),
  ],
};
