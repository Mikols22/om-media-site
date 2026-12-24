import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1209-marlborough-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1209-marlborough-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1209-marlborough-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1209-marlborough-st-philadelphia",
  title: "1209 Marlborough St, Philadelphia",
  description:
    "Real estate photography of 1209 Marlborough St, a brick rowhome with a chef's kitchen and a bold agate-wallpapered powder room in Philadelphia, PA, listed by Allen Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-09",
      source: { system: "hdphotohub", siteId: 1121889 },
    },
  ],

  address: "1209 Marlborough St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1209 Marlborough St in September 2023.",
    "The photos show the red-brick rowhome facade, a kitchen with a professional range and stainless hood, a powder room with striking blue agate wallpaper, a living room with a pink sofa, a modern bath and aerial views of the neighbourhood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick rowhome facade on Marlborough Street"),
    image("main", "02-photo-02.jpg", "Kitchen with a professional range, stainless hood and window"),
    image("main", "03-photo-03.jpg", "Powder room with blue agate wallpaper and a white sink"),
    image("main", "04-photo-04.jpg", "Living room with a pink sofa and television"),
    image("main", "05-photo-05.jpg", "Modern bathroom with a white sink and black fixtures"),
    image("main", "06-photo-06.jpg", "Bedroom with a round mirror and grey bedding"),
    image("main", "07-photo-07.jpg", "Overhead aerial view of the rowhome block"),
    image("main", "08-photo-08.jpg", "Aerial view of the neighbourhood's brick rooftops"),
  ],
};
