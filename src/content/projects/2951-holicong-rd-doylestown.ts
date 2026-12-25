import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2951-holicong-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2951-holicong-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2951-holicong-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2951-holicong-rd-doylestown",
  title: "2951 Holicong Rd, Doylestown",
  description:
    "Real estate photography of 2951 Holicong Rd, a Victorian estate with a turret, wraparound porch and koi-pond gardens in Doylestown, PA, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-13",
      source: { system: "hdphotohub", siteId: 1008244 },
    },
  ],

  address: "2951 Holicong Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in June 2023.",
    "The aerial and ground photos show a white Victorian with a turret and green trim, a curving drive, landscaped stone gardens with a pond and wide green grounds with a red barn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Victorian home with turret and curving drive"),
    image("main", "02-photo-02.jpg", "Aerial view of the home and gardens"),
    image("main", "03-photo-03.jpg", "Stone garden with pond and paths"),
    image("main", "04-photo-04.jpg", "Close-up of a gable with green trim and decorative window"),
    image("main", "05-photo-05.jpg", "Victorian home with wraparound porch from above"),
    image("main", "06-photo-06.jpg", "Aerial view of the estate and red barn"),
    image("main", "07-photo-07.jpg", "Front of the Victorian with landscaped beds"),
    image("main", "08-photo-08.jpg", "Aerial view of the home among trees"),
  ],
};
