import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-september-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-september-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-september-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-september-2022",
  title: "A Brick Colonial with a Pool Terrace — New Hope",
  description:
    "Real estate photography of a brick colonial with a library, conservatory and pool terrace in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-28",
      source: { system: "hdphotohub", siteId: 747594 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope, PA home in September 2022.",
    "Highlights include a red-brick colonial with a glass conservatory, a sweeping staircase, a library with built-in bookshelves, a granite kitchen and a pool with a pergola-covered deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with a glass conservatory"),
    image("main", "02-photo-02.jpg", "Entry hall with a curving staircase"),
    image("main", "03-photo-03.jpg", "Library with built-in bookshelves and a blue sofa"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and a granite island"),
    image("main", "05-photo-05.jpg", "Bedroom with a tufted headboard and rocking chair"),
    image("main", "06-photo-06.jpg", "Tree-lined driveway through the grounds"),
    image("main", "07-photo-07.jpg", "Brick colonial on a green lawn"),
    image("main", "08-photo-08.jpg", "Pool and deck with a pergola and dining set"),
  ],
};
