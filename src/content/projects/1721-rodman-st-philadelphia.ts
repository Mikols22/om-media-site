import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1721-rodman-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1721-rodman-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1721-rodman-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1721-rodman-st-philadelphia",
  title: "1721 Rodman St, Philadelphia",
  description:
    "Real estate photography of 1721 Rodman St, a city home with an exposed-brick living room, private balcony and skyline views in Philadelphia, PA, listed by Patricia Royston and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-27",
      source: { system: "hdphotohub", siteId: 379152 },
    },
  ],

  address: "1721 Rodman St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Patricia Royston",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in September 2021. The photos pair an exposed-brick living room and four-poster bedroom with a leafy balcony, city skyline views and the historic streets nearby.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Small balcony with a hanging hammock chair and lush potted plants"),
    image("main", "02-photo-02.jpg", "Elevated view over Philadelphia rooftops toward the city skyline"),
    image("main", "03-photo-03.jpg", "Living room with an exposed brick wall, teal sofa, cowhide rug and hardwood floors"),
    image("main", "04-photo-04.jpg", "Bathroom with a dark wood vanity, white sink and oval framed mirror"),
    image("main", "05-photo-05.jpg", "Bedroom with a four-poster bed, hardwood floors and a bright window"),
    image("main", "06-photo-06.jpg", "Brick-lined residential street with trees and window boxes"),
    image("main", "07-photo-07.jpg", "Nearby city street lined with historic stone buildings and green banners"),
    image("main", "08-photo-08.jpg", "Street corner with a historic building and hanging banners under a blue sky"),
  ],
};
