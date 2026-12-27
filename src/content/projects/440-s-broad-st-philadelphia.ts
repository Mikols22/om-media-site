import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/440-s-broad-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/440-s-broad-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/440-s-broad-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "440-s-broad-st-philadelphia",
  title: "440 S Broad St, Philadelphia",
  description:
    "Real estate photography of 440 S Broad St, a high-rise residence with skyline views, a pool and a wine room in Philadelphia, PA, listed by Valerie Patterson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-01",
      source: { system: "hdphotohub", siteId: 746503 },
    },
  ],

  address: "440 S Broad St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 440 S Broad St in October 2022.",
    "The photos show sweeping Center City views, a rooftop terrace at sunset, an indoor pool and hot tub, a white kitchen, a fireplace sitting room and a wine room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view over the city grid"),
    image("main", "02-photo-02.jpg", "Skyline view of Center City towers"),
    image("main", "03-photo-03.jpg", "Rooftop terrace at sunset with city views"),
    image("main", "04-photo-04.jpg", "Indoor pool with a hot tub and city windows"),
    image("main", "05-photo-05.jpg", "White kitchen with city views"),
    image("main", "06-photo-06.jpg", "Living room with a fireplace and dark wood built-ins"),
    image("main", "07-photo-07.jpg", "View over rooftops toward the skyline"),
    image("main", "08-photo-08.jpg", "Wine room with wood racks and glass doors"),
  ],
};
