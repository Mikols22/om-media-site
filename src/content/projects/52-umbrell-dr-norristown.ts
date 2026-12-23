import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/52-umbrell-dr-norristown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/52-umbrell-dr-norristown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/52-umbrell-dr-norristown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "52-umbrell-dr-norristown",
  title: "52 Umbrell Dr, Norristown",
  description:
    "Real estate photography of 52 Umbrell Dr, a two-story home in a new community near local shops and landmarks in Norristown, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-15",
      source: { system: "hdphotohub", siteId: 1419777 },
    },
  ],

  address: "52 Umbrell Dr, Norristown, PA",
  locality: "Norristown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 52 Umbrell Dr in April 2024.",
    "The photos show a two-story home with a garage, a bright bathroom, a cozy living room, a white staircase with wood floors and nearby streetscapes and historic buildings.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home with a two-car garage"),
    image("main", "02-photo-02.jpg", "Row of homes behind a green lawn"),
    image("main", "03-photo-03.jpg", "Bathroom with a white vanity and round mirror"),
    image("main", "04-photo-04.jpg", "Living room with a gray sofa and leather chair"),
    image("main", "05-photo-05.jpg", "Historic white home on a nearby street"),
    image("main", "06-photo-06.jpg", "Storefront with blue shutters on a nearby street"),
    image("main", "07-photo-07.jpg", "Ornate historic building on a nearby street"),
    image("main", "08-photo-08.jpg", "White staircase with wood floors"),
  ],
};
