import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/203-log-pond-ln-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/203-log-pond-ln-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/203-log-pond-ln-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "203-log-pond-ln-newtown",
  title: "203 Log Pond Ln, Newtown",
  description:
    "203 Log Pond Ln in Newtown — listing photography for Dana Lansing, February 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-15",
      source: { system: "hdphotohub", siteId: 478762 },
    },
  ],

  address: "203 Log Pond Ln, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dana Lansing's listing in February 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "203 Log Pond Ln, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "203 Log Pond Ln, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "203 Log Pond Ln, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "203 Log Pond Ln, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "203 Log Pond Ln, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "203 Log Pond Ln, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "203 Log Pond Ln, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "203 Log Pond Ln, Newtown — photo 8"),
  ],
};
