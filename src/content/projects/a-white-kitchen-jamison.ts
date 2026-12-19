import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-white-kitchen-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-white-kitchen-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-white-kitchen-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbuzg503bk3mnplzo3ocel. */
export const project: Project = {
  slug: "a-white-kitchen-jamison",
  title: "A Bright Kitchen with Brass Accents — Jamison",
  description:
    "A white kitchen with brass pendants in Jamison.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-08",
      source: { system: "crm", projectId: "cmnnbuzg503bk3mnplzo3ocel" },
    },
  ],

  locality: "Jamison, PA",

  industries: ["interior-design"],
  services: ["Interior photography"],


  intro: [
    "A bright kitchen with arched openings and brass lights, photographed in soft daylight.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Bright Kitchen with Brass Accents — Jamison — photo 1"),
    image("main", "02-photo-02.jpg", "A Bright Kitchen with Brass Accents — Jamison — photo 2"),
    image("main", "03-photo-03.jpg", "A Bright Kitchen with Brass Accents — Jamison — photo 3"),
    image("main", "04-photo-04.jpg", "A Bright Kitchen with Brass Accents — Jamison — photo 4"),
    image("main", "05-photo-05.jpg", "A Bright Kitchen with Brass Accents — Jamison — photo 5"),
    image("main", "06-photo-06.jpg", "A Bright Kitchen with Brass Accents — Jamison — photo 6"),
    image("main", "07-photo-07.jpg", "A Bright Kitchen with Brass Accents — Jamison — photo 7"),
    image("main", "08-photo-08.jpg", "A Bright Kitchen with Brass Accents — Jamison — photo 8"),
    image("main", "09-photo-09.jpg", "A Bright Kitchen with Brass Accents — Jamison — photo 9"),
    image("main", "10-photo-10.jpg", "A Bright Kitchen with Brass Accents — Jamison — photo 10"),
  ],
};
