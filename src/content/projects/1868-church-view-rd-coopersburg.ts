import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1868-church-view-rd-coopersburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1868-church-view-rd-coopersburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1868-church-view-rd-coopersburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1868-church-view-rd-coopersburg",
  title: "1868 Church View Rd, Coopersburg",
  description:
    "Real estate photography of 1868 Church View Rd, a Mediterranean-style villa with a terracotta roof, inground pool and hilltop grounds in Coopersburg, PA, listed by Katie Werner.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-25",
      source: { system: "hdphotohub", siteId: 275736 },
    },
  ],

  address: "1868 Church View Rd, Coopersburg, PA",
  locality: "Coopersburg, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1868 Church View Rd in Coopersburg in May 2021.",
    "A white stucco villa with a terracotta tile roof, a bright dining room with a fireplace, a pool terrace and aerial views of the grounds stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bright dining room with a white fireplace and arched French doors"),
    image("main", "02-photo-02.jpg", "Pool terrace with umbrella-shaded dining sets"),
    image("main", "03-photo-03.jpg", "Pool and patio beside a terracotta-roofed cabana"),
    image("main", "04-photo-04.jpg", "Arched window framing the terracotta tile roof"),
    image("main", "05-photo-05.jpg", "White cabana with terracotta roof tiles"),
    image("main", "06-photo-06.jpg", "Aerial of the villa, pool and landscaped grounds"),
    image("main", "07-photo-07.jpg", "Aerial of the terracotta roofline and pool among trees"),
    image("main", "08-photo-08.jpg", "White stucco villa with a terracotta roof and arched windows"),
  ],
};
