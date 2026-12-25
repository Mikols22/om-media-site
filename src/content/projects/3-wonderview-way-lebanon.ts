import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3-wonderview-way-lebanon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3-wonderview-way-lebanon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3-wonderview-way-lebanon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3-wonderview-way-lebanon",
  title: "3 Wonderview Way, Lebanon",
  description:
    "Real estate photography of 3 Wonderview Way, a colonial with a pergola patio, stone fireplace and spa bath on a hilltop lot in Lebanon, NJ, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-06",
      source: { system: "hdphotohub", siteId: 953654 },
    },
  ],

  address: "3 Wonderview Way, Lebanon, NJ",
  locality: "Lebanon, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Lebanon listing in May 2023.",
    "The photos show a dormered colonial with a wide porch, a pergola-covered patio, aerial views over rolling countryside, a kitchen with a stained-glass pendant, a stone fireplace in a two-storey room and a bath with a soaking tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with dormers and wide front porch"),
    image("main", "02-photo-02.jpg", "Pergola-covered patio with arched windows"),
    image("main", "03-photo-03.jpg", "Aerial view of the home on rolling land"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and stained-glass pendant"),
    image("main", "05-photo-05.jpg", "Two-storey living room with stone fireplace"),
    image("main", "06-photo-06.jpg", "Family room with blue sectional and TV"),
    image("main", "07-photo-07.jpg", "Bathroom with tiled shower and wood vanity"),
    image("main", "08-photo-08.jpg", "Bathroom with soaking tub and white cabinets"),
  ],
};
