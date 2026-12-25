import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/409-henley-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/409-henley-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/409-henley-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "409-henley-ct-doylestown",
  title: "409 Henley Ct, Doylestown",
  description:
    "Real estate photography of 409 Henley Ct, a townhome with a sunlit dining room and wood kitchen in Doylestown, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-28",
      source: { system: "hdphotohub", siteId: 1020162 },
    },
  ],

  address: "409 Henley Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in June 2023.",
    "The photos show a neat entry with landscaping, a bright dining room with a chandelier and wall of windows, a honey-oak kitchen, a family room and cosy bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front entry with white door and evergreen shrubs"),
    image("main", "02-photo-02.jpg", "Dining room with chandelier and windows"),
    image("main", "03-photo-03.jpg", "Kitchen with oak cabinets and white appliances"),
    image("main", "04-photo-04.jpg", "Bathroom with white vanity and mirror"),
    image("main", "05-photo-05.jpg", "Family room with fireplace and sofa"),
    image("main", "06-photo-06.jpg", "Bedroom with floral bedspread and windows"),
    image("main", "07-photo-07.jpg", "Bathroom with blue tub surround"),
    image("main", "08-photo-08.jpg", "Stairway with framed art"),
  ],
};
