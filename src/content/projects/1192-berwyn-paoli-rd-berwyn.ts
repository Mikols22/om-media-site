import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1192-berwyn-paoli-rd-berwyn";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1192-berwyn-paoli-rd-berwyn/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1192-berwyn-paoli-rd-berwyn.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1192-berwyn-paoli-rd-berwyn",
  title: "1192 Berwyn Paoli Rd, Berwyn",
  description:
    "Real estate photography of 1192 Berwyn Paoli Rd, a grey colonial with a pool, koi pond gardens and a stone patio in Berwyn, PA, listed by Carol Ogelsby.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-09",
      source: { system: "hdphotohub", siteId: 279763 },
    },
  ],

  address: "1192 Berwyn Paoli Rd, Berwyn, PA",
  locality: "Berwyn, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Carol Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1192 Berwyn Paoli Rd in Berwyn in June 2021.",
    "An aerial of the kidney-shaped pool, a garden pond framed by lush plantings and a patio dining area under umbrellas stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Grey colonial seen through mature trees"),
    image("main", "02-photo-02.jpg", "Aerial of a kidney-shaped pool set in a lawn"),
    image("main", "03-photo-03.jpg", "Shaded garden path beside the house"),
    image("main", "04-photo-04.jpg", "Grey shingle facade with dark shutters and climbing greenery"),
    image("main", "05-photo-05.jpg", "Garden pond among ferns and flowering shrubs"),
    image("main", "06-photo-06.jpg", "Still garden pond reflecting the trees"),
    image("main", "07-photo-07.jpg", "Screened porch off the grey shingle home"),
    image("main", "08-photo-08.jpg", "Stone patio with umbrella-shaded dining tables beside a cottage wing"),
  ],
};
