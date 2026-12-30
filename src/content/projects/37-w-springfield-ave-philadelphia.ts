import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/37-w-springfield-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/37-w-springfield-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/37-w-springfield-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "37-w-springfield-ave-philadelphia",
  title: "37 W Springfield Ave, Philadelphia",
  description:
    "Real estate photography of 37 W Springfield Ave, a brick colonial with a screened porch and a walled garden in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-21",
      source: { system: "hdphotohub", siteId: 454381 },
    },
  ],

  address: "37 W Springfield Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 37 W Springfield Ave for Team Whetzel in January 2022. The listing shows a dormered brick colonial behind clipped hedges, a wallpapered dining room with built-in cabinets, a white kitchen with an island and a brick-paved garden beside a screened porch.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with dormers behind clipped hedges"),
    image("main", "02-photo-02.jpg", "Entry hall with hardwood floors"),
    image("main", "03-photo-03.jpg", "Dining room with patterned wallpaper, a long wood table and built-in cabinets"),
    image("main", "04-photo-04.jpg", "White kitchen with a gas range, island and pendant light"),
    image("main", "05-photo-05.jpg", "Bedroom with white bookshelves and a reading chair"),
    image("main", "06-photo-06.jpg", "Walled garden with mature trees"),
    image("main", "07-photo-07.jpg", "Brick-paved garden path beside a screened porch"),
    image("main", "08-photo-08.jpg", "Front of the brick colonial with landscaped beds"),
  ],
};
