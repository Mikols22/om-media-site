import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1085-camp-trail-rd-quakertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1085-camp-trail-rd-quakertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1085-camp-trail-rd-quakertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1085-camp-trail-rd-quakertown",
  title: "1085 Camp Trail Rd, Quakertown",
  description:
    "1085 Camp Trail Rd in Quakertown — listing photography for Beth Danese, June 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-30",
      source: { system: "hdphotohub", siteId: 638402 },
    },
    {
      id: "s597440",
      label: "June 2022",
      date: "2022-06-01",
      source: { system: "hdphotohub", siteId: 597440 },
    },
  ],

  address: "1085 Camp Trail Rd, Quakertown, PA",
  locality: "Quakertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Beth Danese's listing in June 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1085 Camp Trail Rd, Quakertown — photo 1"),
    image("main", "02-photo-02.jpg", "1085 Camp Trail Rd, Quakertown — photo 2"),
    image("main", "03-photo-03.jpg", "1085 Camp Trail Rd, Quakertown — photo 3"),
    image("main", "04-photo-04.jpg", "1085 Camp Trail Rd, Quakertown — photo 4"),
    image("main", "05-photo-05.jpg", "1085 Camp Trail Rd, Quakertown — photo 5"),
    image("main", "06-photo-06.jpg", "1085 Camp Trail Rd, Quakertown — photo 6"),
    image("main", "07-photo-07.jpg", "1085 Camp Trail Rd, Quakertown — photo 7"),
    image("main", "08-photo-08.jpg", "1085 Camp Trail Rd, Quakertown — photo 8"),
    image("s597440", "01-photo-01.jpg", "1085 Camp Trail Rd, Quakertown — photo 1"),
    image("s597440", "02-photo-02.jpg", "1085 Camp Trail Rd, Quakertown — photo 2"),
    image("s597440", "03-photo-03.jpg", "1085 Camp Trail Rd, Quakertown — photo 3"),
    image("s597440", "04-photo-04.jpg", "1085 Camp Trail Rd, Quakertown — photo 4"),
    image("s597440", "05-photo-05.jpg", "1085 Camp Trail Rd, Quakertown — photo 5"),
    image("s597440", "06-photo-06.jpg", "1085 Camp Trail Rd, Quakertown — photo 6"),
    image("s597440", "07-photo-07.jpg", "1085 Camp Trail Rd, Quakertown — photo 7"),
    image("s597440", "08-photo-08.jpg", "1085 Camp Trail Rd, Quakertown — photo 8"),
  ],
};
