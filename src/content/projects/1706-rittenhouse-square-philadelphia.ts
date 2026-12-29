import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1706-rittenhouse-square-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1706-rittenhouse-square-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1706-rittenhouse-square-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1706-rittenhouse-square-philadelphia",
  title: "1706 Rittenhouse Square, Philadelphia",
  description:
    "Real estate photography of 1706 Rittenhouse Square, a luxury high-rise residence with floor-to-ceiling skyline views, a coffered-ceiling living room and walk-in closets in Philadelphia, PA, listed by Kristen Foote. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-18",
      source: { system: "hdphotohub", siteId: 501398 },
    },
    {
      id: "s454579",
      label: "January 2022",
      date: "2022-01-13",
      source: { system: "hdphotohub", siteId: 454579 },
    },
  ],

  address: "1706 Rittenhouse Square, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kristen Foote",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1706 Rittenhouse Square in January and March 2022.",
    "The photos capture sweeping Center City views by day and at night, elegant living rooms with a gas fireplace, a sleek dark kitchen, serene bedrooms and fitted walk-in closets.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Panoramic view of the Philadelphia skyline from the residence"),
    image("main", "02-photo-02.jpg", "Living room with a coffered ceiling and wood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with dark cabinetry, an island and city views"),
    image("main", "04-photo-04.jpg", "Balcony view down over Center City buildings"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub and city window"),
    image("main", "06-photo-06.jpg", "Bedroom with white bedding and grey walls"),
    image("main", "07-photo-07.jpg", "Bedroom with skyline views and a patterned ottoman"),
    image("main", "08-photo-08.jpg", "1706 Rittenhouse Square tower lit at dusk"),
    image("s454579", "01-photo-01.jpg", "Window seat overlooking the skyline"),
    image("s454579", "02-photo-02.jpg", "Living room with a light sectional and wall-mounted television"),
    image("s454579", "03-photo-03.jpg", "Living room with neutral sofas and floor-to-ceiling windows"),
    image("s454579", "04-photo-04.jpg", "Walk-in closet with custom shelving and hanging space"),
    image("s454579", "05-photo-05.jpg", "Bedroom with white bedding beside floor-to-ceiling windows"),
    image("s454579", "06-photo-06.jpg", "Dining nook with a pendant light"),
    image("s454579", "07-photo-07.jpg", "Gas fireplace set in a modern wall"),
    image("s454579", "08-photo-08.jpg", "Night view over the illuminated city streets"),
  ],
};
