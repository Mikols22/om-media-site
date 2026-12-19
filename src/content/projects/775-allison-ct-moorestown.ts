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
    "775 Allison Ct in Moorestown — listing photography for JoEllen Musselman, September 2022.",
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
    "Photographed for JoEllen Musselman's listing in September 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "775 Allison Ct, Moorestown — photo 1"),
    image("main", "02-photo-02.jpg", "775 Allison Ct, Moorestown — photo 2"),
    image("main", "03-photo-03.jpg", "775 Allison Ct, Moorestown — photo 3"),
    image("main", "04-photo-04.jpg", "775 Allison Ct, Moorestown — photo 4"),
    image("main", "05-photo-05.jpg", "775 Allison Ct, Moorestown — photo 5"),
    image("main", "06-photo-06.jpg", "775 Allison Ct, Moorestown — photo 6"),
    image("main", "07-photo-07.jpg", "775 Allison Ct, Moorestown — photo 7"),
    image("main", "08-photo-08.jpg", "775 Allison Ct, Moorestown — photo 8"),
  ],
};
