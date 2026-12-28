import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-june-2022",
  title: "A High-Rise Residence with Skyline Views — Philadelphia",
  description:
    "Interior and amenity photography of a high-rise residence with a rooftop pool and city views in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-10",
      source: { system: "hdphotohub", siteId: 601348 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia residence in June 2022.",
    "The photos show the tower and its lobby entrance, a bedroom with a teal bedspread, a balcony over the rooftops, a glass shower, a rooftop pool and a modern kitchen with an island.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "The residential tower against a blue sky"),
    image("main", "02-photo-02.jpg", "Building entrance with a brick wall and plantings"),
    image("main", "03-photo-03.jpg", "Bedroom with a teal bedspread and city view"),
    image("main", "04-photo-04.jpg", "Balcony overlooking the city rooftops"),
    image("main", "05-photo-05.jpg", "Hallway with white closets and hardwood floors"),
    image("main", "06-photo-06.jpg", "Bathroom with a glass shower and wood vanity"),
    image("main", "07-photo-07.jpg", "Rooftop pool and deck"),
    image("main", "08-photo-08.jpg", "Kitchen with an island and dark cabinets"),
  ],
};
