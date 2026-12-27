import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/775-allison-ct-moorestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/775-allison-ct-moorestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/775-allison-ct-moorestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "775-allison-ct-moorestown",
  title: "775 Allison Ct, Moorestown",
  description:
    "Real estate photography of 775 Allison Ct, a stone-and-stucco home with a pool, spa and beamed family room in Moorestown, NJ, listed by JoEllen Musselman and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-01",
      source: { system: "hdphotohub", siteId: 745844 },
    },
  ],

  address: "775 Allison Ct, Moorestown, NJ",
  locality: "Moorestown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "JoEllen Musselman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 775 Allison Ct in September 2022.",
    "The photos show a family room with a wood-beamed ceiling and stone fireplace, a sunlit dining room with a chandelier, marble finishes and a backyard pool with a spa.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bedroom with built-in shelves and a ceiling fan"),
    image("main", "02-photo-02.jpg", "Hallway with French doors and closets"),
    image("main", "03-photo-03.jpg", "Marble-tiled shower wall"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets opening to a hallway"),
    image("main", "05-photo-05.jpg", "Family room with a beamed wood ceiling and stone fireplace"),
    image("main", "06-photo-06.jpg", "Dining room with a chandelier and tall windows"),
    image("main", "07-photo-07.jpg", "Backyard pool and spa with a brick patio"),
    image("main", "08-photo-08.jpg", "Stone chimney and cedar roof against blue sky"),
  ],
};
