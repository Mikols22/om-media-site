import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-perkasie-september-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-perkasie-september-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-perkasie-september-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-perkasie-september-2023",
  title: "A Modern Farmhouse with a Pool — Perkasie",
  description:
    "Photography of a modern farmhouse-style home with a pool, a large kitchen island and a finished lower level in Perkasie, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-05",
      source: { system: "hdphotohub", siteId: 1119418 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Perkasie home in September 2023.",
    "The photos show a grey-and-white farmhouse-style home on a wide lawn, an in-ground pool facing open fields, a kitchen with a large island and lantern pendants, bright bedrooms, a modern bath and the pool lit up at dusk.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Farmhouse-style home on a broad front lawn"),
    image("main", "02-photo-02.jpg", "Home and driveway from the side"),
    image("main", "03-photo-03.jpg", "In-ground pool on a lawn facing open fields"),
    image("main", "04-photo-04.jpg", "Kitchen with a large island, bar stools and lantern pendants"),
    image("main", "05-photo-05.jpg", "Bedroom with wood floors and a television"),
    image("main", "06-photo-06.jpg", "Bathroom with a dark vanity and white tile"),
    image("main", "07-photo-07.jpg", "Finished lower level with a game table"),
    image("main", "08-photo-08.jpg", "Home and pool glowing at dusk"),
  ],
};
