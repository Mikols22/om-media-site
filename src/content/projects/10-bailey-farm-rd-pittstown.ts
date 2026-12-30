import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-bailey-farm-rd-pittstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-bailey-farm-rd-pittstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-bailey-farm-rd-pittstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-bailey-farm-rd-pittstown",
  title: "10 Bailey Farm Rd, Pittstown",
  description:
    "Real estate photography of 10 Bailey Farm Rd, a country home with a picket-fenced garden and a patio in Pittstown, NJ, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-11",
      source: { system: "hdphotohub", siteId: 409440 },
    },
  ],

  address: "10 Bailey Farm Rd, Pittstown, NJ",
  locality: "Pittstown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 10 Bailey Farm Rd for Stefan Dahlmark in November 2021. The listing shows a home on rolling green land, a white picket-fenced garden, a patio overlooking the fields and a vaulted family room with hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home on rolling green land"),
    image("main", "02-photo-02.jpg", "Entry with a wood door and a wreath"),
    image("main", "03-photo-03.jpg", "White picket-fenced garden"),
    image("main", "04-photo-04.jpg", "Patio beside the home overlooking the lawn"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and grey bedding"),
    image("main", "06-photo-06.jpg", "Hallway with hardwood floors and white wainscoting"),
    image("main", "07-photo-07.jpg", "Vaulted family room with hardwood floors"),
    image("main", "08-photo-08.jpg", "Lower-level game room with a foosball table"),
  ],
};
