import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16001-locust-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16001-locust-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16001-locust-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16001-locust-st-philadelphia",
  title: "16001 Locust St, Philadelphia",
  description:
    "Real estate photography of a residence on Locust St in a historic Center City high-rise with an ornate stone facade and canopied entry in Philadelphia, PA, listed by Kristen Foote. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-15",
      source: { system: "hdphotohub", siteId: 480388 },
    },
  ],

  address: "16001 Locust St, Philadelphia, PA",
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
    "OM Media photographed this Locust St residence in February 2022.",
    "The photos capture the building's ornate limestone facade, its glass-canopied entrance and the tower rising above the Center City streetscape.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ornate stone facade of the building with flags"),
    image("main", "02-photo-02.jpg", "Glass-canopied entrance on Locust Street"),
    image("main", "03-photo-03.jpg", "Building entrance along the city street"),
    image("main", "04-photo-04.jpg", "Tower facade with flags and neighboring buildings"),
    image("main", "05-photo-05.jpg", "Street view of the high-rise tower"),
    image("main", "06-photo-06.jpg", "High-rise tower rising against a blue sky"),
    image("main", "07-photo-07.jpg", "Upward view of the stone tower"),
    image("main", "08-photo-08.jpg", "Rear of the building with its upper floors"),
  ],
};
