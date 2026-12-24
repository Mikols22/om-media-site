import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/72-old-river-rd-frenchtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/72-old-river-rd-frenchtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/72-old-river-rd-frenchtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "72-old-river-rd-frenchtown",
  title: "72 Old River Rd, Frenchtown",
  description:
    "Real estate photography of 72 Old River Rd, an artist's cottage with colourful interiors and river views in Frenchtown, NJ, listed by Revi Haviv and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-13",
      source: { system: "hdphotohub", siteId: 1085671 },
    },
  ],

  address: "72 Old River Rd, Frenchtown, NJ",
  locality: "Frenchtown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 72 Old River Rd in August 2023.",
    "The photos show colourful, art-filled rooms, a kitchen and dining area with a garden view, a vaulted bedroom under skylights, a balcony overlooking the Delaware River, a sculpted garden wall and an aerial view of the cottage among trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry with colourful scarves and a view into the home"),
    image("main", "02-photo-02.jpg", "Kitchen and dining area with a garden view"),
    image("main", "03-photo-03.jpg", "Vaulted bedroom with skylights"),
    image("main", "04-photo-04.jpg", "Living space with a ladder, bookshelves and a red painting"),
    image("main", "05-photo-05.jpg", "Balcony overlooking the Delaware River"),
    image("main", "06-photo-06.jpg", "Garden with a sculpted relief wall"),
    image("main", "07-photo-07.jpg", "Aerial view of the cottage among trees"),
    image("main", "08-photo-08.jpg", "Wooded path near the property"),
  ],
};
