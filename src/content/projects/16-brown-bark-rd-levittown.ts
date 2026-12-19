import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-brown-bark-rd-levittown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-brown-bark-rd-levittown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-brown-bark-rd-levittown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16-brown-bark-rd-levittown",
  title: "16 Brown Bark Rd, Levittown",
  description:
    "16 Brown Bark Rd in Levittown — listing photography for Madeline Jones, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-14",
      source: { system: "hdphotohub", siteId: 241819 },
    },
  ],

  address: "16 Brown Bark Rd, Levittown, PA",
  locality: "Levittown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Madeline Jones's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "16 Brown Bark Rd, Levittown — photo 1"),
    image("main", "02-photo-02.jpg", "16 Brown Bark Rd, Levittown — photo 2"),
    image("main", "03-photo-03.jpg", "16 Brown Bark Rd, Levittown — photo 3"),
    image("main", "04-photo-04.jpg", "16 Brown Bark Rd, Levittown — photo 4"),
    image("main", "05-photo-05.jpg", "16 Brown Bark Rd, Levittown — photo 5"),
    image("main", "06-photo-06.jpg", "16 Brown Bark Rd, Levittown — photo 6"),
    image("main", "07-photo-07.jpg", "16 Brown Bark Rd, Levittown — photo 7"),
    image("main", "08-photo-08.jpg", "16 Brown Bark Rd, Levittown — photo 8"),
  ],
};
