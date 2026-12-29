import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pipersville-february-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pipersville-february-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pipersville-february-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pipersville-february-2022",
  title: "A Country Tavern with a Classic Bar — Pipersville",
  description:
    "Photography and aerial views of a country tavern with a long wood bar, a professional kitchen and sweeping Bucks County countryside in Pipersville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-20",
      source: { system: "hdphotohub", siteId: 480370 },
    },
  ],

  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pipersville property in February 2022.",
    "The photos show aerial views over rolling fields and woods, the dormered building, a long wooden bar lined with stools and screens, and a stainless commercial kitchen.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view over rolling fields and woodland at sunrise"),
    image("main", "02-photo-02.jpg", "Aerial view of the building among the trees"),
    image("main", "03-photo-03.jpg", "Aerial view over wooded hills and a creek valley"),
    image("main", "04-photo-04.jpg", "Dormered building with stone and siding beside the road"),
    image("main", "05-photo-05.jpg", "Long wooden bar with stools and televisions"),
    image("main", "06-photo-06.jpg", "Bar area with wood paneling and pub seating"),
    image("main", "07-photo-07.jpg", "Commercial kitchen with stainless counters and equipment"),
    image("main", "08-photo-08.jpg", "Commercial kitchen prep line with stainless sinks"),
  ],
};
