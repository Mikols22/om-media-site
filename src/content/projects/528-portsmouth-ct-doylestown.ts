import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/528-portsmouth-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/528-portsmouth-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/528-portsmouth-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "528-portsmouth-ct-doylestown",
  title: "528 Portsmouth Ct, Doylestown",
  description:
    "Real estate photography of 528 Portsmouth Ct, a townhome with a garden patio in Doylestown, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-17",
      source: { system: "hdphotohub", siteId: 764070 },
    },
  ],

  address: "528 Portsmouth Ct, Doylestown, PA",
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
    "OM Media photographed 528 Portsmouth Ct in October 2022.",
    "The photos show a townhome with twin garages, a bright living room, a wood kitchen, a bedroom with a ceiling fan and a garden patio with an umbrella.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome with two garage doors and autumn trees"),
    image("main", "02-photo-02.jpg", "Living room with a floral sofa and framed art"),
    image("main", "03-photo-03.jpg", "Bathroom with butterfly decor and a vanity"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and a round table"),
    image("main", "05-photo-05.jpg", "Bedroom with a metal bed and ceiling fan"),
    image("main", "06-photo-06.jpg", "Bathroom with a glass shower and wood vanity"),
    image("main", "07-photo-07.jpg", "Garden patio with an umbrella and seating"),
    image("main", "08-photo-08.jpg", "Wooded area with autumn colour"),
  ],
};
