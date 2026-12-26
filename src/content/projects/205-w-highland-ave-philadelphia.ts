import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/205-w-highland-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/205-w-highland-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/205-w-highland-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "205-w-highland-ave-philadelphia",
  title: "205 W Highland Ave, Philadelphia",
  description:
    "Real estate photography of 205 W Highland Ave, a stone-and-shingle Victorian with a wraparound porch in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-29",
      source: { system: "hdphotohub", siteId: 913969 },
    },
  ],

  address: "205 W Highland Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 205 W Highland Ave in March 2023.",
    "The listing shows a stone-and-shingle Victorian with gables and tall chimneys, a red front door set in stone, a generous covered porch and garden views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-and-shingle Victorian with a front porch in Philadelphia"),
    image("main", "02-photo-02.jpg", "Victorian home with gables and a wide porch"),
    image("main", "03-photo-03.jpg", "Red front door set into a stone wall beside the porch"),
    image("main", "04-photo-04.jpg", "Covered porch with white columns and railings"),
    image("main", "05-photo-05.jpg", "Porch view out to the garden and street"),
    image("main", "06-photo-06.jpg", "Rear of the Victorian with gabled roofs"),
    image("main", "07-photo-07.jpg", "Roofline with a tall brick chimney and dormers"),
    image("main", "08-photo-08.jpg", "Gambrel-roofed gable above a covered porch"),
  ],
};
