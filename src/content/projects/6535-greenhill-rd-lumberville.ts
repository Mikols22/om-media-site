import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6535-greenhill-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6535-greenhill-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6535-greenhill-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6535-greenhill-rd-lumberville",
  title: "6535 Greenhill Rd, Lumberville",
  description:
    "Real estate photography of 6535 Greenhill Rd, a brick colonial with a wood-panelled study and open meadow views in Lumberville, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-20",
      source: { system: "hdphotohub", siteId: 1130737 },
    },
  ],

  address: "6535 Greenhill Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6535 Greenhill Rd in September 2023.",
    "The photos show a brick colonial among mature trees, an entry with a grandfather clock and staircase, a modern grey kitchen, a knotty-pine study, a long barn interior with exposed beams and a sunlit meadow.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial surrounded by mature trees"),
    image("main", "02-photo-02.jpg", "Entry with a grandfather clock, fireplace and staircase"),
    image("main", "03-photo-03.jpg", "Grey kitchen with an island and black appliances"),
    image("main", "04-photo-04.jpg", "Bathroom with grey tile and a round mirror"),
    image("main", "05-photo-05.jpg", "Knotty-pine study with a desk and window"),
    image("main", "06-photo-06.jpg", "Lawn and tall trees around the property"),
    image("main", "07-photo-07.jpg", "Long outbuilding with exposed wooden ceiling beams"),
    image("main", "08-photo-08.jpg", "Sunlit meadow and fields at the edge of the property"),
  ],
};
