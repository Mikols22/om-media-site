import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/headshots-associated-design-studio";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/headshots-associated-design-studio/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/headshots-associated-design-studio.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "headshots-associated-design-studio",
  title: "Headshots — Associated Design Studio",
  description:
    "Bright, informal headshot photography for the team at Associated Design Studio in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-15",
      source: { system: "hdphotohub", siteId: 1730239 },
    },
    {
      id: "s1421504",
      label: "May 2024",
      date: "2024-05-16",
      source: { system: "hdphotohub", siteId: 1421504 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Associated Design Studio",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed headshots for Associated Design Studio in May and October 2024.",
    "The set includes natural-light portraits against wood, greenery and white walls, a black-and-white option, and clean studio headshots on white.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Smiling headshot in a white top against a dark wood background"),
    image("main", "02-photo-02.jpg", "Smiling headshot in a blue patterned top against white"),
    image("main", "03-photo-03.jpg", "Black-and-white portrait with arms crossed"),
    image("main", "04-photo-04.jpg", "Smiling headshot in a white top in soft natural light"),
    image("main", "05-photo-05.jpg", "Smiling headshot in front of green leaves"),
    image("s1421504", "01-photo-01.jpg", "Smiling headshot in a lavender top on white"),
    image("s1421504", "02-photo-02.jpg", "Headshot in a lavender top on a white background"),
    image("s1421504", "03-photo-03.jpg", "Studio headshot in a black blouse on white"),
    image("s1421504", "04-photo-04.jpg", "Smiling studio headshot in a black blouse on white"),
    image("s1421504", "05-photo-05.jpg", "Wide studio headshot in a black blouse on a white background"),
  ],
};
