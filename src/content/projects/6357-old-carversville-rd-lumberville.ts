import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6357-old-carversville-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6357-old-carversville-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6357-old-carversville-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6357-old-carversville-rd-lumberville",
  title: "6357 Old Carversville Rd, Lumberville",
  description:
    "Real estate photography of 6357 Old Carversville Rd, a wooded retreat with a creek and a book-lined study in Lumberville, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-08",
      source: { system: "hdphotohub", siteId: 351477 },
    },
  ],

  address: "6357 Old Carversville Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Lumberville listing in September 2021. The photos show a winding drive through the woods, a red study with floor-to-ceiling bookshelves, a rocky creek and autumn colour on the grounds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Winding driveway through lush woods to the house"),
    image("main", "02-photo-02.jpg", "Study with red walls, floor-to-ceiling wood bookshelves and a built-in desk"),
    image("main", "03-photo-03.jpg", "Sitting room with slate-blue walls and natural light"),
    image("main", "04-photo-04.jpg", "House set into the green woodland"),
    image("main", "05-photo-05.jpg", "Spacious lower level with a beamed ceiling"),
    image("main", "06-photo-06.jpg", "Side entrance with a small porch and red door"),
    image("main", "07-photo-07.jpg", "Rocky creek running through the wooded property"),
    image("main", "08-photo-08.jpg", "Autumn woods with golden leaves on the grounds"),
  ],
};
