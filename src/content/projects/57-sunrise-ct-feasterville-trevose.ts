import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/57-sunrise-ct-feasterville-trevose";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/57-sunrise-ct-feasterville-trevose/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/57-sunrise-ct-feasterville-trevose.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "57-sunrise-ct-feasterville-trevose",
  title: "57 Sunrise Ct, Feasterville-Trevose",
  description:
    "57 Sunrise Ct in Feasterville-Trevose — listing photography for Clinton Polchan, July 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-12",
      source: { system: "hdphotohub", siteId: 648071 },
    },
  ],

  address: "57 Sunrise Ct, Feasterville-Trevose, PA",
  locality: "Feasterville-Trevose, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in July 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "57 Sunrise Ct, Feasterville-Trevose — photo 1"),
    image("main", "02-photo-02.jpg", "57 Sunrise Ct, Feasterville-Trevose — photo 2"),
    image("main", "03-photo-03.jpg", "57 Sunrise Ct, Feasterville-Trevose — photo 3"),
    image("main", "04-photo-04.jpg", "57 Sunrise Ct, Feasterville-Trevose — photo 4"),
    image("main", "05-photo-05.jpg", "57 Sunrise Ct, Feasterville-Trevose — photo 5"),
    image("main", "06-photo-06.jpg", "57 Sunrise Ct, Feasterville-Trevose — photo 6"),
    image("main", "07-photo-07.jpg", "57 Sunrise Ct, Feasterville-Trevose — photo 7"),
    image("main", "08-photo-08.jpg", "57 Sunrise Ct, Feasterville-Trevose — photo 8"),
  ],
};
