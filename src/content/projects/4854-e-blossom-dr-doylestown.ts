import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4854-e-blossom-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4854-e-blossom-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4854-e-blossom-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4854-e-blossom-dr-doylestown",
  title: "4854 E Blossom Dr, Doylestown",
  description:
    "Real estate photography of 4854 E Blossom Dr, a newly built colonial with a front porch in Doylestown, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-28",
      source: { system: "hdphotohub", siteId: 634192 },
    },
  ],

  address: "4854 E Blossom Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4854 E Blossom Dr in June 2022.",
    "The photos show the home within its community, a grey-sided colonial with a porch, a billiards room, a white kitchen with an island, a home gym, a bright bedroom and a bath with a freestanding tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the community and surrounding fields"),
    image("main", "02-photo-02.jpg", "Grey-sided colonial with a front porch"),
    image("main", "03-photo-03.jpg", "Billiards room with a sphere chandelier"),
    image("main", "04-photo-04.jpg", "White kitchen with an island and open living area"),
    image("main", "05-photo-05.jpg", "Home gym with a treadmill and blue mats"),
    image("main", "06-photo-06.jpg", "Bedroom with a floral bedspread and ceiling fan"),
    image("main", "07-photo-07.jpg", "Bathroom with a freestanding tub and glass shower"),
  ],
};
