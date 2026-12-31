import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/916-brushtown-rd-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/916-brushtown-rd-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/916-brushtown-rd-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "916-brushtown-rd-ambler",
  title: "916 Brushtown Rd, Ambler",
  description:
    "Real estate photography of 916 Brushtown Rd, a home with a beamed-ceiling white kitchen, a two-storey great room and rich wood millwork in Ambler, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-16",
      source: { system: "hdphotohub", siteId: 337946 },
    },
  ],

  address: "916 Brushtown Rd, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Ambler listing in September 2021. The photos show an arched entry with an inlaid floor, a white kitchen under dark wood beams, a professional range and a soaring great room with a fireplace and balcony.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry foyer with an arched doorway, inlaid hardwood floor and wreath-hung door"),
    image("main", "02-photo-02.jpg", "Open white kitchen with a patterned backsplash leading to the family room"),
    image("main", "03-photo-03.jpg", "Kitchen island with bar seating beneath dark exposed beams"),
    image("main", "04-photo-04.jpg", "Kitchen sink area with white cabinetry and quartz countertops"),
    image("main", "05-photo-05.jpg", "Professional stainless range with a patterned tile backsplash"),
    image("main", "06-photo-06.jpg", "Two-storey great room with a fireplace, chandelier and upper balcony"),
    image("main", "07-photo-07.jpg", "Bathroom with warm wood cabinetry and a crystal chandelier"),
    image("main", "08-photo-08.jpg", "Bedroom with an arched window, colourful quilt and window seat"),
  ],
};
