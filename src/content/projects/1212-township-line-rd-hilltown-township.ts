import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1212-township-line-rd-hilltown-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1212-township-line-rd-hilltown-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1212-township-line-rd-hilltown-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1212-township-line-rd-hilltown-township",
  title: "1212 Township Line Rd, Hilltown Township",
  description:
    "Real estate photography of 1212 Township Line Rd, a stone manor home with a pool, pond and game room in Hilltown Township, PA, listed by Sky Kiziltug and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-19",
      source: { system: "hdphotohub", siteId: 373743 },
    },
  ],

  address: "1212 Township Line Rd, Hilltown Township, PA",
  locality: "Hilltown Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Hilltown Township listing in September 2021. The photos range from a dusk view of the illuminated stone manor and an aerial of its pool and pond to a billiards room, an ornate fireplace and a chef's kitchen.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a vaulted ceiling, ceiling fan and black leather seating"),
    image("main", "02-photo-02.jpg", "Game room with a pool table, patterned rug and columns"),
    image("main", "03-photo-03.jpg", "Bedroom with a ceiling fan, wall-mounted TV and soft green walls"),
    image("main", "04-photo-04.jpg", "Bathroom vanity with a dark countertop, framed mirror and window"),
    image("main", "05-photo-05.jpg", "Ornate white fireplace mantel beneath a gold sunburst mirror"),
    image("main", "06-photo-06.jpg", "Kitchen with dark cabinetry, a large island and stainless appliances"),
    image("main", "07-photo-07.jpg", "Aerial view of the property with a swimming pool, pond and wooded grounds"),
    image("main", "08-photo-08.jpg", "Stone manor home lit up at dusk with a circular drive"),
  ],
};
