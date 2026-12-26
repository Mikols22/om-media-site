import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/206-bobwhite-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/206-bobwhite-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/206-bobwhite-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "206-bobwhite-rd-new-hope",
  title: "206 Bobwhite Rd, New Hope",
  description:
    "Real estate photography of 206 Bobwhite Rd, a home with a paver patio and wooded views in New Hope, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-13",
      source: { system: "hdphotohub", siteId: 927145 },
    },
  ],

  address: "206 Bobwhite Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 206 Bobwhite Rd in April 2023.",
    "The listing shows a stone-accented exterior on a hillside lot, hardwood floors throughout, a wood kitchen with an island and a backyard patio looking out over the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with stone accents and a sloping front lawn in New Hope"),
    image("main", "02-photo-02.jpg", "Aerial view of the home among evergreens and woods"),
    image("main", "03-photo-03.jpg", "Living area with hardwood floors and a chandelier"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets, an island and pendant light"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity and gold-framed mirror"),
    image("main", "06-photo-06.jpg", "Green-walled room with hardwood floors"),
    image("main", "07-photo-07.jpg", "Paver patio with lounge chairs overlooking trees"),
    image("main", "08-photo-08.jpg", "Overhead aerial view of the home and lawn"),
  ],
};
